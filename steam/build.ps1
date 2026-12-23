param(
  [string]$Destination=(Join-Path $PSScriptRoot 'windows'),
  [string]$Cache=(Join-Path $env:TEMP 'iskele-build\steam715'),
  [string]$NpmCli
)
$ErrorActionPreference='Stop'
$root=Split-Path $PSScriptRoot
$Destination=[IO.Path]::GetFullPath($Destination)
if(Test-Path -LiteralPath $Destination){throw "Choose an unused -Destination for the next build. $Destination already exists."}
$work=Join-Path $Cache ('make-'+[guid]::NewGuid().ToString("N"))
$tools=Join-Path $work 'tools'
$payload=Join-Path $work 'windows'
New-Item -ItemType Directory -Path $tools,$payload -Force |Out-Null
Push-Location -LiteralPath $root
try{
  & .\tests\package.ps1
  if(!$?){throw 'Check mobile source package'}
  Copy-Item -LiteralPath .\steam\package.json,.\steam\package-lock.json -Destination $tools
  if(!$NpmCli -and (Test-Path -LiteralPath "$Cache\npm\bin\npm-cli.js")){$NpmCli="$Cache\npm\bin\npm-cli.js"}
  Push-Location $tools
  try{
    if($NpmCli){node $NpmCli ci --ignore-scripts --no-fund --no-audit}
    else{npm.cmd ci --ignore-scripts --no-fund --no-audit}
    if($LASTEXITCODE){throw 'Build tool installation failed'}
  }finally{Pop-Location}
  $name='electron-v45.8.2-win32-x64.zip'
  $archive=Join-Path $Cache $name
  if(!(Test-Path -LiteralPath $archive)){
    Invoke-WebRequest "https://github.com/electron/electron/releases/download/v45.8.2/$name" -OutFile $archive
  }
  if((Get-FileHash -LiteralPath $archive).Hash -ne '995589212d0daceb6e37e828dcc565765c343aba9bf2b7acbc4f912c8b1be3b3'){throw 'Electron SHA-256 mismatch'}
  Expand-Archive -LiteralPath $archive -DestinationPath $payload
  Remove-Item -LiteralPath "$payload\resources\default_app.asar"
  node .\steam\package-release.cjs $root $work $payload $tools
  if($LASTEXITCODE){throw 'Packaging failed'}
  foreach($file in 'LICENSE','LICENSES.chromium.html','TostIskelesi.exe','resources\app.asar'){
    if(!(Test-Path -LiteralPath (Join-Path $payload $file) -PathType Leaf)){throw "Missing $file"}
  }
  Copy-Item -LiteralPath $payload -Destination $Destination -Recurse
  $manifest=Get-ChildItem -LiteralPath $Destination -File -Force -Recurse | Sort-Object FullName | ForEach-Object {
    [PSCustomObject]@{Name=$_.FullName.Substring($Destination.Length+1);Hash=(Get-FileHash -LiteralPath $_.FullName -Algorithm SHA256).Hash}
  }
  $manifest | ConvertTo-Json | Set-Content -LiteralPath "$Destination.files.json" -Encoding utf8
  Get-Item -LiteralPath (Join-Path $Destination 'TostIskelesi.exe') |Select-Object FullName,Length
}finally{Pop-Location}
