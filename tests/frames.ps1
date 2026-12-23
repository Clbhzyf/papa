# Build a separate measurement app without modifying the player's game.
param([string]$Adb,[string]$Jdk,[string]$Tools,[string]$Platform)
$ErrorActionPreference='Stop'
$tmp=Join-Path $env:TEMP 'iskele-build'
if(!$Adb){$Adb="$tmp\platform-tools_r37.0.3-win.zip-dir\platform-tools\adb.exe"}
if(!$Jdk){$Jdk="$tmp\jdk\jdk-17.0.21.1+2"}
if(!$Tools){$Tools="$tmp\build-tools_r36_windows.zip-dir\android-16"}
if(!$Platform){$Platform="$tmp\platform-36_r02.zip-dir\android-36\android.jar"}
$serial=(& $Adb -d get-serialno)
if($LASTEXITCODE -or !$serial){throw 'Connect one authorized USB phone.'}
$existing=& $Adb -s $serial shell pm list packages com.tostiskelesi.karetest
if($LASTEXITCODE -or $existing){throw 'The measurement package must be unused.'}
$installed=$false
Push-Location -LiteralPath (Split-Path $PSScriptRoot)
try{
$stage=Join-Path $tmp ('score-'+[guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path "$stage\android","$stage\assets"|Out-Null
Copy-Item -LiteralPath .\paket.json -Destination $stage
foreach($f in (Get-Content -LiteralPath .\paket.json -Raw|ConvertFrom-Json)){Copy-Item -LiteralPath ".\$f" -Destination "$stage\$f"}
Copy-Item -LiteralPath .\android\AndroidManifest.xml,.\android\MainActivity.java,.\android\build.ps1 -Destination "$stage\android"
foreach($f in 'MainActivity.java','AndroidManifest.xml'){
 $dest="$stage\android\$f"
 $source=[IO.File]::ReadAllText($dest).Replace('com.tostiskelesi.oyun','com.tostiskelesi.karetest').Replace('android:label="Tost İskelesi"','android:label="İskele Ölçüm"')
 if($f -eq 'MainActivity.java'){
 $java=@'
        game.setKeepScreenOn(true);
        final android.os.HandlerThread th = new android.os.HandlerThread("Samples");
        th.start();
        final android.os.Handler h = new android.os.Handler(th.getLooper());
        final java.util.ArrayList<Long> frames = new java.util.ArrayList<>();
        final long[] worst=new long[5];
        getWindow().addOnFrameMetricsAvailableListener((w,m,dropped)->{
            frames.add(m.getMetric(android.view.FrameMetrics.VSYNC_TIMESTAMP));
            worst[0]=Math.max(worst[0],m.getMetric(android.view.FrameMetrics.TOTAL_DURATION));
            worst[1]=Math.max(worst[1],m.getMetric(android.view.FrameMetrics.DRAW_DURATION));
            worst[2]=Math.max(worst[2],m.getMetric(android.view.FrameMetrics.SYNC_DURATION));
            worst[3]=Math.max(worst[3],m.getMetric(android.view.FrameMetrics.COMMAND_ISSUE_DURATION));
            worst[4]=Math.max(worst[4],m.getMetric(android.view.FrameMetrics.SWAP_BUFFERS_DURATION));
        },h);
        game.setWebChromeClient(new android.webkit.WebChromeClient(){
            @Override public boolean onConsoleMessage(android.webkit.ConsoleMessage m){
                String msg=m.message();
                if(!msg.startsWith("PIER "))return true;
                android.util.Log.i("PierBench",msg);
                if(msg.startsWith("PIER START"))h.post(()->{frames.clear();java.util.Arrays.fill(worst,0);});
                if(msg.startsWith("PIER JS"))h.post(()->{
                    if(frames.size()>1)frames.remove(0);
                    int count=frames.size();
                    if(count<2)return;
                    long delta=(frames.get(count-1)-frames.get(0))/1000000;
                    java.util.ArrayList<Long> gaps=new java.util.ArrayList<>();
                    int longFrames=0;
                    for(int j=1;j<count;j++){
                        long gap=Math.round((frames.get(j)-frames.get(j-1))/1e6);
                        if(gap>51)longFrames++;
                        gaps.add(gap);
                    }
                    java.util.Collections.sort(gaps);
                    android.util.Log.i("PierBench","ANDROID "+msg.split(" ")[2]+" fps "+Math.round((count-1)*10000.0/delta)/10.0+" p50 "+gaps.get(gaps.size()/2)+" p95 "+gaps.get((gaps.size()*95)/100)+" max "+gaps.get(gaps.size()-1)+" slow "+longFrames+" worstMs total/draw/sync/issue/swap "+worst[0]/1000000+"/"+worst[1]/1000000+"/"+worst[2]/1000000+"/"+worst[3]/1000000+"/"+worst[4]/1000000);
                });
                return true;
            }
        });

'@
 $source=$source.Replace('        game.loadUrl(', $java+[Environment]::NewLine+'        game.loadUrl(')
 }
 [IO.File]::WriteAllText($dest,$source)
}
$script=Get-Content -Raw -Encoding UTF8 -LiteralPath "$PSScriptRoot\frames.js"
[IO.File]::AppendAllText("$stage\app.js",[Environment]::NewLine+$script)

Write-Output $stage
& "$stage\android\build.ps1" -Jdk $jdk -Tools $tools -Platform $platform -Output "$stage\test.apk" | Select-String 'Verified using v2'
if(!$?){throw 'build failed'}
& $Adb -s $serial install "$stage\test.apk"
if($LASTEXITCODE -ne 0){throw 'Install failed'}
$installed=$true
& $Adb -s $serial shell am start -W -n com.tostiskelesi.karetest/.MainActivity
$pidGame=(& $Adb -s $serial shell pidof com.tostiskelesi.karetest).Trim()
$end=[DateTime]::Now.AddSeconds(130);$index=0
do{Start-Sleep -Seconds 3
 $res=@(& $Adb -s $serial logcat -d "--pid=$pidGame" -v raw -s PierBench:I | Where-Object {$_ -match '^(PIER|ANDROID)'})
 $res | Select-Object -Skip $index
 $index=$res.Length
 if($res -match 'PIER DONE|PIER ERROR'){break}
}while([DateTime]::Now -lt $end)

if(!($res -match 'PIER DONE') -or ($res -match 'PIER ERROR')){throw 'Incomplete frame sample'}
}finally{
  if($installed){& $Adb -s $serial uninstall com.tostiskelesi.karetest}
  Pop-Location
}
