const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');
const samples=JSON.parse(fs.readFileSync('sound-bank.js','utf8').trim().slice('const PierSamples='.length,-1));
const manifest=require('../docs/ses-kaynaklari.json').samples;
assert.equal(Object.keys(samples).length,manifest.length);
for(const sample of manifest){
 const mp3=Buffer.from(samples[sample.name],'base64');
 assert.equal(crypto.createHash('sha256').update(mp3).digest('hex').toUpperCase(),sample.sha256);
}
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 try{
  const p=await b.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='warning'&&m.text().includes('Ses'))errors.push(m.text())});
  await p.addInitScript(()=>{
    const connect=AudioNode.prototype.connect;
    AudioNode.prototype.connect=function(dest,...rest){
      if(dest instanceof AudioDestinationNode&&this instanceof DynamicsCompressorNode){
        window.sampleMeter=this.context.createAnalyser();sampleMeter.fftSize=4096;connect.call(this,sampleMeter);
      }
      return connect.call(this,dest,...rest);
    };
  });
  await p.goto(pathToFileURL(process.cwd()+'/index.html').href);
  await p.locator('[data-do=play]').first().tap();
  await p.evaluate(()=>PierAudio.loaded);
  const measure=async(label,playing,ms=500)=>{
    await p.waitForTimeout(ms);
    const rms=await p.evaluate(()=>{
      const a=new Float32Array(sampleMeter.fftSize);sampleMeter.getFloatTimeDomainData(a);
      return Math.sqrt(a.reduce((s,t)=>s+t*t,0)/a.length);
    });
    console.log('Tour',label,rms.toFixed(5));
    assert.ok(playing?rms>.00025:rms<.00005,label);
  };
  await measure('music',true);
  await p.evaluate(()=>{
    for(const k of ['start','skip','skip','take','finish'])Tour.action(k);
    g.started=false;g.station=1;render();
  });
  const press=key=>p.locator('[data-do="'+key+'"]').first().tap({timeout:3000});
  await press('pause');await measure('pause',false);
  await press('music');await press('resume');await measure('music off',false,950);
  await p.evaluate(()=>{
     const o=current();o.made=o.layers.slice();o.offsets=o.made.map(()=>({x:0,y:0}));o.closed=true;g.station=2;
     K.act(g,'grill');K.act(g,'fry','plain');render();
  });
  await measure('grill',true);
  await p.evaluate(()=>{g.station=3;render()});await measure('oil',true);
  await p.locator('.basket').first().tap();
  await measure('raised basket',false,1100);
  await p.locator('.basket').first().tap();await measure('back in oil',true,900);
  await press('volume');await measure('mute',false);
  await press('volume');await measure('unmute',true);
  await p.setViewportSize({width:390,height:844});await measure('portrait',false);
  await p.setViewportSize({width:844,height:390});await measure('landscape',true);
  await p.reload();
  assert.equal(await p.evaluate(()=>localStorage.getItem('pier-music')),'off');
  assert.deepEqual(errors,[]);
  await p.close();
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
