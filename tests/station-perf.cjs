// Compare the same gestures with a high-DPI viewport and throttled main thread.
// Usage: node tests/station-perf.cjs [directory] [CPU multiplier] [modern]
const {chromium}=require('playwright'), {pathToFileURL}=require('node:url'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
   const page=await browser.newPage({viewport:{width:730,height:360},deviceScaleFactor:3,isMobile:true,hasTouch:true});
   page.on('pageerror',e=>console.error(e.message));
   const cd=await page.context().newCDPSession(page);
   const rate=Number(process.argv[3]||4);
   if(process.argv[4]!=='modern')await page.addInitScript(()=>{
     const supports=CSS.supports.bind(CSS);
     CSS.supports=(p,...v)=>v[0]==='1cqw'?false:supports(p,...v);
   });
   if(process.argv[4]!=='modern'){
     // Apply the game's legacy stylesheet as well as its JS rendering path.
     const sheet=require('node:fs').readFileSync(path.resolve(process.argv[2]||'.','tour.css'),'utf8');
     await page.route('**/tour.css',route=>route.fulfill({contentType:'text/css',body:sheet.replaceAll('@supports not (width:1cqw)','@media all')}));
   }
   await page.goto(pathToFileURL(path.resolve(process.argv[2]||'.','index.html')).href);
   await page.evaluate(()=>document.fonts.ready);
   await cd.send('Emulation.setCPUThrottlingRate',{rate});
   await cd.send('Performance.enable');
   await page.waitForTimeout(1300);
   const metrics=async()=>Object.fromEntries((await cd.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));
   let prev=await metrics();
   const run=async(stage)=>{
     const data=await page.evaluate(async stage=>{
       const wait=ms=>new Promise(r=>setTimeout(r,ms)),frame=()=>new Promise(r=>requestAnimationFrame(r));
       let cpu=[],events=[],frames=[],prev=await frame();
       const sample=async()=>{const t=await frame();frames.push(t-prev);prev=t};
       const go=(...list)=>{for(const action of list){
         const t=performance.now();Tour.action(...(Array.isArray(action)?action:[action]));cpu.push(performance.now()-t);
       }};
       const measure=async(action,duration=420)=>{
         await sample();
         const start=prev;
         action();await sample();await sample();events.push(Math.max(...frames.slice(-2)));
         while(prev-start<duration)await sample();
       };
       if(stage==='start'){
         go('play','start','skip','skip');await wait(550);go('take');await wait(410);go('finish');await wait(680);
       }else if(stage==='prep'){
         await measure(()=>go(['station',1]),900);
         await measure(()=>go(['ingredient','white']),2100);
       }else if(stage==='layers'){
         for(const v of ['marble','marble','turkey','tomato','mustard'])await measure(()=>go(['ingredient',v]));
         await measure(()=>go('close'));await measure(()=>go('place'));
       }else if(stage==='grill'){
         const id=g.grill[0].id;
         for(let j=0;j<3;j++)await measure(()=>go(['flip',id]),550);
         await measure(()=>go(['takeOff',id]),650);
       }else if(stage==='fry'){
         await measure(()=>go(['station',3]),600);
         await measure(()=>go(['fry','0-plain']),400);
         await measure(()=>go(['fry','1-curly']),1500);
         await measure(()=>go(['raise',1]),420);
         await measure(()=>go(['lower',1]),420);
         await measure(()=>go(['basket',1]),650);
       }else if(stage==='ticket'){
         const e=activeView.querySelector('.workshop .chit'),box=e.getBoundingClientRect();
         e.setPointerCapture=()=>{};
         const touch=(type,x,y)=>e.dispatchEvent(new PointerEvent('pointer'+type,{isPrimary:true,pointerId:15,pointerType:'touch',button:0,bubbles:true,cancelable:true,clientX:x,clientY:y}));
         touch('down',box.x+box.width/2,box.y+box.height/2);
         const start=prev;
         while(prev-start<4300){
           const t=prev-start,a=performance.now();
           touch('move',innerWidth*(.47-.32*Math.cos(t*.0035)),innerHeight*(.48+.285*Math.sin(t*.005)));
           cpu.push(performance.now()-a);
           await sample();
         }
         touch('cancel',0,0);
         if(document.querySelector('.moving,.carried,.grabbed'))throw Error('Drag did not reset');
       }else if(stage==='first'||stage==='repeat'||stage==='all'){
         const stations=stage==='first'?[1,2,3]:stage==='repeat'?[1,2,3,1,2,3,1,2,3]:[0,1,0,2,0,3,0,1];
         for(const i of stations)await measure(()=>go(['station',i]),500);
       }
       const median=a=>Math.round([...a].sort((a,b)=>a-b)[Math.floor(a.length/2)]||0);
       return {cpu:stage==='ticket'?[]:cpu.map(Math.round),cpuMs:Math.round(cpu.reduce((a,b)=>a+b,0)),cpuMedian:median(cpu),next2:events.map(Math.round),n:frames.length,fps:+(1000*frames.length/frames.reduce((a,b)=>a+b,0)).toFixed(1),over33:frames.filter(d=>d>33.5).length,max:Math.round(Math.max(...frames))};
     },stage);
     const snap=await metrics();
     const diff=(k,m=1)=>Math.round((snap[k]-prev[k])*m);
     if(stage!=='start')console.log(stage,JSON.stringify({...data,layout:diff('LayoutCount'),layoutMs:diff('LayoutDuration',1000),styleMs:diff('RecalcStyleDuration',1000),taskMs:diff('TaskDuration',1000)}));
     prev=snap;
   };
   for(const stage of ['start','prep','layers','grill','fry','ticket','first','repeat','all'])await run(stage);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
