param([string]$Apk="Tost-Iskelesi-v7.16.apk",[string]$Bundle="Tost-Iskelesi-v7.16.aab",[string]$Web="Tost-Iskelesi-v7.16-web.zip")
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$root=Split-Path $PSScriptRoot
$files=Get-Content -Raw -LiteralPath "$root\paket.json" | ConvertFrom-Json
if($files -cnotcontains "assets/OFL.txt"){throw 'Missing font license'}
if($files -cnotcontains "sound-bank.js"){throw 'Missing audio'}
$bank=(Get-Content -Raw -LiteralPath "$root\sound-bank.js" -Encoding ASCII).Trim()
if($bank -cnotmatch '^const PierSamples=(\{"[a-z]+":"[A-Za-z0-9+/=]+"(?:,"[a-z]+":"[A-Za-z0-9+/=]+")*\});$'){throw 'Bad audio bank'}
$audio=$Matches[1] | ConvertFrom-Json
$sources=(Get-Content -Raw -LiteralPath "$root\docs\ses-kaynaklari.json" -Encoding UTF8 | ConvertFrom-Json).samples
if(@($audio.PSObject.Properties).Count -ne $sources.Count){throw 'Unexpected audio sample count'}
foreach($item in $sources){
  $bytes=[Convert]::FromBase64String($audio.($item.name))
  $stream=New-Object System.IO.MemoryStream(,$bytes)
  try{$digest=(Get-FileHash -InputStream $stream -Algorithm SHA256).Hash}finally{$stream.Dispose()}
  if($digest -ne $item.sha256){throw ('Unverified audio '+$item.name)}
}
Write-Output "Verified $($sources.Count) audio samples"
foreach($file in $Apk,$Bundle,$Web){
  $aab=$file.EndsWith('.aab')
  $android=$aab -or $file.EndsWith('.apk')
  $expected=@($files)
  if(!$android){$expected+='sw.js','paket.json'}
  $seen=@{}
  $zip=[IO.Compression.ZipFile]::OpenRead((Resolve-Path -LiteralPath $file))
  try{
    foreach($item in $zip.Entries){
      $name=$item.FullName
      if($aab){
        if($name -cmatch '^(META-INF/(MANIFEST\.MF|UPLOAD\.(SF|RSA))|BundleConfig\.pb|base/(dex/classes\.dex|manifest/AndroidManifest\.xml|assets\.pb|resources\.pb|res/drawable-nodpi(-v4)?/icon\.png))$'){continue}
        if(!$name.StartsWith('base/assets/')){throw "Unexpected bundle entry $name"}
        $name=$name.Substring(12)
      }elseif($android){
        if($name -cin 'assets/','assets/assets/' -and $item.Length -eq 0){continue}
        if($name -match '^(AndroidManifest.xml|classes.dex|resources.arsc|res/drawable-nodpi(-v4)?/icon.png|META-INF/[^/]+\.(SF|MF|RSA))$'){continue}
        if(!$name.StartsWith('assets/')){throw "Unexpected Android entry $name"}
        $name=$name.Substring(7)
      }
      if($name -notmatch '^(assets/[\w-]+\.(png|webp|svg|txt|ttf)|[\w-]+\.(js|css|html|webmanifest|json))$' -or
         $expected -cnotcontains $name -or $seen[$name]){throw "Unexpected entry $name"}
      $source=Join-Path $root $name
      $stream=$item.Open()
      try{$hash=(Get-FileHash -Algorithm SHA256 -InputStream $stream).Hash}finally{$stream.Dispose()}
      if ((Get-FileHash -LiteralPath $source -Algorithm SHA256).Hash -ne $hash){throw "Different file $name"}
      if($name -cne 'sound-bank.js' -and $name -match '\.(js|css|html|json|webmanifest|svg)$' -and
         (Select-String -LiteralPath $source -Quiet -Pattern 'classic|klasik|iskele-v1|cheeseria|flipline|papa.s|band\.js|\.(mp4|mp3|swf|ogg|wav)\b|<video|<audio|data:(audio|video)/|https?://(?!www\.w3\.org/2000/svg")')){throw "Review content $name"}
      $seen[$name]=$true
    }
    if($seen.Count -ne $expected.Count){throw "Incomplete $file"}
    Write-Output "$file verified $($seen.Count) game files"
  }finally{$zip.Dispose()}
}
