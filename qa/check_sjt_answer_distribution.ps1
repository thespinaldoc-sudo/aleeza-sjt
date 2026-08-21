<#
SJT content QA script — human-review aid, NOT a hard gate.
PowerShell version: this project's environment has no Node.js installed
(confirmed 21 Aug 2026), so this uses regex-based text parsing instead of
actually executing the JS. It is deliberately conservative about what it
parses — every content file in this project follows a very consistent
format (enforced by the content-writing brief), which is what makes this
regex approach reliable enough to trust as a QA aid.

Checks:
  1. Correct-answer letter bias (ranking rank-1/rank-5, multi-select
     correctAnswers) skewing away from a roughly uniform distribution,
     including the specific "correct answer is always listed first" bug
     that has hit this family of projects twice before (MCQ app).
  2. Explanations that are too short or don't reference a named framework
     element (Golden Rule / Priority Pyramid level / Core theme), per the
     project's explanation-depth content standard.

Usage:
  powershell.exe -File qa\check_sjt_answer_distribution.ps1 js\questions.js [more files...]

This script always "passes" (exit 0) — it prints warnings for a human to
review, it does not block a build or a commit by itself.
#>

param(
  [Parameter(Mandatory=$true, ValueFromRemainingArguments=$true)]
  [string[]]$Files
)

$RankLow = 0.10; $RankHigh = 0.30      # expected ~20% each across 5 letters
$MultiLow = 0.25; $MultiHigh = 0.55    # expected ~37.5% each across 8 letters, 3-of-8
$RankingMinSample = 15
$MultiMinSample = 15
$MinExplanationLen = 40
$FrameworkMarkers = @('Golden Rule', 'Priority Pyramid', 'Core theme:')

function Get-QuestionBlocks {
  param([string]$Content)
  # Find every "id: "sjt_..."" occurrence and chunk the file between consecutive matches.
  $idMatches = [regex]::Matches($Content, 'id:\s*"(sjt_[^"]+)"')
  $blocks = @()
  for ($i = 0; $i -lt $idMatches.Count; $i++) {
    $start = $idMatches[$i].Index
    $end = if ($i + 1 -lt $idMatches.Count) { $idMatches[$i+1].Index } else { $Content.Length }
    $blocks += [PSCustomObject]@{
      Id   = $idMatches[$i].Groups[1].Value
      Text = $Content.Substring($start, $end - $start)
    }
  }
  return $blocks
}

function Get-FirstOptionKey {
  param([string]$Block)
  # options: { A: "...", B: "...", ... } — first key right after "options: {"
  $m = [regex]::Match($Block, 'options:\s*\{\s*(\w+):')
  if ($m.Success) { return $m.Groups[1].Value }
  return $null
}

function Get-BracketArray {
  param([string]$Block, [string]$FieldName)
  # correctOrder: ["B","D","A","E","C"]  OR  correctAnswers: ["C","E","F"]
  $m = [regex]::Match($Block, "$FieldName\s*:\s*\[([^\]]+)\]")
  if (-not $m.Success) { return @() }
  $letters = [regex]::Matches($m.Groups[1].Value, '"(\w+)"') | ForEach-Object { $_.Groups[1].Value }
  return $letters
}

function Get-ExplanationEntries {
  param([string]$Block)
  # Extract the explanation: { ... } object, then each "letter: "text"" pair inside it,
  # skipping the "rationale" key (overview line, not a per-option explanation).
  $m = [regex]::Match($Block, 'explanation:\s*\{([\s\S]*?)\n\s*\}\s*\n?\}')
  if (-not $m.Success) { return @() }
  $body = $m.Groups[1].Value
  $entries = @()
  # Matches: KEY: "text with escaped \" quotes handled loosely",
  foreach ($entryMatch in [regex]::Matches($body, '(\w+)\s*:\s*"((?:[^"\\]|\\.)*)"')) {
    $key = $entryMatch.Groups[1].Value
    if ($key -eq 'rationale') { continue }
    $text = $entryMatch.Groups[2].Value
    $entries += [PSCustomObject]@{ Letter = $key; Text = $text }
  }
  return $entries
}

