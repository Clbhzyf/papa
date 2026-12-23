const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const p=await browser.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true});
  p.setDefaultTimeout(4500);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(pathToFileURL(process.cwd()+'/index.html').href);
  const shot=name=>p.screenshot({path:'docs/'+name+'-v7.jpg',quality:93,animations:'disabled'});
  await p.evaluate(()=>{
    for(const k of ['play','start','skip','skip','take','finish'])Tour.action(k);
    g.started=false;g.station=1;
    const o=current();o.layers=['white','kasar','salami','pickle','olive','kasar'];
    o.made=['white','kasar'];o.offsets=[{x:0,y:0},{x:0,y:0}];o.second='kasar';
    render();
  });
  const receipt=()=>p.locator('.chit').evaluateAll(els=>els.map(e=>e.innerHTML));
  const before=await receipt();
  for(const k of ['olive','salami','pickle']){
    const n=await p.locator(('.chit ')+'.'+k+' image').count();
    assert.ok(n>=3);
  }
  await p.evaluate(()=>{K.act(g,'add','salami');K.act(g,'add','olive');render()});
  assert.deepEqual(await receipt(),before);
  await shot('dilimler');
  await p.evaluate(()=>{
    {Tour.action('close');Tour.action('place')}
  });
  const toast=p.locator('.roast');
  for(let i=0;i<6;i++){
    await p.evaluate(()=>{g.clock+=heat(g,current()).target/3;update()});
    await toast.tap();
  }
  const pan=await p.evaluate(()=>g.grill[0].pan);
  assert.equal(pan.stage,1);assert.ok(Math.abs(pan.times[0]-pan.times[1])<1e-8);
  await toast.dragTo(p.locator('.knife'));
  assert.equal(await p.evaluate(()=>K.picked(g).pan.stage),3);
  await p.evaluate(()=>{
    g.station=3;g.clock=Math.ceil(g.clock);
      Tour.action('fry','0-plain');
      g.orders[1].arrived=0;K.act(g,'accept');g.station=3;Tour.action('fry','1-curly');g.selected=1;
      g.baskets[1].start=g.clock+14;
    g.started=false;g.clock+=K.fryHeat(g,g.baskets[0]).target;render();
  });
  assert.deepEqual(await receipt(),before);
  const basket=p.locator('.basket').first();
  const r=await basket.locator('.oil .pic').boundingBox();
  await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);
  const time=await p.evaluate(()=>g.baskets[0].time);
  assert.ok(time>0);assert.ok(await p.locator('.raised').count());
  await p.evaluate(()=>{g.clock+=7;update()});
  await shot('sepet');
  assert.deepEqual(await p.evaluate(()=>[K.fryHeat(g,g.baskets[0]).time,K.fryHeat(g,g.baskets[0]).zone]),[time,1]);
  assert.equal(await p.locator('.tank:not(.raised) .oil i').count(),22);
  await basket.tap();
  assert.equal(await p.locator('.raised').count(),0);
  assert.equal(await p.locator('.tank:first-child .oil i').count(),22);
  await p.evaluate(()=>{g.clock+=1;update()});
  await basket.tap();
  assert.deepEqual(await p.evaluate(()=>[g.baskets[0].raised,g.baskets[0].time]),[true,time+1]);
  await p.evaluate(()=>{g.clock+=12;update()});
  await basket.tap();
  assert.equal(await p.evaluate(()=>K.fryHeat(g,g.baskets[0]).time),time+1);
  await basket.dragTo(p.locator('.china'));
  assert.deepEqual(await p.evaluate(()=>[current().fry.time,current().fry.stage]),[time+1,2]);
  assert.deepEqual(errors,[]);
  console.log('Iskele','static ticket, multiples, six flips, repeated basket lifts, resumed cooking and plating passed');
  await p.close();
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
