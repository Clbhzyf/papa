const {chromium}=require('playwright'), assert=require('node:assert/strict');
const {pathToFileURL}=require('url'),server=require('../server.cjs');
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 for(const [w,h] of [[915,412],[844,390],[640,360],[568,320],[1024,768]]){
  if(process.argv[2]&&w!=process.argv[2])continue;
  const p=await browser.newPage({viewport:{width:w,height:h},isMobile:true,hasTouch:true});
  const errors=[];p.on('pageerror',e=>{console.log(e.message);errors.push(e.stack)});
  const cd=await p.context().newCDPSession(p);
  const tap=(k,v)=>p.locator('[data-do="'+k+'"]'+(v!=null?'[data-val="'+v+'"]':'')).first().tap({timeout:2700});
  const unchanged=async fn=>{
   const read=()=>p.evaluate(()=>JSON.stringify([current(),g.station,g.modal,g.bank]));
   const before=await read();await fn();assert.equal(await read(),before,'Tap / incorrect drop advanced the order')
  };
  const item=k=>'[data-do="ingredient"][data-val="'+k+'"]';
  const point=async(s,x=.5,y=.5)=>{
    const q=await p.locator(s).first().boundingBox({timeout:1700});
    return {x:q.x+q.width*x,y:q.y+q.height*y}
  };
  async function swipe(a,...rest){
   const touch=(type,q)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:q?[q]:[]});
   let start=await point(a);
   await touch('touchStart',start);
   for(const args of rest){
     const end=await point(...args);
     for(let i=1;i<=6;i++)await touch('touchMove',{x:start.x+(end.x-start.x)*i/6,y:start.y+(end.y-start.y)*i/6});
     start=end
   }
   await touch('touchEnd');
   await p.waitForTimeout(75)
  }
  const heatNow=async f=>p.evaluate(f=>{const b=f?g.baskets[0]:g.grill[0].pan;g.clock=b.start+(f?K.fryHeat(g,b):heat(g,g.grill[0])).target;update()},f);
  await p.goto(w===915?'http://127.0.0.1:'+server.address().port+'/':pathToFileURL(process.cwd()+'/index.html').href);
  await tap('play');await tap('forward',0);
  await p.fill('#nickname','Şef 1');await tap('start');
  assert.equal(await p.locator('video,audio').count(),0);
  assert.ok((await p.locator('.dockBoard').textContent()).includes('Şef 1'));
  await tap('skip');await tap('skip');
  await p.waitForTimeout(1550);
  await tap('take');await tap('finish');await tap('station',1);
  await tap('ingredient','white');
  await unchanged(()=>tap('ingredient','marble'));
  await unchanged(()=>swipe(item('marble'),['.sliceR']));
  await swipe(item('marble'),['.sliceL']);
  await unchanged(()=>tap('ingredient','marble'));
  await unchanged(()=>swipe(item('marble'),['.sliceL']));
  await swipe(item('marble'),['.sliceR']);
  for(const k of ['turkey','tomato','mustard'])await unchanged(()=>tap('ingredient',k));
  await unchanged(()=>swipe(item('tomato'),['.sliceR']));
  await swipe(item('turkey'),['.sliceL']);await swipe(item('tomato'),['.sliceL']);await swipe(item('mustard'),['.sliceL']);
  await unchanged(()=>tap('close'));
  await swipe('.sliceR',['.sliceL']);
  await p.waitForTimeout(300);await unchanged(()=>tap('place'));await swipe('.movable',['[data-slot="3"]']);
  assert.equal((await p.evaluate(()=>g.grill[0].pan.slot)),3);
  if(w===915){
    await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
    await tap('pause');await p.context().setOffline(true);await p.reload();await tap('resume');
    assert.equal(await p.evaluate(()=>g.grill[0].pan.slot),3)
  }
  await heatNow(false);await tap('flip');await tap('flip');await tap('flip');
  assert.equal(await p.evaluate(()=>g.grill[0].pan.stage),2);
  await heatNow(false);await swipe('.roast',['.knife']);
  await tap('station',3);await tap('fry','0-plain');await heatNow(true);await tap('basket');
  assert.ok(await p.evaluate(()=>g.baskets[0].raised));
  await p.evaluate(()=>{g.clock+=10;update()});
  await tap('basket');
  assert.equal(await p.evaluate(()=>g.baskets[0].raised),false);
  await tap('basket');await swipe('.basket',['.china']);
  await unchanged(()=>tap('scoop','grated'));
  await unchanged(()=>tap('draw'));
  await swipe('[data-do="scoop"][data-val="grated"]',['.potatoes',.1,.2],['.potatoes',.94,.2],['.potatoes',.08,.8],['.potatoes',.97,.8]);
  if(!await p.locator('.holder').count()){console.log(await p.evaluate(()=>[g.grill[0].pan,current().fry,$('#notice').textContent]));await p.screenshot({path:process.env.TEMP+'/tosttfail.png'})}
  await unchanged(()=>p.locator('.holder').tap());
  await unchanged(async()=>p.touchscreen.tap(...Object.values(await point('.chit'))));
  await unchanged(()=>swipe('.chit',['.china']));
  // Wait for the return flight before sampling a new fixed touch coordinate.
  await p.locator('.chit').evaluate(el=>Promise.all(el.getAnimations().map(a=>a.finished.then(()=>true))));
  await swipe('.chit',['.holder']);
  const r=await p.evaluate(()=>current().result);
  console.log(w,h,r?.total,r?.grill,r?.fry);
  assert.ok(r&&r.grill===100&&r.fry===100&&r.prep===100);
  await tap('next');
  assert.equal(await p.evaluate(()=>waiting(g).length),1);
  assert.deepEqual(errors,[]);
  await p.close();
 }
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});