function Format-Pct($n, $total) {
  if ($total -le 0) { return 'n/a' }
  return '{0:P1}' -f ($n / $total)
}

function Write-LetterTable {
  param([string]$Title, [hashtable]$Counts, [int]$Total, [double]$Low, [double]$High, [string]$SkipReason)
  Write-Host "  $Title"
  if ($SkipReason) {
    Write-Host "    (skipped -- $SkipReason)"
    return
  }
  foreach ($letter in ($Counts.Keys | Sort-Object)) {
    $n = $Counts[$letter]
    $frac = if ($Total -gt 0) { $n / $Total } else { 0 }
    $flag = if ($frac -lt $Low -or $frac -gt $High) { '  <-- FLAG (outside expected range)' } else { '' }
    Write-Host "    $letter`: $n ($(Format-Pct $n $Total))$flag"
  }
}

function Test-SjtFile {
  param([string]$Path)
  Write-Host ""
  Write-Host "=== $Path ==="
  if (-not (Test-Path $Path)) {
    Write-Host "  ERROR: file not found"
    return $null
  }
  $content = Get-Content -Path $Path -Raw
  $blocks = Get-QuestionBlocks -Content $content
  if ($blocks.Count -eq 0) {
    Write-Host "  No questions found (no `"id: `"sjt_...`"`" patterns matched)."
    return $null
  }

  $rank1 = @{}; $rank5 = @{}; $multiCorrect = @{}
  $rankingCount = 0; $multiCount = 0
  $firstOptionMatches = 0; $firstOptionTotal = 0
  $missingFramework = @()

  foreach ($block in $blocks) {
    $isRanking = $block.Text -match 'type:\s*"RANKING"'
    $isMulti = $block.Text -match 'type:\s*"MULTI_SELECT"'
    $firstKey = Get-FirstOptionKey -Block $block.Text

    if ($isRanking) {
      $rankingCount++
      $order = Get-BracketArray -Block $block.Text -FieldName 'correctOrder'
      if ($order.Count -ge 5) {
        $r1 = $order[0]; $r5 = $order[4]
        if ($r1) { $rank1[$r1] = ($rank1[$r1] + 1) }
        if ($r5) { $rank5[$r5] = ($rank5[$r5] + 1) }
        if ($firstKey) {
          $firstOptionTotal++
          if ($r1 -eq $firstKey) { $firstOptionMatches++ }
        }
      }
    } elseif ($isMulti) {
      $multiCount++
      $answers = Get-BracketArray -Block $block.Text -FieldName 'correctAnswers'
      foreach ($a in $answers) { $multiCorrect[$a] = ($multiCorrect[$a] + 1) }
      if ($firstKey) {
        $firstOptionTotal++
        if ($answers -contains $firstKey) { $firstOptionMatches++ }
      }
    }

    foreach ($entry in (Get-ExplanationEntries -Block $block.Text)) {
      $hasMarker = $false
      foreach ($marker in $FrameworkMarkers) { if ($entry.Text.Contains($marker)) { $hasMarker = $true; break } }
      $tooShort = $entry.Text.Length -lt $MinExplanationLen
      if (-not $hasMarker -or $tooShort) {
        $reason = if (-not $hasMarker) { 'no framework reference' } else { "too short ($($entry.Text.Length) chars)" }
        $missingFramework += "$($block.Id) / $($entry.Letter) -- $reason"
      }
    }
  }

  Write-Host "  Total questions: $($blocks.Count) ($rankingCount ranking, $multiCount multi-select)"

  Write-Host ""
  Write-Host "  -- Ranking bias check --"
  $rankSkip = if ($rankingCount -lt $RankingMinSample) { "only $rankingCount ranking questions, need >= $RankingMinSample" } else { $null }
  Write-LetterTable "Rank-1 (most appropriate) letter distribution:" $rank1 $rankingCount $RankLow $RankHigh $rankSkip
  Write-LetterTable "Rank-5 (least appropriate) letter distribution:" $rank5 $rankingCount $RankLow $RankHigh $rankSkip

  Write-Host ""
  Write-Host "  -- Multi-select bias check --"
  $multiSkip = if ($multiCount -lt $MultiMinSample) { "only $multiCount multi-select questions, need >= $MultiMinSample" } else { $null }
  Write-LetterTable "correctAnswers letter distribution:" $multiCorrect $multiCount $MultiLow $MultiHigh $multiSkip

  Write-Host ""
  Write-Host "  -- Positional-order bias check (correct answer = first-listed option) --"
  if ($firstOptionTotal -gt 0) {
    $frac = $firstOptionMatches / $firstOptionTotal
    $flag = if ($frac -gt 0.45) { '  <-- FLAG (correct answer suspiciously often listed first)' } else { '' }
    Write-Host "    First-listed option is correct in $firstOptionMatches/$firstOptionTotal ($(Format-Pct $firstOptionMatches $firstOptionTotal))$flag"
  } else {
    Write-Host "    (no questions with options to check)"
  }

  Write-Host ""
  Write-Host "  -- Explanation-depth heuristic --"
  Write-Host "    Explanations missing a framework reference or too short: $($missingFramework.Count)"
  if ($missingFramework.Count -gt 0) {
    Write-Host "    Flagged (question id / option letter / reason):"
    $missingFramework | Select-Object -First 50 | ForEach-Object { Write-Host "      $_" }
    if ($missingFramework.Count -gt 50) { Write-Host "      ... and $($missingFramework.Count - 50) more (truncated)" }
  }

  return [PSCustomObject]@{
    Rank1 = $rank1; Rank5 = $rank5; MultiCorrect = $multiCorrect
    RankingCount = $rankingCount; MultiCount = $multiCount
    FirstOptionMatches = $firstOptionMatches; FirstOptionTotal = $firstOptionTotal
    MissingCount = $missingFramework.Count
  }
}

