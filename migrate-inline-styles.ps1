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
  param(
    [string]$Path,
    [string]$Text,
    [bool]$HasBom
  )
  $enc = [System.Text.UTF8Encoding]::new($HasBom)
  [System.IO.File]::WriteAllText($Path, $Text, $enc)
}

function Get-PageCssHref {
  param([string]$HtmlText)
  $m = [regex]::Match($HtmlText, '<link[^>]*rel=["'']["'']?stylesheet["'']?[^>]*href=["''](style/[^"'']+\.css)["'']', 'IgnoreCase')
  if ($m.Success) { return $m.Groups[1].Value }
  return $null
}

function Get-InlineStyleCount {
  param([string]$HtmlText)
  return [regex]::Matches($HtmlText, 'style="').Count
}

function ClassExistsInCss {
  param(
    [string]$CssText,
    [string]$ClassName
  )
  $pattern = '\.' + [regex]::Escape($ClassName) + '\s*\{'
  return [regex]::IsMatch($CssText, $pattern)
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
  if (-not (Test-Path -LiteralPath $fileName)) {
    continue
  }

  $htmlInfo = Read-TextWithBom -Path $fileName
  $html = $htmlInfo.Text
  $cssHref = Get-PageCssHref -HtmlText $html
  if (-not $cssHref) {
    $summary.Add([PSCustomObject]@{ File=$fileName; Mode='skip'; InlineBefore=0; HtmlChanges=0; CssRulesAdded=0; Note='no linked page css' })
    continue
  }

  $cssPath = Join-Path -Path (Get-Location) -ChildPath ($cssHref -replace '/', [System.IO.Path]::DirectorySeparatorChar)
  if (-not (Test-Path -LiteralPath $cssPath)) {
    $summary.Add([PSCustomObject]@{ File=$fileName; Mode='skip'; InlineBefore=0; HtmlChanges=0; CssRulesAdded=0; Note='css file missing' })
    continue
  }

  $cssInfo = Read-TextWithBom -Path $cssPath
  $cssText = $cssInfo.Text

  $baseName = [System.IO.Path]::GetFileNameWithoutExtension($fileName)
  $slug = ($baseName -replace '[^a-zA-Z0-9]', '-')
  if ([string]::IsNullOrWhiteSpace($slug)) { $slug = 'page' }

  $inlineBefore = Get-InlineStyleCount -HtmlText $html
  $cssRulesAdded = 0
  $htmlChanged = 0

  if ($inlineBefore -gt 0) {
    $styleToClass = [ordered]@{}
    $counter = 1

    $tagRegex = [regex]::new('<[^>]*\bstyle="[^"]*"[^>]*>', [System.Text.RegularExpressions.RegexOptions]::Singleline)
    $newHtml = $tagRegex.Replace($html, [System.Text.RegularExpressions.MatchEvaluator]{
      param($match)
      $tag = $match.Value

      $styleMatch = [regex]::Match($tag, '\bstyle="([^"]*)"')
      if (-not $styleMatch.Success) {
        return $tag
      }

      $styleValue = $styleMatch.Groups[1].Value.Trim()
      if (-not $styleToClass.Contains($styleValue)) {
        $className = '{0}-inl-{1:D3}' -f $slug, $counter
        $styleToClass[$styleValue] = $className
        $counter++
      }
      $className = [string]$styleToClass[$styleValue]

      $tagNoStyle = [regex]::Replace($tag, '\s*style="[^"]*"', '', 1)
      $classMatch = [regex]::Match($tagNoStyle, '\bclass="([^"]*)"')

      if ($classMatch.Success) {
        $existing = $classMatch.Groups[1].Value.Trim()
        $tokens = @()
        if ($existing.Length -gt 0) { $tokens = $existing -split '\s+' }
        if ($tokens -notcontains $className) {
          $joined = if ($existing.Length -gt 0) { "$existing $className" } else { $className }
          $tagNoStyle = [regex]::Replace($tagNoStyle, 'class="[^"]*"', ('class="' + $joined + '"'), 1)
        }
        return $tagNoStyle
      }

      return [regex]::Replace($tagNoStyle, '^<([^\s>/]+)', ('<$1 class="' + $className + '"'), 1)
    })

    if ($newHtml -ne $html) {
      Write-TextWithBom -Path $fileName -Text $newHtml -HasBom $htmlInfo.HasBom
      $htmlChanged = 1
      $html = $newHtml
    }

    if ($styleToClass.Count -gt 0) {
      $newRules = New-Object System.Collections.Generic.List[string]
      foreach ($entry in $styleToClass.GetEnumerator()) {
        $styleText = [string]$entry.Key
        if (-not $styleText.TrimEnd().EndsWith(';')) {
          $styleText = $styleText + ';'
        }
        $className = [string]$entry.Value
        if (-not (ClassExistsInCss -CssText $cssText -ClassName $className)) {
          $newRules.Add('.' + $className + '{' + $styleText + '}')
        }
      }

      if ($newRules.Count -gt 0) {
        $lines = New-Object System.Collections.Generic.List[string]
        $lines.Add('')
        $lines.Add('/* Inline styles migrated from ' + $fileName + ' */')
        foreach ($r in $newRules) { $lines.Add($r) }

        $cssText = $cssText.TrimEnd("`r", "`n") + "`n" + ($lines -join "`n") + "`n"
        Write-TextWithBom -Path $cssPath -Text $cssText -HasBom $cssInfo.HasBom
        $cssRulesAdded = $newRules.Count
      }
    }

    $summary.Add([PSCustomObject]@{ File=$fileName; Mode='convert'; InlineBefore=$inlineBefore; HtmlChanges=$htmlChanged; CssRulesAdded=$cssRulesAdded; Note='ok' })
    continue
  }

  # Recovery mode: no inline styles left, but classes may exist without CSS rules.
  $classPattern = $slug + '-inl-\d{3}'
  $classTagRegex = [regex]::new('<[^>]*\bclass="[^"]*' + $classPattern + '[^"]*"[^>]*>', [System.Text.RegularExpressions.RegexOptions]::Singleline)
  $classMatches = $classTagRegex.Matches($html)
  if ($classMatches.Count -eq 0) {
    $summary.Add([PSCustomObject]@{ File=$fileName; Mode='none'; InlineBefore=0; HtmlChanges=0; CssRulesAdded=0; Note='already clean' })
    continue
  }

  $headRaw = git show ("HEAD:" + $fileName) 2>$null
  if (-not $headRaw) {
    $summary.Add([PSCustomObject]@{ File=$fileName; Mode='recover'; InlineBefore=0; HtmlChanges=0; CssRulesAdded=0; Note='head source unavailable' })
    continue
  }
  $headText = ($headRaw -join "`n")

  $headStyleMatches = [regex]::Matches($headText, '<[^>]*\bstyle="([^"]*)"[^>]*>', [System.Text.RegularExpressions.RegexOptions]::Singleline)
  if ($headStyleMatches.Count -eq 0) {
    $summary.Add([PSCustomObject]@{ File=$fileName; Mode='recover'; InlineBefore=0; HtmlChanges=0; CssRulesAdded=0; Note='no head inline styles' })
    continue
  }

  if ($headStyleMatches.Count -ne $classMatches.Count) {
    $summary.Add([PSCustomObject]@{ File=$fileName; Mode='recover'; InlineBefore=0; HtmlChanges=0; CssRulesAdded=0; Note=('count mismatch: head=' + $headStyleMatches.Count + ', classes=' + $classMatches.Count) })
    continue
  }

  $classToStyle = [ordered]@{}
  for ($i = 0; $i -lt $classMatches.Count; $i++) {
    $tag = $classMatches[$i].Value
    $cm = [regex]::Match($tag, $classPattern)
    if (-not $cm.Success) { continue }
    $cls = $cm.Value

    $sty = $headStyleMatches[$i].Groups[1].Value.Trim()
    if (-not $sty.TrimEnd().EndsWith(';')) {
      $sty = $sty + ';'
    }

    if (-not $classToStyle.Contains($cls)) {
      $classToStyle[$cls] = $sty
    }
  }

  $recoverRules = New-Object System.Collections.Generic.List[string]
  foreach ($entry in $classToStyle.GetEnumerator()) {
    $cls = [string]$entry.Key
    $sty = [string]$entry.Value
    if (-not (ClassExistsInCss -CssText $cssText -ClassName $cls)) {
      $recoverRules.Add('.' + $cls + '{' + $sty + '}')
    }
  }

  if ($recoverRules.Count -gt 0) {
    $lines = New-Object System.Collections.Generic.List[string]
    $lines.Add('')
    $lines.Add('/* Inline styles migrated from ' + $fileName + ' (recovered) */')
    foreach ($r in $recoverRules) { $lines.Add($r) }

    $cssText = $cssText.TrimEnd("`r", "`n") + "`n" + ($lines -join "`n") + "`n"
    Write-TextWithBom -Path $cssPath -Text $cssText -HasBom $cssInfo.HasBom
    $cssRulesAdded = $recoverRules.Count
  }

  $summary.Add([PSCustomObject]@{ File=$fileName; Mode='recover'; InlineBefore=0; HtmlChanges=0; CssRulesAdded=$cssRulesAdded; Note='ok' })
}

$summary | Sort-Object File | Format-Table -AutoSize
