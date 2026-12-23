# Local preparation only. This script never connects to Steam or runs SteamCMD.
param(
  [Parameter(Mandatory)][ValidateRange(1,4294967295)][long]$AppId,
  [Parameter(Mandatory)][ValidateRange(1,4294967295)][long]$DepotId,
  [switch]$Upload
)
$ErrorActionPreference='Stop'
$root=Join-Path $PSScriptRoot 'windows'
$expected=Get-Content -LiteralPath "$root.files.json" -Raw -Encoding utf8 | ConvertFrom-Json
$text=Get-Content -LiteralPath (Join-Path $PSScriptRoot 'steam-pipe.vdf.in') -Raw -Encoding utf8
# Launching the game through Steam can leave a Chromium diagnostic beside the EXE.
if($text -notmatch '(?m)^\s*"FileExclusion"\s+"debug\.log"\s*$'){throw 'Missing exclusion for debug.log'}
$runtimeLog=Join-Path $root 'debug.log'
$actual=@(Get-ChildItem -LiteralPath $root -File -Force -Recurse | Where-Object { $_.FullName -ne $runtimeLog })
if($actual.Count -ne $expected.Count){throw 'Windows package changed. Check for extra or missing files.'}
$hashes=@{}
foreach($item in $expected){$hashes[$item.Name]=$item.Hash}
foreach($file in $actual){
  $name=$file.FullName.Substring($root.Length+1)
  if(!$hashes.ContainsKey($name) -or (Get-FileHash -LiteralPath $file.FullName -Algorithm SHA256).Hash -ne $hashes[$name]){
    throw "Check unexpected or modified file: $name"
  }
}
if(!$hashes['TostIskelesi.exe'] -or !$hashes['resources\app.asar']){throw 'Incomplete Windows package.'}
$mode=if($Upload){'upload'}else{'preview'}
$preview=if($Upload){'0'}else{'1'}
$scripts=Join-Path $PSScriptRoot 'scripts'
New-Item -ItemType Directory -Force -Path $scripts,(Join-Path $PSScriptRoot 'build-cache')|Out-Null
$text=$text.Replace('__APP_ID__',"$AppId").Replace('__DEPOT_ID__',"$DepotId").Replace('__PREVIEW__',$preview)
if($text -match 'SetLive|__[A-Z_]+__'){throw 'Invalid build template'}
$output=Join-Path $scripts "tost-$mode.vdf"
Set-Content -LiteralPath $output -Value $text -Encoding ascii
Write-Output "Verified $($actual.Count) files. Prepared $mode only. No upload performed."
Write-Output $output
