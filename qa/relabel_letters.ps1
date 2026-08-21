<#
Mechanically relabels which letter (A-E / A-H) each option/explanation entry
is filed under, per question, to fix answer-letter distribution bias.
Does NOT change any scenario/option/explanation TEXT — only which letter key
that text is stored under, and correspondingly which letters appear in
correctOrder/correctAnswers. Preserves id/theme/difficulty/type/scenario
verbatim, and preserves rationale verbatim.
#>
param(
  [Parameter(Mandatory=$true)][string]$InPath,
  [Parameter(Mandatory=$true)][string]$OutPath
)

$content = Get-Content -Path $InPath -Raw

# Find each question block boundary via "id: "sjt_..."" occurrences.
$idMatches = [regex]::Matches($content, 'id:\s*"(sjt_[^"]+)"')
$blocks = @()
for ($i = 0; $i -lt $idMatches.Count; $i++) {
  $start = $idMatches[$i].Index
  # find the actual opening "{" of this question object (walk back from id match)
  $braceStart = $content.LastIndexOf('{', $start)
  $end = if ($i + 1 -lt $idMatches.Count) {
    $content.LastIndexOf('{', $idMatches[$i+1].Index)
  } else {
    $content.Length
  }
  $blocks += [PSCustomObject]@{ Id = $idMatches[$i].Groups[1].Value; Start = $braceStart; End = $end }
}

function Find-BraceBlockRange {
  param([string]$Block, [string]$FieldName)
  # Returns @{ OpenIdx=<index of "{">; CloseIdx=<index of matching "}"> } for FieldName: { ... }
  $m = [regex]::Match($Block, "$FieldName\s*:\s*\{")
  if (-not $m.Success) { return $null }
  $braceStart = $m.Index + $m.Length - 1
  $depth = 0
  $closeIdx = -1
  for ($i = $braceStart; $i -lt $Block.Length; $i++) {
    if ($Block[$i] -eq '{') { $depth++ }
    elseif ($Block[$i] -eq '}') { $depth--; if ($depth -eq 0) { $closeIdx = $i; break } }
  }
  return @{ OpenIdx = $braceStart; CloseIdx = $closeIdx }
}

function Get-QuotedEntries {
  param([string]$Block, [string]$FieldName)
  $range = Find-BraceBlockRange -Block $Block -FieldName $FieldName
  if (-not $range) { return @() }
  $inner = $Block.Substring($range.OpenIdx + 1, $range.CloseIdx - $range.OpenIdx - 1)
  $entries = @()
  foreach ($em in [regex]::Matches($inner, '(\w+)\s*:\s*"((?:[^"\\]|\\.)*)"')) {
    $entries += [PSCustomObject]@{ Key = $em.Groups[1].Value; Text = $em.Groups[2].Value }
  }
  return $entries
}

function Get-BracketArrayRaw {
  param([string]$Block, [string]$FieldName)
  $m = [regex]::Match($Block, "$FieldName\s*:\s*\[([^\]]+)\]")
  if (-not $m.Success) { return @() }
  return ([regex]::Matches($m.Groups[1].Value, '"(\w+)"') | ForEach-Object { $_.Groups[1].Value })
}

$results = @()
$rankQuestionIndex = 0
$multiCorrectTally = @{ A=0; B=0; C=0; D=0; E=0; F=0; G=0; H=0 }

foreach ($blk in $blocks) {
  $blockText = $content.Substring($blk.Start, $blk.End - $blk.Start)
  $isRanking = $blockText -match 'type:\s*"RANKING"'
  $isMulti = $blockText -match 'type:\s*"MULTI_SELECT"'
  $letters = if ($isRanking) { @('A','B','C','D','E') } else { @('A','B','C','D','E','F','G','H') }

  $optionEntries = Get-QuotedEntries -Block $blockText -FieldName 'options'
  $explanationAll = Get-QuotedEntries -Block $blockText -FieldName 'explanation'
  # rationale is inside explanation entries too (key "rationale") -- separate it out
  $rationaleEntry = $explanationAll | Where-Object { $_.Key -eq 'rationale' }
  $explanationEntries = $explanationAll | Where-Object { $_.Key -ne 'rationale' }

  $correctOrder = Get-BracketArrayRaw -Block $blockText -FieldName 'correctOrder'
  $correctAnswers = Get-BracketArrayRaw -Block $blockText -FieldName 'correctAnswers'

  # Build old->new letter mapping (a permutation / cyclic shift of $letters)
  $n = $letters.Count
  if ($isRanking) {
    $oldCorrect = $correctOrder[0]
    $targetCorrect = $letters[$rankQuestionIndex % $n]  # round-robin A,B,C,D,E,A,B,...
    $rankQuestionIndex++
  } else {
    # pick shift (0..n-1) that best spreads the 3 correct letters across the
    # currently-lowest tally buckets (greedy balancing)
    $bestShift = 0; $bestScore = [double]::PositiveInfinity
    for ($s = 0; $s -lt $n; $s++) {
      $score = 0
      foreach ($oc in $correctAnswers) {
        $oldIdx = [array]::IndexOf($letters, $oc)
        $newIdx = ($oldIdx + $s) % $n
        $score += $multiCorrectTally[$letters[$newIdx]]
      }
      if ($score -lt $bestScore) { $bestScore = $score; $bestShift = $s }
    }
  }

  # Compute the shift amount as a simple cyclic rotation: newIdx = (oldIdx + shift) mod n
  if ($isRanking) {
    $oldIdx = [array]::IndexOf($letters, $oldCorrect)
    $newIdx = [array]::IndexOf($letters, $targetCorrect)
    $shift = (($newIdx - $oldIdx) % $n + $n) % $n
  } else {
    $shift = $bestShift
  }

  $map = @{}
  for ($k = 0; $k -lt $n; $k++) {
    $oldL = $letters[$k]
    $newL = $letters[(($k + $shift) % $n)]
    $map[$oldL] = $newL
  }

  if (-not $isRanking) {
    foreach ($oc in $correctAnswers) { $multiCorrectTally[$map[$oc]]++ }
  }

  # Rebuild options/explanation ordered by NEW letter (A,B,C,...) with old content relocated
  $newOptions = @{}
  foreach ($e in $optionEntries) { $newOptions[$map[$e.Key]] = $e.Text }
  $newExplanation = @{}
  foreach ($e in $explanationEntries) { $newExplanation[$map[$e.Key]] = $e.Text }
  $newCorrectOrder = @($correctOrder | ForEach-Object { $map[$_] })
  $newCorrectAnswers = @($correctAnswers | ForEach-Object { $map[$_] })

  $results += [PSCustomObject]@{
    Id = $blk.Id
    IsRanking = $isRanking
    Letters = $letters
    NewOptions = $newOptions
    NewExplanation = $newExplanation
    RationaleText = if ($rationaleEntry) { $rationaleEntry.Text } else { $null }
    NewCorrectOrder = $newCorrectOrder
    NewCorrectAnswers = $newCorrectAnswers
    OrigStart = $blk.Start
    OrigEnd = $blk.End
  }
}

