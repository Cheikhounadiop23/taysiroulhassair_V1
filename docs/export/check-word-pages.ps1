# Ouvre le DOCX en lecture seule dans Word pour relever les limites de page apres pagination.
param([switch]$Final,[switch]$Personal,[switch]$Guide,[switch]$Deployed,[switch]$Revised,[switch]$Figma,[switch]$Charte)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$exportRoot=[IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../livraison'))
if ($Charte) { $exportRoot=Join-Path $exportRoot 'charte-et-prototype' }
elseif ($Figma) { $exportRoot=Join-Path $exportRoot 'maquettes-figma' }
elseif ($Revised) { $exportRoot=Join-Path $exportRoot 'corrections-encadreur' }
elseif ($Deployed) { $exportRoot=Join-Path $exportRoot 'deploiement-2026-12-03' }
elseif ($Guide) { $exportRoot=Join-Path $exportRoot 'preparation-soutenance' }
elseif ($Personal) { $exportRoot=Join-Path $exportRoot 'voix-personnelle' }
elseif ($Final) { $exportRoot=Join-Path $exportRoot 'version-finalisee' }
$app=$null
$doc=$null
try {
 $app=New-Object -ComObject Word.Application
 $app.Visible=$false
 $app.DisplayAlerts=0
 $app.Options.Pagination=$false
 $documentName=if($Guide){'Guide_soutenance.docx'}else{'Memoire_Daara_Taysiroul_Hassir.docx'}
 $doc=$app.Documents.Open((Join-Path $exportRoot $documentName),$false,$true)
 $doc.Repaginate()
 $total=$doc.ComputeStatistics(2)
 Write-Output "Pages : $total"
 $pageReport=@()
 # La prochaine position de page borne la plage courante. La derniere va jusqu'a la fin du document.
 for($n=1;$n -le $total;$n++) {
  $start=$doc.GoTo(1,1,$n).Start
  $end=if($n -lt $total){$doc.GoTo(1,1,($n+1)).Start}else{$doc.Content.End}
  $range=$doc.Range($start,$end)
  $pageReport+=@{page=$n;chars=$range.Text.Length;text=$range.Text}
 }
 $pageReport | ConvertTo-Json -Depth 3 | Set-Content (Join-Path $exportRoot 'controle-pages-word.json') -Encoding utf8
 $previewPages=@(1,7,9,10,28,36,51,52,$total)
 if ($Charte) { $previewPages += @($pageReport | Where-Object { $_.text -match 'Figure 3\.(12|13|14|15|16|17) |2\.6 Exigences non fonctionnelles|3\.2\.5 Enchaînements' } | ForEach-Object { $_.page }) }
 elseif ($Revised -or $Figma) { $previewPages += @($pageReport | Where-Object { $_.text -match 'Figure (2\.1|3\.[1-9]) ' } | ForEach-Object { $_.page }) }
 foreach($previewPage in ($previewPages | Sort-Object -Unique)) {
  # Convert pipeline-wrapped values before passing them to Word's COM methods.
  $n=[int]$previewPage
  if($n -gt $total){continue}
  $start=$doc.GoTo(1,1,$n).Start
  $end=if($n -lt $total){$doc.GoTo(1,1,($n+1)).Start}else{$doc.Content.End}
  $range=$doc.Range($start,$end)
  Write-Output "Rendu page $n"
  $bits=$range.EnhMetaFileBits
  $stream=New-Object IO.MemoryStream(,$bits)
  $meta=[Drawing.Imaging.Metafile]::new($stream)
  $previewHeight=[int](900 * $meta.Height / $meta.Width)
  $bmp=[Drawing.Bitmap]::new(900,$previewHeight)
  $graphics=[Drawing.Graphics]::FromImage($bmp)
  $graphics.Clear([Drawing.Color]::White)
  $graphics.DrawImage($meta,0,0,900,$previewHeight)
  $bmp.Save((Join-Path $exportRoot "word-page-$n.png"),[Drawing.Imaging.ImageFormat]::Png)
  $graphics.Dispose();$bmp.Dispose();$meta.Dispose();$stream.Dispose()
 }
} finally {
 if($doc){$doc.Close(0);[Runtime.InteropServices.Marshal]::ReleaseComObject($doc)|Out-Null}
 if($app){$app.Quit();[Runtime.InteropServices.Marshal]::ReleaseComObject($app)|Out-Null}
}
