const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 for(const width of [844,568,1024]){
  const height=width===844?390:width===568?320:768;
  const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true});
  page.setDefaultTimeout(3500);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.stack));
  const tap=(k,v)=>page.locator('[data-do="'+k+'"]'+(v==null?'':'[data-val="'+v+'"]')).first().tap();
  const shot=async name=>{if(width===844)await page.screenshot({path:'docs/'+name+'-v7.4.jpg',quality:95,animations:'disabled'})};
  const cd=await page.context().newCDPSession(page);
  async function drag(from,to){
    const point=async s=>{const r=await page.locator(s).first().boundingBox();return {x:r.x+r.width/2,y:r.y+r.height/2}};
    const a=await point(from),b=await point(to);
    const send=(type,p)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:p?[p]:[]});
    await send('touchStart',a);
    for(let i=1;i<=5;i++)await send('touchMove',{x:a.x+(b.x-a.x)*i/5,y:a.y+(b.y-a.y)*i/5});
    await send('touchEnd');
    await page.waitForTimeout(80);
  }
  await page.goto(pathToFileURL(process.cwd()+'/index.html').href);
  await page.evaluate(()=>{
    Tour.tick=()=>{};
    for(const k of ['play','start','skip','skip','take','finish','guide'])Tour.action(k);
  });
  for(let i=0;i<4;i++){
    await tap('station',1);
    assert.equal(await page.locator('.phase0').count(),1);
    await page.evaluate(i=>{
      const o=g.orders[i%2],a=o.layers;
      for(const k of [a[0],a[1],a.at(-1),...a.slice(2,-1)])Tour.action('ingredient',k);
      Tour.action('close');
    },i);
    await page.waitForTimeout(250);
    if(i===1)await tap('cookLevel',0);
    await drag('.movable','.slot[data-slot="'+i+'"]');
    assert.equal(await page.locator('.roast').count(),i+1);
  }
  assert.equal(await page.locator('.workshop .chit').count(),1);
  assert.equal(await page.locator('.peg').count(),0,'a pinned order has no duplicate on the rail');
  assert.deepEqual(await page.evaluate(()=>g.grill.map(t=>t.level)),[1,0,1,1]);
  await page.evaluate(()=>{g.clock=12;update()});
  await shot('dort-tost');
  await tap('flip',2);
  await page.evaluate(()=>{g.clock=18;update()});
  await tap('flip',1);
  await page.evaluate(()=>{g.clock=24;update()});
  await drag('.roast[data-val="2"]','.knife');
  await page.evaluate(()=>{g.clock=36;update()});
  await drag('.roast[data-val="1"]','.knife');
  assert.deepEqual(await page.evaluate(()=>[g.rack.map(t=>t.id),g.grill.map(t=>t.id),g.selected]),[[2,1],[3,4],1]);
  await page.evaluate(()=>{g.orders[1].arrived=g.clock;Tour.action('station',0);Tour.action('take');Tour.action('finish');Tour.action('station',3)});
  await tap('pause');await page.reload();await page.evaluate(()=>{Tour.tick=()=>{}});
  await tap('resume');
  assert.deepEqual(await page.evaluate(()=>[g.rack.map(t=>t.id),g.grill.map(t=>t.id),g.selected]),[[2,1],[3,4],2]);
  await drag('.peg[data-val="1"]','.pinStud');
  assert.equal(await page.evaluate(()=>g.selected),1);
  await tap('choose',2);
  assert.equal(await page.evaluate(()=>g.selected),1);
  await drag('.peg[data-val="2"]','.pinStud');
  assert.equal(await page.evaluate(()=>g.selected),2);
  assert.equal(await page.evaluate(()=>g.station),3);
  await drag('.toastChoice[data-val="2"]','.china');
  assert.equal(await page.evaluate(()=>g.pick),2);
  await tap('pick',1);await tap('pick',2);
  await page.evaluate(()=>{
    Tour.action('fry','0-curly');g.clock+=28;Tour.action('basket',1);
    Tour.action('scoop','ketchup',{},[[10,15],[90,15],[10,75],[90,75]]);
  });
  await page.waitForTimeout(620);
  await shot('tost-secimi');
  assert.ok(await page.evaluate(()=>document.querySelector('.chit').getBoundingClientRect().bottom<document.querySelector('.holder').getBoundingClientRect().top));
  await drag('.chit','.holder');
  assert.deepEqual(await page.evaluate(()=>[current().id,current().toastId,current().result.prep,current().result.grill,g.pick,g.rack.length]),[2,2,100,100,1,1]);
  await page.evaluate(()=>{
    Tour.action('next');Tour.action('station',3);Tour.action('fry','1-plain');g.clock+=30;Tour.action('basket',2);
    Tour.action('scoop','grated',{},[[10,15],[90,15],[10,75],[90,75]]);
  });
  await page.waitForTimeout(250);
  await drag('.chit','.holder');
  assert.deepEqual(await page.evaluate(()=>[current().id,current().toastId,current().result.prep,current().result.grill,g.pick,g.rack.length]),[1,1,100,100,null,0]);
  assert.deepEqual(errors,[]);
  console.log(width,'4 toasts with 1 ticket, reload, touch drag, swapping and reverse service passed');
  await page.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
