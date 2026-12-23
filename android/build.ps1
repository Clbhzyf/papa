param(
  [string]$Jdk=$env:JAVA_HOME,
  [string]$Tools="$env:ANDROID_HOME\build-tools\36.0.0",
  [string]$Platform="$env:ANDROID_HOME\platforms\android-36\android.jar",
  [string]$Bundletool=$env:BUNDLETOOL_JAR,
  [switch]$Release,
  [switch]$InitUploadKey,
  [string]$Output
)
$ErrorActionPreference="Stop"
$root=Split-Path $PSScriptRoot
$ext=if($Release){'aab'}else{'apk'}
if(!$Output){$Output=Join-Path $root "Tost-Iskelesi-v7.16.$ext"}
if(!$Output.EndsWith(".$ext")){throw "Use a .$ext output path"}
if($InitUploadKey -and !$Release){throw 'InitUploadKey requires Release'}
if($Release -and (!$Bundletool -or !(Test-Path -LiteralPath $Bundletool))){throw 'Missing bundletool JAR'}
if(Test-Path -LiteralPath $Output){throw "Choose a new output path using -Output"}
$build=Join-Path ([IO.Path]::GetTempPath()) ("tost-"+[guid]::NewGuid().ToString("N"))
function Invoke-BuildTool([string]$exe) {
  & $exe @args
  if($LASTEXITCODE -ne 0){throw "$exe failed with code $LASTEXITCODE"}
}
foreach($dir in "classes","assets","res\drawable-nodpi","dex"){
  New-Item -ItemType Directory -Path "$build\$dir" -Force | Out-Null
}
New-Item -ItemType Directory -Path "$build\assets\assets" | Out-Null
Copy-Item -LiteralPath "$root\assets\icon-192.png" -Destination "$build\res\drawable-nodpi\icon.png"
$files=Get-Content -Raw -LiteralPath "$root\paket.json" | ConvertFrom-Json
foreach($file in $files){
  Copy-Item -LiteralPath "$root\$file" -Destination "$build\assets\$file"
}
Invoke-BuildTool "$Tools\aapt2.exe" compile --dir "$build\res" -o "$build\res.zip"
Invoke-BuildTool "$Jdk\bin\javac.exe" -encoding UTF-8 -source 8 -target 8 -bootclasspath "$Platform;$Tools\core-lambda-stubs.jar" -d "$build\classes" "$PSScriptRoot\MainActivity.java"
Invoke-BuildTool "$Jdk\bin\jar.exe" cf "$build\app.jar" -C "$build\classes" .
Invoke-BuildTool "$Jdk\bin\java.exe" -cp "$Tools\lib\d8.jar" com.android.tools.r8.D8 --min-api 26 --lib $Platform --output "$build\dex" "$build\app.jar"
if($Release){
  Invoke-BuildTool "$Tools\aapt2.exe" link --proto-format -o "$build\base.zip" -I $Platform --manifest "$PSScriptRoot\AndroidManifest.xml" "$build\res.zip"
  Expand-Archive -LiteralPath "$build\base.zip" -DestinationPath "$build\base"
  New-Item -ItemType Directory -Path "$build\base\manifest" | Out-Null
  Move-Item -LiteralPath "$build\base\AndroidManifest.xml" -Destination "$build\base\manifest\AndroidManifest.xml"
  Invoke-BuildTool "$Jdk\bin\jar.exe" cMf "$build\module.zip" -C "$build\base" . -C "$build" dex -C "$build" assets
  Invoke-BuildTool "$Jdk\bin\java.exe" -jar $Bundletool build-bundle "--modules=$build\module.zip" "--output=$build\unsigned.aab"
  & "$PSScriptRoot\sign-upload.ps1" -Jdk $Jdk -InputBundle "$build\unsigned.aab" -SignedBundle "$build\signed.aab" -Initialize:$InitUploadKey
  Invoke-BuildTool "$Jdk\bin\java.exe" -jar $Bundletool validate "--bundle=$build\signed.aab"
  Copy-Item -LiteralPath "$build\signed.aab" -Destination $Output
  return
}
Invoke-BuildTool "$Tools\aapt2.exe" link -o "$build\app.apk" -I $Platform --manifest "$PSScriptRoot\AndroidManifest.xml" "$build\res.zip"
# Use jar for nested asset paths so Android always sees forward slashes.
Invoke-BuildTool "$Jdk\bin\jar.exe" uf "$build\app.apk" -C "$build\dex" classes.dex -C "$build" assets
Invoke-BuildTool "$Tools\zipalign.exe" -f 4 "$build\app.apk" "$build\aligned.apk"
$key=Join-Path ([IO.Path]::GetTempPath()) 'tost-iskele-test-only.jks'
if(!(Test-Path -LiteralPath $key)){
  Invoke-BuildTool "$Jdk\bin\keytool.exe" -genkeypair -keystore $key -alias test -keyalg RSA -keysize 2048 -validity 3650 -storepass android -keypass android -dname "CN=Tost Iskelesi Test"
}
Invoke-BuildTool "$Jdk\bin\java.exe" -jar "$Tools\lib\apksigner.jar" sign --ks $key --ks-pass pass:android --v4-signing-enabled false --out $Output "$build\aligned.apk"
Invoke-BuildTool "$Jdk\bin\java.exe" -jar "$Tools\lib\apksigner.jar" verify --verbose $Output
Invoke-BuildTool "$Tools\aapt2.exe" dump badging $Output
