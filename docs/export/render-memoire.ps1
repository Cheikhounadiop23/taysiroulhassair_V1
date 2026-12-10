# Utilise la pagination et le moteur d'export de Word pour produire les sorties de verification.
param([switch]$WithPdf,[switch]$Final,[switch]$Personal,[switch]$Guide,[switch]$Deployed,[switch]$Revised,[switch]$Figma,[switch]$Charte)
$ErrorActionPreference = 'Stop'
$exportRoot = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../livraison'))
if ($Charte) { $exportRoot = Join-Path $exportRoot 'charte-et-prototype' }
elseif ($Figma) { $exportRoot = Join-Path $exportRoot 'maquettes-figma' }
elseif ($Revised) { $exportRoot = Join-Path $exportRoot 'corrections-encadreur' }
elseif ($Deployed) { $exportRoot = Join-Path $exportRoot 'deploiement-2026-12-03' }
elseif ($Guide) { $exportRoot = Join-Path $exportRoot 'preparation-soutenance' }
elseif ($Personal) { $exportRoot = Join-Path $exportRoot 'voix-personnelle' }
elseif ($Final) { $exportRoot = Join-Path $exportRoot 'version-finalisee' }
$wordFile = Join-Path $exportRoot 'Memoire_Daara_Taysiroul_Hassir.docx'
$pdfFile = Join-Path $exportRoot 'Memoire_Daara_Taysiroul_Hassir.pdf'
if ($Guide) { $wordFile=Join-Path $exportRoot 'Guide_soutenance.docx'; $pdfFile=Join-Path $exportRoot 'Guide_soutenance.pdf' }
$wordApp = $null
$memoDoc = $null
# Les objets COM sont nettoyes en fin de traitement meme si une operation d'export echoue.
try {
    $wordApp = New-Object -ComObject Word.Application
    $wordApp.Visible = $false
    $wordApp.DisplayAlerts = 0
    $wordApp.Options.Pagination = $false
    $wordApp.Options.UpdateFieldsAtPrint = $false
    $wordApp.Options.UpdateLinksAtPrint = $false
    Write-Output 'Ouverture du DOCX...'
    $memoDoc = $wordApp.Documents.Open($wordFile, $false, $false)
    Write-Output 'Document ouvert. Pagination...'
    $memoDoc.Repaginate()
    Write-Output ('Pagination initiale : ' + $memoDoc.ComputeStatistics(2))
    foreach ($memoToc in $memoDoc.TablesOfContents) { Write-Output 'Actualisation du sommaire...'; $memoToc.Update() }
    Write-Output 'Sommaires actualises. Recalcul...'
    $memoDoc.Repaginate()
    foreach ($memoToc in $memoDoc.TablesOfContents) { $memoToc.UpdatePageNumbers() }
    $pageCount = $memoDoc.ComputeStatistics(2)
    $wordCount = $memoDoc.ComputeStatistics(0)
    $memoDoc.Save()
    Write-Output 'Enregistrement termine.'
    if ($WithPdf) { $memoDoc.ExportAsFixedFormat($pdfFile, 17, $false, 0, 0, 1, 999, 0, $true, $true, 1, $false, $true, $false) }
    @{pages=$pageCount;words=$wordCount;tables=$memoDoc.Tables.Count;images=$memoDoc.InlineShapes.Count;contents=$memoDoc.TablesOfContents.Count} | ConvertTo-Json | Set-Content -LiteralPath (Join-Path $exportRoot 'controle-word.json') -Encoding utf8
    Write-Output "Word finalise : $pageCount pages ; $wordCount mots."
} finally {
    if ($memoDoc) { $memoDoc.Close(0); [System.Runtime.InteropServices.Marshal]::ReleaseComObject($memoDoc) | Out-Null }
    if ($wordApp) { $wordApp.Quit(); [System.Runtime.InteropServices.Marshal]::ReleaseComObject($wordApp) | Out-Null }
}
