const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const p=await browser.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  p.setDefaultTimeout(4200);
  const btn=k=>p.locator('[data-do="'+k+'"]').first();
  const tap=k=>btn(k).tap();
  const photo=async name=>{if(process.env.KITCHEN_SHOTS)await p.screenshot({path:process.env.KITCHEN_SHOTS+'/'+name+'.png'})};
  await p.goto(pathToFileURL(process.cwd()+'/index.html').href);
  await tap('play');
  await photo('isim');
  assert.equal(await p.locator('#nickname').inputValue(),'');
  for(const name of ['','   ','\u200b']){
    await p.fill('#nickname',name);
    assert.ok(await btn('start').isDisabled());
    await p.evaluate(()=>Tour.action('start'));
    assert.equal(await p.evaluate(()=>g.tour.page),'setup');
  }
  await p.fill('#nickname','  Çağla  ');await tap('forward');await tap('start');
  assert.equal(await p.evaluate(()=>g.tour.name),'Çağla');
  await tap('skip');await tap('skip');await tap('take');
  assert.equal(await btn('finish').count(),0);
  await p.waitForTimeout(500);await photo('siparis');
  await p.waitForFunction(()=>g.started&&g.tour.page==='floor',null,{timeout:14500});
  await p.evaluate(()=>{
    Tour.tick=()=>{};
    Tour.action('guide');Tour.action('station',1);
    for(const k of ['white','marble','marble','tomato','turkey'])Tour.action('ingredient',k);
  });
  await p.waitForTimeout(370);
  const cd=await p.context().newCDPSession(p);
  const send=(type,point)=>cd.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:point?[point]:[]});
  const pt=async(s,x=.5,y=.5)=>{
    const r=await p.locator(s).first().boundingBox();
    return {x:r.x+x*r.width,y:r.y+y*r.height};
  };
  const frame=()=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const path=selector=>p.locator(selector+' path').first().evaluate(el=>{
    const b=el.getBoundingClientRect();
    return {d:el.getAttribute('d'),xy:[b.x,b.y,b.width,b.height]};
  });
  for(const points of [[[.52,.52]],[[.3,.31],[.37,.37]],[[.1,.18],[.83,.21],[.2,.64],[.63,.8]]]){
    await send('Start',await pt('.bin[data-val="mustard"]'));
    for(const at of points)await send('Move',await pt('.sliceL',...at));
    await frame();
    const before=await path('.pourPreview');
    await send('End');await frame();
    const after=await path('.sliceL .pile i:last-child .drizzle');
    assert.equal(after.d,before.d);
    assert.ok(after.xy.every((v,i)=>Math.abs(v-before.xy[i])<.5),JSON.stringify({before,after}));
    if(points.length===4)await photo('sos');
    await p.evaluate(()=>Tour.action('undo'));
  }
  await p.evaluate(()=>{
    Tour.action('close');Tour.action('place');
    g.clock+=18;Tour.action('flip',1);g.clock+=18;Tour.action('takeOff',1);
  });
  assert.equal(await p.evaluate(()=>K.picked(g).id),1);
  assert.equal(await p.locator('.cutFlight').count(),1);
  const flight=p.locator('.cutFlight .split');
  const travel=await flight.evaluate(el=>el.getAnimations()[0].effect.getKeyframes().map(f=>f.transform));
  assert.ok(travel.some(k=>k.includes('235%')));
  await p.waitForSelector('.cutFlight',{state:'detached'});
  assert.equal(await p.locator('.knife .split').count(),0);
  await photo('kesim');
  await p.evaluate(()=>{Tour.action('station',3);Tour.action('fry','0-plain');g.clock+=30;update()});
  await p.waitForTimeout(350);
  assert.equal(await p.locator('.basket b').evaluate(el=>getComputedStyle(el).boxShadow),'none');
  assert.equal(await p.locator('.doneFood .split').count(),1);
  await photo('fritoz');
  await p.evaluate(()=>Tour.action('basket',1));
  assert.equal(await p.locator('.fillMeter').count(),0);
  const spread=async value=>{
    await send('Start',await pt('[data-do="scoop"][data-val="'+value+'"]'));
    for(let i=0;i<9;i++){
      await send('Move',await pt('.potatoes',i%2?.92:.08,.12+i*.09));
      await frame();
    }
    await send('End');await frame();
  };
  await spread('ketchup');
  assert.equal(await p.evaluate(()=>K.remaining(current().fry)),0);
  await photo('tabak');
  const portion=()=>p.evaluate(()=>JSON.stringify(current().fry));
  const one=await portion();
  await spread('grated');
  assert.equal(await portion(),one);
  await p.reload();await tap('resume');
  assert.equal(await portion(),one);
  assert.deepEqual(errors,[]);
  console.log('Name, automatic order, stable sauce, board transfer, fryer and limited portions passed');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
