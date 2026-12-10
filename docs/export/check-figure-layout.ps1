param([switch]$Figma,[switch]$Charte)
$ErrorActionPreference='Stop'
$app=$null
$doc=$null
$out=[IO.Path]::GetFullPath((Join-Path $PSScriptRoot $(if($Charte){'../livraison/charte-et-prototype'}elseif($Figma){'../livraison/maquettes-figma'}else{'../livraison/corrections-encadreur'})))
try {
 $app=New-Object -ComObject Word.Application
 $app.Visible=$false
 $app.DisplayAlerts=0
 $doc=$app.Documents.Open((Join-Path $out 'Memoire_Daara_Taysiroul_Hassir.docx'),$false,$true)
 $doc.Repaginate()
 $rows=@()
 for($i=2;$i -le $doc.InlineShapes.Count;$i++) {
  $shape=$doc.InlineShapes.Item($i)
  $following=$doc.Range($shape.Range.End,[Math]::Min($shape.Range.End+300,$doc.Content.End)).Paragraphs
  $captionRange=$null
  for($j=1;$j -le $following.Count;$j++) {
   if($following.Item($j).Range.Text -match '^Figure ') {$captionRange=$following.Item($j).Range;break}
  }
  $rows+=@{image=$shape.AlternativeText;imagePage=$shape.Range.Information(3);height=$shape.Height;caption=if($captionRange){$captionRange.Text}else{''};captionPage=if($captionRange){$captionRange.Information(3)}else{0}}
 }
 $rows | ConvertTo-Json -Depth 3 | Set-Content (Join-Path $out 'controle-placement-figures.json') -Encoding UTF8
 $rows | Where-Object {$_.imagePage -ne $_.captionPage} | ConvertTo-Json -Depth 3
 Write-Output ('Figures contrôlées : '+$rows.Count)
} finally {
 if($doc){$doc.Close(0);[Runtime.InteropServices.Marshal]::ReleaseComObject($doc)|Out-Null}
 if($app){$app.Quit();[Runtime.InteropServices.Marshal]::ReleaseComObject($app)|Out-Null}
}
