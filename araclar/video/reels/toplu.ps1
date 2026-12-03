# Altın 40 toplu render: out/youtube/<id>.mp4 yoksa render eder; günlük out/toplu.log
Set-Location C:\Users\mehme\Protyp\araclar\video\reels
$ids = Get-ChildItem src/projeler/oto/*.ts | Where-Object { $_.Name -ne 'hepsi.ts' } | ForEach-Object { $_.BaseName }
foreach ($id in $ids) {
  $hedef = "out/youtube/$id.mp4"
  if (Test-Path $hedef) { continue }
  $bas = Get-Date
  npx remotion render src/index.ts $id "out/$id.mp4" --concurrency=50% --log=error 2>&1 | Out-File -Append out/toplu.log
  if ($LASTEXITCODE -eq 0 -and (Test-Path "out/$id.mp4")) { Copy-Item "out/$id.mp4" $hedef -Force; "OK $id $([int]((Get-Date)-$bas).TotalSeconds)s" | Out-File -Append out/toplu.log }
  else { "HATA $id" | Out-File -Append out/toplu.log }
}
"BITTI" | Out-File -Append out/toplu.log
