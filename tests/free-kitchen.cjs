const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.stack));
  page.setDefaultTimeout(3600);
  const tap=(k,v)=>page.locator('[data-do="'+k+'"]'+(v==null?'':'[data-val="'+v+'"]')).first().tap();
  const checkQuiet=async()=>assert.equal(await page.locator('#notice').textContent(),'');
  await page.goto(pathToFileURL(process.cwd()+'/index.html').href+'?classic');
  for(const k of ['play','start','skip','skip'])await tap(k);
  await tap('station',2);
  assert.equal(await page.getByText('Hazırla',{exact:true}).count(),0);
  await tap('station',1);
  assert.equal(await page.locator('.chit').count(),0);
  await tap('ingredient','white');
  await page.evaluate(()=>{
    for(const k of ['marble','marble','turkey','tomato','mustard'])Tour.action('ingredient',k);
    Tour.action('close');Tour.action('place');
  });
  await tap('station',3);
  await tap('fry','1-wedge');
  await page.waitForTimeout(370);
  assert.ok(await page.evaluate(()=>!g.started&&g.clock===0&&heat(g,g.grill[0]).time>0&&K.fryHeat(g,g.baskets[1]).time>0));
  await tap('basket',2);
  await tap('station',0);
  await tap('take');await tap('finish');
  assert.equal(await page.locator('.follow').count(),0);
  assert.doesNotMatch(await page.locator('body').innerText(),/Fişe dön/);
  await tap('station',3);
  await tap('fry','0-curly');await checkQuiet();
  assert.equal(await page.locator('.basket').count(),2);
  assert.deepEqual(await page.evaluate(()=>[g.selected,g.baskets.map(b=>b.type),current().fry.stage]),[1,['curly','wedge'],0]);
  await page.screenshot({path:'docs/serbest-sepetler-v7.3.jpg',quality:94,animations:'disabled'});
  await tap('pause');await page.reload();await tap('resume');
  assert.deepEqual(await page.evaluate(()=>g.baskets.map(b=>b.raised)),[false,true]);
  await page.evaluate(()=>{
    Tour.tick=()=>{};
    const o=g.grill[0];
    o.pan.start=g.clock-18;
    Tour.action('flip',1);
    g.clock+=18;Tour.action('takeOff',1);Tour.action('station',3);
    g.baskets[0].start=g.clock-28;update()
  });
  await page.locator('.basket[data-val="1"]').dragTo(page.locator('.china'));
  assert.deepEqual(await page.evaluate(()=>[current().fry.type,g.baskets[0],g.baskets[1].type]),['curly',null,'wedge']);
  await tap('fry','0-plain');await checkQuiet();
  assert.deepEqual(await page.evaluate(()=>[current().fry.type,g.baskets[0].type]),['curly','plain']);
  await page.evaluate(()=>Tour.action('scoop','grated',{},[[10,15],[90,15],[10,75],[90,75]]));
  await page.locator('.chit').dragTo(page.locator('.holder'));
  const r=await page.evaluate(()=>current().result);
  assert.equal(r.mismatch,'fries');
  assert.ok(r.total<80&&r.tip<20&&r.prep===100&&r.grill===100&&r.fry===75);
  assert.equal(await page.locator('.disappointed').count(),1);
  assert.match(await page.locator('.scorePop').innerText(),/patatesi/i);
  await tap('next');await tap('take');await tap('finish');
  await tap('station',3);
  await tap('basket',2);await tap('basket',2);
  await page.locator('.basket[data-val="2"]').dragTo(page.locator('.china'));
  assert.deepEqual(await page.evaluate(()=>[g.selected,current().fry.type,g.orders[0].fry.type,g.baskets[0].type]),[2,'wedge','curly','plain']);
  await checkQuiet();
  assert.deepEqual(errors,[]);
  console.log('Cook ahead, independent baskets, save, plating across tickets and mismatch review passed',r);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
