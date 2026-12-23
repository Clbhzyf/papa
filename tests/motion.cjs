const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 try{
  const p=await b.newPage({viewport:{width:740,height:360}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(pathToFileURL(process.cwd()+'/index.html').href);
  await p.evaluate(()=>{
   for(const k of ['play','start','skip','skip','take','finish'])Tour.action(k);
   Tour.action('station',1);
   for(const k of ['white','kasar','kasar','salami'])Tour.action('ingredient',k);
  });
  const layer=async(k)=>p.locator('.sliceL [data-layer="'+k+'"] .crumbBit').count();
  const point=async(selector,x=.5,y=.5)=>{
    const r=await p.locator(selector).boundingBox();return [r.x+r.width*x,r.y+r.height*y]
  };
  const draw=async (k,points)=>{
    await p.mouse.move(...await point('.bin[data-val="'+k+'"]'));
    await p.mouse.down();
    for(const [x,y] of points)await p.mouse.move(...await point('.sliceL',x,y),{steps:6});
    await p.mouse.up();
  };
  assert.equal(await layer('salami'),4);
  await draw('tomato',[[.5,.5]]);
  assert.equal(await layer('tomato'),21);
  await draw('mustard',[[.12,.24],[.86,.22],[.13,.52],[.85,.8]]);
  const trace=()=>p.evaluate(()=>current().offsets.at(-1).trace);
  const points=await trace();
  assert.ok(points.length>10);
  assert.equal(await p.locator('.pourPreview').count(),0);
  assert.ok(await p.evaluate(()=>Kitchen.score(g,current()).alignment===100));
  await p.reload();
  await p.evaluate(()=>Tour.action('resume'));
  assert.deepEqual(await trace(),points);
  await p.evaluate(()=>{Tour.action('undo')});
  assert.equal(await p.locator('.sliceL .drizzle').count(),0);
  await p.evaluate(()=>{
    Tour.action('ingredient','mustard');Tour.action('close');Tour.action('place');
    Tour.tick=()=>{};
    const t=g.grill[0];g.clock=t.pan.start+heat(g,t).target*.4;update()
  });
  const melt=()=>p.evaluate(()=>parseFloat(getComputedStyle(document.querySelector('.roast .melt')).opacity));
  assert.ok(await melt()>0&&await melt()<1);
  await p.evaluate(()=>{const t=g.grill[0];g.clock=t.pan.start+heat(g,t).target;update()});
  assert.equal(await melt(),1);
  assert.equal(await p.locator('.tapCue').count(),1);
  await p.evaluate(()=>{Tour.action('flip',1);g.clock+=heat(g,current()).burning+1;update()});
  assert.match(await p.locator('.tools .guide').innerText(),/yandı/);
  assert.equal(await p.locator('.slot[data-zone="3"]').count(),1);
  await p.screenshot({path:'docs/yanik-v6.jpg',quality:93});
  await p.evaluate(()=>{
    Tour.action('takeOff',1);Tour.action('station',3);Tour.action('fry','1-curly');
    g.clock+=42;update();Tour.action('basket',2);
    Tour.action('scoop','mayo',{},[[49,49]]);Tour.action('serve');
  });
  await p.waitForTimeout(2300);
  assert.equal(await p.locator('.disappointed .angry').count(),1);
  await p.screenshot({path:'docs/itiraz-v6.jpg',quality:93});
  assert.deepEqual(errors,[]);
  console.log('Ingredient pieces, sauce gesture, save/reload, undo, melting, grill alert and negative tasting passed.');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