$results = @()
foreach ($f in $Files) { $results += Test-SjtFile -Path $f }

if ($Files.Count -gt 1) {
  Write-Host ""
  Write-Host ""
  Write-Host "=== COMBINED ACROSS ALL FILES GIVEN ==="
  $combinedRank1 = @{}; $combinedRank5 = @{}; $combinedMulti = @{}
  $combinedRankingCount = 0; $combinedMultiCount = 0; $combinedMissing = 0
  $combinedFirstMatches = 0; $combinedFirstTotal = 0
  foreach ($r in $results) {
    if (-not $r) { continue }
    foreach ($k in $r.Rank1.Keys) { $combinedRank1[$k] = ($combinedRank1[$k] + $r.Rank1[$k]) }
    foreach ($k in $r.Rank5.Keys) { $combinedRank5[$k] = ($combinedRank5[$k] + $r.Rank5[$k]) }
    foreach ($k in $r.MultiCorrect.Keys) { $combinedMulti[$k] = ($combinedMulti[$k] + $r.MultiCorrect[$k]) }
    $combinedRankingCount += $r.RankingCount
    $combinedMultiCount += $r.MultiCount
    $combinedMissing += $r.MissingCount
    $combinedFirstMatches += $r.FirstOptionMatches
    $combinedFirstTotal += $r.FirstOptionTotal
  }
  $rankSkip = if ($combinedRankingCount -lt $RankingMinSample) { "only $combinedRankingCount ranking questions total" } else { $null }
  $multiSkip = if ($combinedMultiCount -lt $MultiMinSample) { "only $combinedMultiCount multi-select questions total" } else { $null }
  Write-LetterTable "Combined rank-1 distribution:" $combinedRank1 $combinedRankingCount $RankLow $RankHigh $rankSkip
  Write-LetterTable "Combined rank-5 distribution:" $combinedRank5 $combinedRankingCount $RankLow $RankHigh $rankSkip
  Write-LetterTable "Combined multi-select correctAnswers distribution:" $combinedMulti $combinedMultiCount $MultiLow $MultiHigh $multiSkip
  if ($combinedFirstTotal -gt 0) {
    Write-Host "  Combined first-listed-option-is-correct rate: $combinedFirstMatches/$combinedFirstTotal ($(Format-Pct $combinedFirstMatches $combinedFirstTotal))"
  }
  Write-Host "  Combined explanations missing a framework reference: $combinedMissing"
}

Write-Host ""
Write-Host "Done. Review flagged items above -- this script does not block, it prompts."
