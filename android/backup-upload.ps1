#requires -Version 7.4
param([Parameter(Mandatory)][string]$Destination)
$ErrorActionPreference='Stop'
if($env:OS -ne 'Windows_NT'){throw 'Run with the Windows account that created this key'}
$vault=Join-Path $env:LOCALAPPDATA 'TostIskelesi\com.tostiskelesi.oyun'
$target=$ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($Destination)
if(!$target.EndsWith('.p12') -or (Test-Path -LiteralPath $target)){throw 'Choose a new .p12 file'}
if($target.StartsWith((Split-Path $PSScriptRoot)+'\',[StringComparison]::OrdinalIgnoreCase)){throw 'Keep the private backup outside the project'}
try{
  $current=Get-Content -LiteralPath "$vault\upload.dpapi" | ConvertTo-SecureString
  $flags=[Security.Cryptography.X509Certificates.X509KeyStorageFlags]'EphemeralKeySet,Exportable'
  $key=[Security.Cryptography.X509Certificates.X509Certificate2]::new("$vault\upload.p12",$current,$flags)
  $pub=[Security.Cryptography.X509Certificates.X509Certificate2]::CreateFromPem([IO.File]::ReadAllText("$PSScriptRoot\upload-cert.pem"))
  if(!$key.HasPrivateKey -or $pub.Thumbprint -ne $key.Thumbprint){throw 'Unexpected upload key'}
  $pass=Read-Host 'New portable backup password (at least 16 characters)' -AsSecureString
  $again=Read-Host 'Confirm backup password' -AsSecureString
  if($pass.Length -lt 16 -or [Net.NetworkCredential]::new('',$pass).Password -cne [Net.NetworkCredential]::new('',$again).Password){throw 'Passwords too short or not identical'}
  $data=$key.Export([Security.Cryptography.X509Certificates.X509ContentType]::Pkcs12,$pass)
  $test=[Security.Cryptography.X509Certificates.X509Certificate2]::new($data,$pass,$flags)
  if(!$test.HasPrivateKey -or $test.Thumbprint -ne $pub.Thumbprint){throw 'Backup check failed'}
  $stream=[IO.File]::Open($target,[IO.FileMode]::CreateNew)
  $stream.Write($data,0,$data.Length)
  Write-Output 'Verified encrypted upload key backup'
}finally{
  foreach($resource in @($stream,$test,$key,$pub,$current,$pass,$again)){if($null -ne $resource){$resource.Dispose()}}
}
