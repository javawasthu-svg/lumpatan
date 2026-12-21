[CmdletBinding(SupportsShouldProcess, ConfirmImpact='High')]
param()
$ErrorActionPreference='Stop'
$root=(Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '../../..')).Path
$backup=(Resolve-Path -LiteralPath (Join-Path $root '../lumpatan-R13-baseline')).Path
$rows=Import-Csv (Join-Path $PSScriptRoot 'checkpoint.csv') | Where-Object Status -ne 'same'
$restore=foreach($row in $rows) {
  $target=[IO.Path]::GetFullPath((Join-Path $root $row.File))
  $source=[IO.Path]::GetFullPath((Join-Path $backup $row.File))
  if(!$target.StartsWith($root+'\') -or !$source.StartsWith($backup+'\')) {throw 'Lokasi tidak sesuai'}
  if($row.Status -eq 'added') {
    if($row.File -ne 'src/app/(situs)/heritage.css'){throw 'Berkas tambahan tidak dikenali'}
  } elseif((Get-FileHash -LiteralPath $source).Hash -ne $row.R13) {throw "Arsip berbeda $source"}
  if(Test-Path -LiteralPath $target){
    if((Get-FileHash -LiteralPath $target).Hash -ne $row.Current){throw "Ada perubahan lanjutan $target"}
  } elseif($row.Status -ne 'archived'){throw "Berkas hilang $target"}
  [pscustomobject]@{Source=$source;Target=$target;Status=$row.Status}
}
if($PSCmdlet.ShouldProcess($root,"Pulihkan $($restore.Count) berkas dari checkpoint sebelum R13")){
  foreach($entry in $restore){
    if($entry.Status -eq 'added'){
      Copy-Item -LiteralPath $entry.Target -Destination (Join-Path $backup 'heritage.css.r13')
      Remove-Item -LiteralPath $entry.Target
    } else {
      Copy-Item -LiteralPath $entry.Source -Destination $entry.Target -Force
    }
  }
}
