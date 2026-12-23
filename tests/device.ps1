param([string]$Adb,[string]$Apk="Tost-Iskelesi-v7.16.apk")
$ErrorActionPreference='Stop'
if(!$Adb){
  $Adb="$env:ANDROID_HOME\platform-tools\adb.exe"
  if(!(Test-Path $Adb)){$Adb="$env:TEMP\iskele-build\platform-tools_r37.0.3-win.zip-dir\platform-tools\adb.exe"}
  if(!(Test-Path $Adb)){$Adb=(Get-Command adb.exe).Source}
}
function Invoke-DeviceCommand {
  $result=& $Adb -d @args
  if($LASTEXITCODE){throw 'ADB command failed. Connect exactly one authorized USB test phone.'}
  return $result
}
$devices=@(& $Adb devices -l | Where-Object {$_ -match '^\S+\s+device\s' -and $_ -notmatch '^emulator-'})
if(!$devices.Count){throw 'No authorized Android device. Connect a test phone via USB.'}
if((Invoke-DeviceCommand shell getprop ro.kernel.qemu) -eq '1'){throw 'Emulator detected'}
$api=[int](Invoke-DeviceCommand shell getprop ro.build.version.sdk)
if($api -lt 26){throw 'Minimum Android API is 26'}
$package='com.tostiskelesi.oyun'
$apkPath=(Resolve-Path -LiteralPath $Apk).Path
if((Get-FileHash $apkPath).Hash -ne '9836437340B7F0A36FBA58664241E3D93839EDDBB7E2A676B020ACAAE3756CD4'){throw 'Use the verified v7.16 test APK'}
Invoke-DeviceCommand install -r $apkPath
Invoke-DeviceCommand shell am start -W -n "$package/.MainActivity"
Start-Sleep -Seconds 3
$windows=Invoke-DeviceCommand shell dumpsys window windows
if(!($windows -match 'mCurrentFocus=.*com\.tostiskelesi\.oyun')){throw 'Game not in foreground. Check device screen.'}
$activity=Invoke-DeviceCommand shell dumpsys activity top
if(!($activity -match 'mCurrentConfig=.*\bland\b|mConfiguration=.*\bland\b|mOverrideConfig=.*\bland\b')){throw 'Landscape status inconclusive. Check the phone.'}
Write-Output "USB device API $api. App in foreground and landscape. Check rendering, drag, both grill sides, serving and resume on the device."
