Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

function Read-TextWithBom {
  param([string]$Path)
  $bytes = [System.IO.File]::ReadAllBytes($Path)
  $hasBom = $false
  $offset = 0
  if ($bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF) {
    $hasBom = $true
    $offset = 3
  }
  $text = [System.Text.Encoding]::UTF8.GetString($bytes, $offset, $bytes.Length - $offset)
  [PSCustomObject]@{ Text = $text; HasBom = $hasBom }
}

function Write-TextWithBom {
  param([string]$Path,[string]$Text,[bool]$HasBom)
  $enc = [System.Text.UTF8Encoding]::new($HasBom)
  [System.IO.File]::WriteAllText($Path, $Text, $enc)
}

$targets = @(
  'daara_taysiroul_hassir_actualites.html',
  'daara_taysiroul_hassir_bibliotheque.html',
  'daara_taysiroul_hassir_contact.html',
  'daara_taysiroul_hassir_daara.html',
  'daara_taysiroul_hassir_elearning.html',
  'daara_taysiroul_hassir_inscription.html',
  'daara_taysiroul_hassir_mission.html',
  'daara_taysiroul_hassir_programmes.html',
  'daara_taysiroul_hassir_vie_associative.html'
)

$summary = New-Object System.Collections.Generic.List[object]

foreach ($fileName in $targets) {
  if (-not (Test-Path $fileName)) { continue }

  $htmlInfo = Read-TextWithBom $fileName
  $html = $htmlInfo.Text

  $cssHrefMatch = [regex]::Match($html, '<link[^>]*rel=["'']["'']?stylesheet["'']?[^>]*href=["''](style/[^"'']+\.css)["'']', 'IgnoreCase')
  if (-not $cssHrefMatch.Success) {
    $summary.Add([PSCustomObject]@{File=$fileName; Status='skip'; UniqueClasses=0; Note='no css link'})
    continue
  }
  $cssHref = $cssHrefMatch.Groups[1].Value
  if (-not (Test-Path $cssHref)) {
    $summary.Add([PSCustomObject]@{File=$fileName; Status='skip'; UniqueClasses=0; Note='missing css'})
    continue
  }

  $base = [IO.Path]::GetFileNameWithoutExtension($fileName)
  $slug = ($base -replace '[^a-zA-Z0-9]','-')
  $slugEsc = [regex]::Escape($slug)

  $head = (git show ("HEAD:" + $fileName) 2>$null) -join "`n"
  if (-not $head) {
    $summary.Add([PSCustomObject]@{File=$fileName; Status='skip'; UniqueClasses=0; Note='no head version'})
    continue
  }

  $headStyleMatches = [regex]::Matches($head, '<[^>]*\bstyle="([^"]*)"[^>]*>', [System.Text.RegularExpressions.RegexOptions]::Singleline)
  if ($headStyleMatches.Count -eq 0) {
    $summary.Add([PSCustomObject]@{File=$fileName; Status='skip'; UniqueClasses=0; Note='no inline in head'})
    continue
  }
  $styles = @()
  foreach ($m in $headStyleMatches) {
    $s = $m.Groups[1].Value.Trim()
    if (-not $s.TrimEnd().EndsWith(';')) { $s = $s + ';' }
    $styles += $s
  }

  $tagRegex = [regex]::new('<[^>]*\bclass="[^"]*' + $slugEsc + '-inl-\d{3}[^"]*"[^>]*>', [System.Text.RegularExpressions.RegexOptions]::Singleline)
  $tagMatches = $tagRegex.Matches($html)
  if ($tagMatches.Count -ne $styles.Count) {
    $summary.Add([PSCustomObject]@{File=$fileName; Status='skip'; UniqueClasses=0; Note=('count mismatch html=' + $tagMatches.Count + ' head=' + $styles.Count)})
    continue
  }

  $styleToClass = [ordered]@{}
  $iRef = [ref]0
  $newHtml = $tagRegex.Replace($html, [System.Text.RegularExpressions.MatchEvaluator]{
    param($match)
    $i = $iRef.Value
    $iRef.Value++

    $style = $styles[$i]
    if (-not $styleToClass.Contains($style)) {
      $next = $styleToClass.Count + 1
      $styleToClass[$style] = ('{0}-inl-{1:D3}' -f $slug, $next)
    }
    $targetClass = [string]$styleToClass[$style]

    $tag = $match.Value
    $cm = [regex]::Match($tag, '\bclass="([^"]*)"')
    if (-not $cm.Success) { return $tag }

    $classVal = $cm.Groups[1].Value
    $classes = @()
    foreach ($c in ($classVal -split '\s+')) {
      if (-not [string]::IsNullOrWhiteSpace($c)) {
        if ($c -notmatch ('^' + $slugEsc + '-inl-\d{3}$')) {
          $classes += $c
        }
      }
    }
    if ($classes -notcontains $targetClass) { $classes += $targetClass }
    $newClassVal = ($classes -join ' ').Trim()

    return [regex]::Replace($tag, 'class="[^"]*"', ('class="' + $newClassVal + '"'), 1)
  })

  Write-TextWithBom $fileName $newHtml $htmlInfo.HasBom

  $cssInfo = Read-TextWithBom $cssHref
  $cssLines = $cssInfo.Text -split "`r?`n"
  $fileEsc = [regex]::Escape($fileName)

  $filtered = New-Object System.Collections.Generic.List[string]
  foreach ($line in $cssLines) {
    if ($line -match ('^\s*/\*\s*Inline styles migrated from ' + $fileEsc + '.*\*/\s*$')) { continue }
    if ($line -match ('^\s*\.' + $slugEsc + '-inl-\d{3}\s*\{.*\}\s*$')) { continue }
    $filtered.Add($line)
  }

  $append = New-Object System.Collections.Generic.List[string]
  $append.Add('')
  $append.Add('/* Inline styles migrated from ' + $fileName + ' */')
  foreach ($entry in $styleToClass.GetEnumerator()) {
    $append.Add('.' + [string]$entry.Value + '{' + [string]$entry.Key + '}')
  }

  $newCss = ($filtered -join "`n").TrimEnd("`r", "`n") + "`n" + ($append -join "`n") + "`n"
  Write-TextWithBom $cssHref $newCss $cssInfo.HasBom

  $summary.Add([PSCustomObject]@{File=$fileName; Status='ok'; UniqueClasses=$styleToClass.Count; Note='rebuilt'})
}

$summary | Sort-Object File | Format-Table -AutoSize