# Now rebuild the file: for each block, splice in a regenerated options/correctOrder-or-correctAnswers/explanation
# by replacing just those three sub-sections within the original block text (keeps id/theme/difficulty/type/scenario formatting untouched).
function Esc([string]$s) { return $s.Replace('\', '\\').Replace('"', '\"') }

$rebuilt = New-Object System.Text.StringBuilder
$cursor = 0
foreach ($r in ($results | Sort-Object OrigStart)) {
  $blockText = $content.Substring($r.OrigStart, $r.OrigEnd - $r.OrigStart)

  # Locate each sub-block's precise range WITHIN blockText using brace-depth matching
  # (never a greedy regex over the whole block — that's what caused the bug: a
  # greedy `explanation: {...}` match was swallowing the outer object's closing brace).
  $optRange = Find-BraceBlockRange -Block $blockText -FieldName 'options'
  $explRange = Find-BraceBlockRange -Block $blockText -FieldName 'explanation'
  $arrFieldName = if ($r.IsRanking) { 'correctOrder' } else { 'correctAnswers' }
  $arrMatch = [regex]::Match($blockText, "$arrFieldName\s*:\s*\[[^\]]+\]")

  $optLines = ($r.Letters | ForEach-Object { "    $_" + ': "' + (Esc $r.NewOptions[$_]) + '"' }) -join ",`n"
  $newOptionsBlock = "options: {`n$optLines`n  }"

  $explLines = @()
  $explLines += '    rationale: "' + (Esc $r.RationaleText) + '"'
  $explLines += ($r.Letters | ForEach-Object { "    $_" + ': "' + (Esc $r.NewExplanation[$_]) + '"' })
  $newExplBlock = "explanation: {`n" + ($explLines -join ",`n") + "`n  }"

  if ($r.IsRanking) {
    $newArrText = "correctOrder: [" + (($r.NewCorrectOrder | ForEach-Object { '"' + $_ + '"' }) -join ', ') + "]"
  } else {
    $newArrText = "correctAnswers: [" + (($r.NewCorrectAnswers | ForEach-Object { '"' + $_ + '"' }) -join ', ') + "]"
  }

  # Splice all three replacements into blockText, working from the LAST index
  # backwards so earlier replacements' indices stay valid.
  $optFieldStart = ([regex]::Match($blockText,'options\s*:\s*\{')).Index
  $explFieldStart = ([regex]::Match($blockText,'explanation\s*:\s*\{')).Index
  $splices = @(
    @{ Start = $optFieldStart; End = $optRange.CloseIdx + 1; New = $newOptionsBlock },
    @{ Start = $explFieldStart; End = $explRange.CloseIdx + 1; New = $newExplBlock },
    @{ Start = $arrMatch.Index; End = $arrMatch.Index + $arrMatch.Length; New = $newArrText }
  )

  $sorted = $splices | Sort-Object Start -Descending
  foreach ($sp in $sorted) {
    $blockText = $blockText.Substring(0, $sp.Start) + $sp.New + $blockText.Substring($sp.End)
  }

  $rebuilt.Append($content.Substring($cursor, $r.OrigStart - $cursor)) | Out-Null
  $rebuilt.Append($blockText) | Out-Null
  $cursor = $r.OrigEnd
}
$rebuilt.Append($content.Substring($cursor)) | Out-Null

Set-Content -Path $OutPath -Value $rebuilt.ToString() -NoNewline
Write-Host "Rewrote $($results.Count) questions -> $OutPath"
