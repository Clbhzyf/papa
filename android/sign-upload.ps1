param(
  [Parameter(Mandatory)][string]$Jdk,
  [Parameter(Mandatory)][string]$InputBundle,
  [Parameter(Mandatory)][string]$SignedBundle,
  [switch]$Initialize
)
$ErrorActionPreference='Stop'
if($env:OS -ne 'Windows_NT'){throw 'Windows DPAPI required'}
$vault=Join-Path $env:LOCALAPPDATA 'TostIskelesi\com.tostiskelesi.oyun'
$store=Join-Path $vault 'upload.p12'
$protected=Join-Path $vault 'upload.dpapi'
$certificate=Join-Path $PSScriptRoot 'upload-cert.pem'
if($env:TI_UPLOAD_SECRET){throw 'Unexpected password environment variable'}
try{
  if($Initialize){
    if((Test-Path $store) -or (Test-Path $protected) -or (Test-Path $certificate)){throw 'Existing upload identity. Do not initialize twice.'}
    New-Item -Path $vault -ItemType Directory -Force | Out-Null
    $secret=[Security.Cryptography.RandomNumberGenerator]::GetBytes(36)
    $env:TI_UPLOAD_SECRET=[Convert]::ToBase64String($secret)
    [Array]::Clear($secret,0,$secret.Length)
    ConvertTo-SecureString $env:TI_UPLOAD_SECRET -AsPlainText -Force | ConvertFrom-SecureString | Set-Content -LiteralPath $protected -Encoding ASCII
    & "$Jdk\bin\keytool.exe" -genkeypair -storetype PKCS12 -keystore $store -alias upload -keyalg RSA -keysize 4096 -sigalg SHA256withRSA -validity 12000 -storepass:env TI_UPLOAD_SECRET -dname "CN=Tost Iskelesi Upload"
    if($LASTEXITCODE){throw 'Upload key generation failed'}
    & "$Jdk\bin\keytool.exe" -exportcert -alias upload -keystore $store -storepass:env TI_UPLOAD_SECRET -rfc -file $certificate
    if($LASTEXITCODE){throw 'Public certificate export failed'}
  }
  $secure=Get-Content -LiteralPath $protected | ConvertTo-SecureString
  $env:TI_UPLOAD_SECRET=[Net.NetworkCredential]::new('', $secure).Password
  $public=[System.Security.Cryptography.X509Certificates.X509Certificate2]::CreateFromPem([System.IO.File]::ReadAllText($certificate))
  $actual=[System.Security.Cryptography.X509Certificates.X509Certificate2]::new($store,$secure,[System.Security.Cryptography.X509Certificates.X509KeyStorageFlags]::EphemeralKeySet)
  if($public.Thumbprint -ne $actual.Thumbprint){throw 'Unexpected upload certificate'}
  & "$Jdk\bin\jarsigner.exe" -keystore $store -storepass:env TI_UPLOAD_SECRET -digestalg SHA-256 -sigalg SHA256withRSA -signedjar $SignedBundle $InputBundle upload
  if($LASTEXITCODE){throw 'Bundle signing failed'}
  & "$Jdk\bin\jarsigner.exe" -verify -strict -keystore $store -storepass:env TI_UPLOAD_SECRET $SignedBundle upload
  if($LASTEXITCODE){throw 'Bundle signature verification failed'}
}finally{
  if($actual){$actual.Dispose()}
  if($public){$public.Dispose()}
  if($secure){$secure.Dispose()}
  $env:TI_UPLOAD_SECRET=$null
}
