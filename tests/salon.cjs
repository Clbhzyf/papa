const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const server=require('../server.cjs');
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const b=await chromium.launch({channel:'chrome',headless:true});
 try{
  const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:844,height:390}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('requestfailed',r=>errors.push(r.url()));
  p.setDefaultTimeout(5000);
  await p.goto('http://127.0.0.1:'+server.address().port+'/');
  await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
  await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await p.context().setOffline(true);
  await p.reload();
  await p.evaluate(async()=>{
    const bg=new Image();
    bg.src='assets/salon.svg';
    await bg.decode();
    await document.fonts.ready;
    Tour.tick=()=>{};
    for(const a of ['play','start','skip','skip'])Tour.action(a);
    for(const a of document.getAnimations()){a.currentTime=1700;a.pause()}
  });
  const sizes=[[568,320],[640,360],[915,412],[1024,768],[844,390]];
  const checkButton=async s=>{
    for(const [width,height] of sizes){
      await p.setViewportSize({width,height});
      assert.ok(await p.locator(s).evaluate(b=>{
        const r=b.getBoundingClientRect();
        return r.left>=0&&r.top>=0&&r.bottom<=innerHeight&&r.right<=innerWidth&&document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')===b;
      }),s+' at '+width);
    }
  };
  assert.match(await p.locator('.room').evaluate(el=>getComputedStyle(el).backgroundImage),/salon\.svg/);
  await checkButton('[data-do="take"]');
  await p.locator('[data-do="take"]').tap();
  assert.match(await p.locator('.counter').evaluate(el=>getComputedStyle(el,'::before').backgroundImage),/salon\.svg/);
  await p.waitForTimeout(380);
  await checkButton('[data-do="finish"]');
  await p.locator('[data-do="finish"]').tap();
  await p.evaluate(()=>{
    Tour.action('station',0);
    g.perks.push(6);
    K.act(g,'pause');K.act(g,'terrace');K.act(g,'resume');Tour.render();
  });
  assert.match(await p.locator('.room.out').evaluate(el=>getComputedStyle(el).backgroundImage),/iskele\.webp/);
  assert.deepEqual(errors,[]);
  console.log('Offline room, ordering, controls at 5 sizes and terrace passed.');
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
