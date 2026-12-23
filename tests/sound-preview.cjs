// Short mixed demonstration rendered through the same audio graph as gameplay.
const {chromium}=require('playwright'),fs=require('node:fs');
const {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
   const page=await browser.newPage();
   await page.goto(pathToFileURL(process.cwd()+'/index.html').href);
   const pcm=await page.evaluate(async()=>{
     const rate=32000;
     ctx=new OfflineAudioContext(1,rate*20,rate);
     ctx.resume=()=>Promise.resolve();
     PierAudio.unlock();
     await PierAudio.loaded;
     delete ctx.resume;
     g.tour.page='floor';K.act(g,'accept');g.started=false;
     const o=current();g.station=0;
     const act=(key,v)=>PierAudio.action(key,v,o);
     const events=[
      [.38,()=>act('take')],[1,()=>PierAudio.rustle(3300,.16,.12)],
      [2,()=>{g.station=1;act('station')}],[2.32,()=>act('add','white')],[2.8,()=>act('add','marble')],
      [3.26,()=>act('add','tomato')],[3.87,()=>act('add','mustard')],[4.5,()=>act('close')],
      [5,()=>{g.station=2;o.closed=true;K.act(g,'grill');act('place')}],
      [7.4,()=>act('flip')],[9.42,()=>{K.act(g,'grill',{id:1});K.act(g,'takeOff',{id:1});act('takeOff')}],
      [10,()=>{g.station=3;K.act(g,'fry','plain');act('fry')}],
      [12.52,()=>{K.act(g,'raise');act('raise')}],[13.23,()=>{K.act(g,'lower');act('lower')}],
      [14.2,()=>{K.act(g,'lift');act('basket')}],
      ...Array.from({length:9},(_,i)=>[14.98+i*.118,()=>PierAudio.sprinkle()]),
      [16.2,()=>{g.modal='result';o.result={total:95,tip:18};act('serve')}]
     ];
     const steps=events.map(([time,fn])=>ctx.suspend(time).then(()=>{fn();PierAudio.sync();return ctx.resume()}));
     const mix=await ctx.startRendering();await Promise.all(steps);
     const raw=mix.getChannelData(0);
     return Array.from(raw,v=>Math.round(Math.max(-1,Math.min(1,v))*32767));
   });
   const data=Buffer.from(new Int16Array(pcm).buffer),header=Buffer.alloc(44);
   header.write('RIFF');header.writeUInt32LE(36+data.length,4);header.write('WAVEfmt ',8);header.writeUInt32LE(16,16);
   header.writeUInt16LE(1,20);header.writeUInt16LE(1,22);header.writeUInt32LE(32000,24);header.writeUInt32LE(64000,28);
   header.writeUInt16LE(2,32);header.writeUInt16LE(16,34);header.write('data',36);header.writeUInt32LE(data.length,40);
   fs.writeFileSync('docs/ses-onizleme-v7.1.wav',Buffer.concat([header,data]));
   console.log('seconds',pcm.length/32000,'peak',pcm.reduce((m,x)=>Math.max(m,Math.abs(x)),0)/32767);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
