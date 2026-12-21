# Jalankan dari akar repo dengan PowerShell 7. Hanya membaca kode dan menulis laporan.
$ErrorActionPreference='Stop'
$checkpoint='D:/_bandarjaya/lumpatan-R3-01a2942b'
$old=Import-Csv -LiteralPath "$checkpoint/baseline.csv"
$before=@{}
foreach ($entry in $old){ $before[$entry.Path]=$entry.SHA256 }
$after=@{}
$files=@(Get-ChildItem src,public,docs,e2e,tests -Recurse -File | Where-Object { $_.FullName -notlike "$PSScriptRoot\*" }) + @(Get-ChildItem *.ts,*.json,*.mjs -File)
foreach ($file in $files){
 $name=[IO.Path]::GetRelativePath($PWD.Path,$file.FullName).Replace('\','/')
 $after[$name]=(Get-FileHash -LiteralPath $file.FullName).Hash
}
$rows=foreach($name in (($before.Keys+$after.Keys)|Sort-Object -Unique)){
 if($before[$name] -ne $after[$name]){
  [PSCustomObject]@{Path=$name;BeforeSHA256=($before[$name] ?? 'NEW');AfterSHA256=($after[$name] ?? 'MISSING')}
 }
}
$rows|Export-Csv "$PSScriptRoot/perubahan.csv"
$protected=foreach($name in ($before.Keys|Sort-Object)){
 if($name -match '^src/(app/perangkat/|components/perangkat/|app/api/|lib/)|^public/jurnal/|^docs/jurnal/|^package|^next.config'){
  [PSCustomObject]@{Path=$name;Baseline=$before[$name];Current=$after[$name];Match=($before[$name] -eq $after[$name])}
 }
}
$protected|Export-Csv "$PSScriptRoot/terlindungi.csv"
$rows.Path
"Baseline $($old.Count), protected $($protected.Count), changed $(@($protected|Where-Object {-not $_.Match}).Count)"

