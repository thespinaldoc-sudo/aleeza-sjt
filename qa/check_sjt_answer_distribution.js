#!/usr/bin/env node
'use strict';

/**
 * SJT content QA script — human-review aid, NOT a hard gate.
 *
 * Checks question content files (and mock paper files) for two known risk
 * patterns before they get wired into index.html:
 *   1. Correct-answer letter bias (ranking rank-1/rank-5, multi-select
 *      correctAnswers) skewing away from a roughly uniform distribution,
 *      including the specific "correct answer is always listed first" bug.
 *   2. Explanations that are too short or don't reference a named
 *      framework element (Golden Rule / Priority Pyramid level / Core theme),
 *      per the project's explanation-depth content standard.
 *
 * Usage:
 *   node qa/check_sjt_answer_distribution.js js/questions.js [more files...]
 *
 * Handles two file shapes:
 *   - const SJT_QUESTIONS = [ {...}, {...} ];
 *   - (window.SJT_MOCK_PAPERS = window.SJT_MOCK_PAPERS || []).push({ questions: [ {...} ] });
 *
 * This script always exits 0. It prints warnings for a human to review —
 * it does not block a build or a commit by itself.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RANKING_MIN_SAMPLE = 15;   // below this many ranking questions, skip bias check (too small to mean anything)
const MULTI_MIN_SAMPLE = 15;     // same, for multi-select
const RANK_LOW = 0.10, RANK_HIGH = 0.30;     // expected ~20% each across 5 letters
const MULTI_LOW = 0.25, MULTI_HIGH = 0.55;   // expected ~37.5% each across 8 letters, 3-of-8
const MIN_EXPLANATION_LEN = 40;
const FRAMEWORK_MARKERS = ['Golden Rule', 'Priority Pyramid', 'Core theme:'];

function loadQuestionsFromFile(filePath) {
  const code = fs.readFileSync(filePath, 'utf8');
  const sandbox = {
    window: {},
    console,
    SJT_QUESTIONS: undefined,
  };
  vm.createContext(sandbox);
  try {
    vm.runInContext(code, sandbox, { filename: filePath, timeout: 5000 });
  } catch (e) {
    console.error(`  ERROR: failed to load ${filePath} as JS: ${e.message}`);
    return [];
  }

  let questions = [];
  if (Array.isArray(sandbox.SJT_QUESTIONS)) {
    questions = questions.concat(sandbox.SJT_QUESTIONS);
  }
  if (sandbox.window && Array.isArray(sandbox.window.SJT_MOCK_PAPERS)) {
    sandbox.window.SJT_MOCK_PAPERS.forEach(paper => {
      if (Array.isArray(paper.questions)) questions = questions.concat(paper.questions);
    });
  }
  return questions;
}

function pct(n, total) {
  return total > 0 ? ((n / total) * 100).toFixed(1) + '%' : 'n/a';
}

function printLetterTable(title, counts, total, lowFrac, highFrac, skipReason) {
  console.log(`  ${title}`);
  if (skipReason) {
    console.log(`    (skipped — ${skipReason})`);
    return;
  }
  const letters = Object.keys(counts).sort();
  letters.forEach(letter => {
    const n = counts[letter] || 0;
    const frac = total > 0 ? n / total : 0;
    const flag = (frac < lowFrac || frac > highFrac) ? '  <-- FLAG (outside expected range)' : '';
    console.log(`    ${letter}: ${n} (${pct(n, total)})${flag}`);
  });
}

function analyseFile(filePath) {
  console.log(`\n=== ${filePath} ===`);
  const questions = loadQuestionsFromFile(filePath);
  if (questions.length === 0) {
    console.log('  No questions found (load failed or empty file).');
    return { questions: [], rank1: {}, rank5: {}, multiCorrect: {}, firstOptionBias: 0, missingFramework: [] };
  }

  const rankingQs = questions.filter(q => q.type === 'RANKING' && Array.isArray(q.correctOrder));
  const multiQs = questions.filter(q => q.type === 'MULTI_SELECT' && Array.isArray(q.correctAnswers));

  console.log(`  Total questions: ${questions.length} (${rankingQs.length} ranking, ${multiQs.length} multi-select)`);

  // --- Ranking bias ---
  const rank1 = {}, rank5 = {};
  rankingQs.forEach(q => {
    const r1 = q.correctOrder[0], r5 = q.correctOrder[4];
    if (r1) rank1[r1] = (rank1[r1] || 0) + 1;
    if (r5) rank5[r5] = (rank5[r5] || 0) + 1;
  });
  const rankSkip = rankingQs.length < RANKING_MIN_SAMPLE ? `only ${rankingQs.length} ranking questions, need >= ${RANKING_MIN_SAMPLE}` : null;
  console.log('\n  -- Ranking bias check --');
  printLetterTable('Rank-1 (most appropriate) letter distribution:', rank1, rankingQs.length, RANK_LOW, RANK_HIGH, rankSkip);
  printLetterTable('Rank-5 (least appropriate) letter distribution:', rank5, rankingQs.length, RANK_LOW, RANK_HIGH, rankSkip);

  // --- Multi-select bias ---
  const multiCorrect = {};
  multiQs.forEach(q => {
    q.correctAnswers.forEach(letter => { multiCorrect[letter] = (multiCorrect[letter] || 0) + 1; });
  });
  const multiTotalSelections = multiQs.length * 3; // 3 correct letters per question
  const multiSkip = multiQs.length < MULTI_MIN_SAMPLE ? `only ${multiQs.length} multi-select questions, need >= ${MULTI_MIN_SAMPLE}` : null;
  console.log('\n  -- Multi-select bias check --');
  printLetterTable('correctAnswers letter distribution (share of questions where this letter is correct):', multiCorrect, multiQs.length, MULTI_LOW, MULTI_HIGH, multiSkip);

  // --- Positional-order bias: correct answer == first-listed option ---
  let firstOptionMatches = 0, firstOptionTotal = 0;
  rankingQs.forEach(q => {
    const optionKeys = Object.keys(q.options || {});
    if (optionKeys.length === 0) return;
    firstOptionTotal++;
    if (q.correctOrder[0] === optionKeys[0]) firstOptionMatches++;
  });
  multiQs.forEach(q => {
    const optionKeys = Object.keys(q.options || {});
    if (optionKeys.length === 0) return;
    firstOptionTotal++;
    if (q.correctAnswers.includes(optionKeys[0])) firstOptionMatches++;
  });
  console.log('\n  -- Positional-order bias check (correct answer = first-listed option) --');
  if (firstOptionTotal > 0) {
    const frac = firstOptionMatches / firstOptionTotal;
    // Expected roughly 20% for ranking (1/5) blended with ~37.5% for multi-select (3/8) — use a loose 15-45% band as "not obviously biased"
    const flag = frac > 0.45 ? '  <-- FLAG (correct answer suspiciously often listed first)' : '';
    console.log(`    First-listed option is correct in ${firstOptionMatches}/${firstOptionTotal} questions (${pct(firstOptionMatches, firstOptionTotal)})${flag}`);
  } else {
    console.log('    (no questions with options to check)');
  }

  // --- Explanation-depth heuristic ---
  const missingFramework = [];
  questions.forEach(q => {
    if (!q.explanation) return;
    Object.keys(q.explanation).forEach(key => {
      if (key === 'rationale') return; // overview line, not a per-option explanation
      const text = q.explanation[key];
      if (typeof text !== 'string') return;
      const hasMarker = FRAMEWORK_MARKERS.some(m => text.includes(m));
      const tooShort = text.length < MIN_EXPLANATION_LEN;
      if (!hasMarker || tooShort) {
        missingFramework.push({ id: q.id, letter: key, reason: !hasMarker ? 'no framework reference' : 'too short', length: text.length });
      }
    });
  });
  console.log('\n  -- Explanation-depth heuristic --');
  console.log(`    Explanations missing a framework reference or too short: ${missingFramework.length}`);
  if (missingFramework.length > 0) {
    console.log('    Flagged (question id / option letter / reason):');
    missingFramework.slice(0, 50).forEach(m => {
      console.log(`      ${m.id} / ${m.letter} — ${m.reason}${m.reason === 'too short' ? ` (${m.length} chars)` : ''}`);
    });
    if (missingFramework.length > 50) {
      console.log(`      ... and ${missingFramework.length - 50} more (truncated)`);
    }
  }

  return { questions, rank1, rank5, multiCorrect, firstOptionMatches, firstOptionTotal, missingFramework, rankingCount: rankingQs.length, multiCount: multiQs.length };
}

function mergeCounts(target, source) {
  Object.keys(source).forEach(k => { target[k] = (target[k] || 0) + source[k]; });
}

function main() {
  const files = process.argv.slice(2);
  if (files.length === 0) {
    console.log('Usage: node qa/check_sjt_answer_distribution.js <file1.js> [file2.js ...]');
    console.log('Example: node qa/check_sjt_answer_distribution.js js/questions.js js/questions_batch_2.js');
    process.exit(0);
  }

  const results = files.map(f => analyseFile(path.resolve(f)));

  if (files.length > 1) {
    console.log('\n\n=== COMBINED ACROSS ALL FILES GIVEN ===');
    const combinedRank1 = {}, combinedRank5 = {}, combinedMulti = {};
    let combinedRankingCount = 0, combinedMultiCount = 0, combinedMissing = 0, combinedFirstMatches = 0, combinedFirstTotal = 0;
    results.forEach(r => {
      mergeCounts(combinedRank1, r.rank1 || {});
      mergeCounts(combinedRank5, r.rank5 || {});
      mergeCounts(combinedMulti, r.multiCorrect || {});
      combinedRankingCount += r.rankingCount || 0;
      combinedMultiCount += r.multiCount || 0;
      combinedMissing += (r.missingFramework || []).length;
      combinedFirstMatches += r.firstOptionMatches || 0;
      combinedFirstTotal += r.firstOptionTotal || 0;
    });
    const rankSkip = combinedRankingCount < RANKING_MIN_SAMPLE ? `only ${combinedRankingCount} ranking questions total` : null;
    const multiSkip = combinedMultiCount < MULTI_MIN_SAMPLE ? `only ${combinedMultiCount} multi-select questions total` : null;
    printLetterTable('Combined rank-1 distribution:', combinedRank1, combinedRankingCount, RANK_LOW, RANK_HIGH, rankSkip);
    printLetterTable('Combined rank-5 distribution:', combinedRank5, combinedRankingCount, RANK_LOW, RANK_HIGH, rankSkip);
    printLetterTable('Combined multi-select correctAnswers distribution:', combinedMulti, combinedMultiCount, MULTI_LOW, MULTI_HIGH, multiSkip);
    if (combinedFirstTotal > 0) {
      console.log(`  Combined first-listed-option-is-correct rate: ${combinedFirstMatches}/${combinedFirstTotal} (${pct(combinedFirstMatches, combinedFirstTotal)})`);
    }
    console.log(`  Combined explanations missing a framework reference: ${combinedMissing}`);
  }

  console.log('\nDone. Review flagged items above — this script does not block, it prompts.');
  process.exit(0);
}

main();
