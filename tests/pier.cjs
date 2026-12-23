const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
(async()=>{
const browser=await chromium.launch({channel:'chrome',headless:true});
try{
 const p=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true});
 const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message.slice(0,140))});p.setDefaultTimeout(2100);
 const shot=async n=>{if(process.env.QUAY)await p.screenshot({path:process.env.QUAY+'/'+n+'.png',animations:'disabled'})};
 const tap=q=>p.locator(q).first().tap(),tab=k=>tap('[data-key=book][data-value='+k+']');
 await p.goto(pathToFileURL(process.cwd()+'/index.html').href);
 await p.evaluate(()=>{
  const go=Tour.action;
  go('play');document.querySelector('#nickname').value='Hale';
  for(const k of ['start','skip','skip','guide'])go(k);
  for(const o of g.orders){
    if(!waiting(g).length)K.advance(g,25);
    go('take');go('finish');go('station',1);
    for(const k of [o.layers[0],o.layers[1],o.layers.at(-1),...o.layers.slice(2,-1)])go('ingredient',k);
    go('close');go('place');g.clock+=heat(g,o).target;go('flip',o.id);
    g.clock+=heat(g,o).target;go('takeOff',o.id);go('station',3);
    go('fry','1-'+o.fries);g.clock+=K.fryHeat(g,g.baskets[1]).target;go('basket',2);
    go('scoop',o.sauce,{},[[10,20],[90,20],[10,70],[90,70]]);go('serve');
    if(o.id===1)go('next');
  }
 });

 await tap('[data-do=next]');await shot('week-close');
 const canvas=p.locator('.arcadeStage canvas');
 const touch=async(x,y)=>{
   const b=await canvas.boundingBox();await p.touchscreen.tap(b.x+b.width*x/960,b.y+b.height*y/440);
 };
 // Control time, but use real pointer, touch and keyboard events.
 const date=Date.UTC(2026,4,5);
 await p.clock.install({time:new Date(date)});
 await p.clock.pauseAt(new Date(date+5000));
 async function step(ms){
   while(ms>0){const t=Math.min(200,ms);await p.clock.fastForward(t);ms-=t}
 }
 async function snapshot(){
   await p.keyboard.press('Escape');
   const state=await p.evaluate(()=>g.playState);
   await p.keyboard.press('Escape');
   return state;
 }
 const nextDay=async()=>{
   await tap('[data-key=day]');await tap('[data-do=skip]');
   await p.evaluate(()=>{
    const go=Tour.action;
    for(const o of g.orders){
      if(!waiting(g).length)K.advance(g,25);
      go('take');go('finish');go('station',1);
      for(const k of [o.layers[0],o.layers[1],o.layers.at(-1),...o.layers.slice(2,-1)])go('ingredient',k);
      go('close');go('place');g.clock+=heat(g,o).target;go('flip',o.id);
      g.clock+=heat(g,o).target;go('takeOff',o.id);go('station',3);
      go('fry','1-'+o.fries);g.clock+=K.fryHeat(g,g.baskets[1]).target;go('basket',2);
      go('scoop',o.sauce,{},[[10,20],[90,20],[10,70],[90,70]]);go('serve');go('next');
    }
   });
 };
 for(let day=1;day<=8;day++){
   const id=(day-1)%7;
   if(day>1)await nextDay();
   await tab('games');
   const info=await p.evaluate(()=>K.games[K.dailyGame(g.day)]);
   assert.equal(await p.locator('.todayText h2').innerText(),info.title);
   assert.equal(await p.locator('.weekStrip [aria-current]').innerText(),['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar'][id]);
   assert.equal(await p.locator('[data-key=playGame]').count(),1);
   assert.equal(await p.locator('[data-pier^=pick]').count(),0);
   const [stars,bank]=await p.evaluate(()=>[g.stars,g.bank]);
   await p.evaluate(id=>{Tour.action('playGame',(id+1)%7)},id);
   assert.deepEqual(await p.evaluate(()=>[g.stars,g.round]),[stars,null]);
   if(day===8)break;
   await shot('week'+id);
   await p.evaluate(id=>{
     window.realRandom=Math.random;
     if(id===0||id===1||id===2)Math.random=()=>id===2?.9999:0;
   },id);
   await tap('[data-key=playGame]');
   assert.deepEqual(await p.evaluate(()=>[g.stars,g.round]),[stars-3,id]);
   if(id===0){
     await touch(240,280);await step(1840);await shot('rally');
     await tap('[data-pier=pause]');
     const left=await p.locator('.leftTime').innerText();await step(1200);
     assert.equal(await p.locator('.leftTime').innerText(),left);await p.keyboard.press('Escape');
   }else if(id===1){
     await shot('fishing');
     for(let i=0;i<57;i++){await p.keyboard.press('Space');await step(445)}
   }else if(id===2){
     const card=i=>touch(195+i%4*190,123+Math.floor(i/4)*125);
     await card(0);await step(340);await tap('[data-pier=pause]');
     const state=await p.evaluate(()=>JSON.stringify(g.playState));
     await p.reload();
     assert.equal(await p.evaluate(()=>JSON.stringify(g.playState)),state);
     assert.deepEqual(await p.evaluate(()=>g.playState.open),[0]);await tap('[data-pier=continue]');
     await card(1);await step(800);
     for(let i=0;i<6;i++){await card(i);await card(i+6);await step(80);if(i===2)await shot('pairs')}
   }else if(id===3){
     for(let i=0;i<8;i++){
       const s=await snapshot();
       await step(Math.ceil(Math.abs(s.x-480)*1000/(282+s.score*23)));
       await touch(470,300);await step(640);
     }
     await shot('tower');
   }else if(id===4){
     for(let i=0;i<22;i++){
       await step(780);
       const s=await snapshot();
       for(const [i,h] of s.holes.entries())if(h&&!h.bad&&h.hit==null)await touch(200+i%3*280,155+Math.floor(i/3)*167);
       if(i===7)await shot('crabs');
     }
   }else if(id===5){
     for(let i=0;i<7;i++){
       const s=await snapshot();
       const x=s.base+148*Math.sin(s.swing+.66*(1.26+s.score*.065));
       await touch(x,200);await step(390);if(i===3)await shot('basketball');await step(770);
     }
   }else{
     await step(1950);await shot('notes');
     for(let i=0;i<19;i++){
       const s=await snapshot(),n=s.notes[0];
       await step(Math.max(1,Math.round((n.when-s.time)*1000)));
       if(i%2)await touch(180+n.lane*200,355);
       else await p.keyboard.press('dfjk'[n.lane]);
     }
   }
   await step(33000);
   assert.equal(await p.locator('.gamesPage .fairOverlay').count(),1);
   const result=await p.evaluate(id=>[g.stars,g.bank,g.records[id],g.round],id);
   console.log(day,info.title,result);
   assert.equal(result[0],stars-3);assert.equal(result[3],null);assert.ok(result[2]>0);
   if(id!==1){assert.ok(result[2]>=info.goal);assert.equal(result[1],bank+30)}
   await tap('.fairOverlay [data-key=playGame]');
   assert.equal(await p.evaluate(()=>g.round),id);
   await tap('[data-pier=pause]');await tap('[data-pier=leave]');
   assert.equal(await p.evaluate(()=>g.stars),stars-6);
   if(day===1)assert.ok(await p.locator('[data-key=playGame]').isDisabled());
   await p.evaluate(()=>{if(window.realRandom)Math.random=window.realRandom});
 }
 await tap('[data-key=day]');await tap('[data-do=skip]');
 await tap('[data-do=pause]');await tap('[data-do=custom]');
 await tap('[data-do=prev][data-val="2"]');
 assert.equal(await p.locator('.option b').last().innerText(),'Nota');
 await tap('[data-do=start]');await p.reload();assert.equal(await p.evaluate(()=>g.tour.look[2]),12);
 console.log('Weekly rotation, all seven games, retries, stars and saved chef passed');
assert.deepEqual(errors,[]);
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})