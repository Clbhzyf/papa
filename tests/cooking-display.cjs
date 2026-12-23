const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');

(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(pathToFileURL(process.cwd()+'/index.html').href);
  await page.evaluate(()=>{
    Tour.tick=()=>{};
    for(const key of ['play','start','skip','skip','take','finish'])Tour.action(key);
    for(const k of ['white','marble','marble','turkey','tomato','mustard'])Tour.action('ingredient',k);
    Tour.action('close');Tour.action('place');Tour.action('fry','0-plain');
  });
  for(const fry of [false,true]){
   for(const zone of [0,1,2,3]){
    const visible=await page.evaluate(({zone,fry})=>{
     g.station=fry?3:2;
     const o=g.grill[0],h=fry?K.fryHeat(g,g.baskets[0]):heat(g,o);
     const elapsed=[h.target*.4,h.target,h.target+h.margin+1,h.burning+1][zone];
     o.pan.start=g.baskets[0].start=g.clock-elapsed;
     render();update();
     return document.querySelector('#game').innerText;
    },{zone,fry});
    assert.doesNotMatch(visible,/\d+(?:[.,]\d+)?\s*(?:sn|saniye|s)\b|\d+:\d{2}/i);
    assert.equal(await page.locator('.tab em,.basket em').count(),0);
    if(fry){
      assert.doesNotMatch(visible,/Süzülüyor|Pişiyor|Pişiriliyor/);
      assert.equal(await page.locator('.tank:has(.basket)').getAttribute('data-zone'),String(zone));
      const fill=await page.locator('.basket b>span').evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).m22);
      const expected=await page.evaluate(()=>{const h=K.fryHeat(g,g.baskets[0]);return Math.min(1,.85*h.time/h.target)});
      assert.ok(Math.abs(fill-expected)<.025,'basket level diverged from Kitchen');
    }else{
      assert.doesNotMatch(visible,/Pişiyor|Pişiriyor|Pişiriliyor|[Çç]evir|Geç!/i);
      assert.equal(await page.locator('.slot small').count(),0);
      if(zone===3)assert.match(visible,/Tost yandı!/);
      const slot=page.locator('.slot:has(.roast)');
      assert.equal(await slot.getAttribute('data-zone'),String(zone));
      assert.equal(await slot.locator('.dial i').first().getAttribute('data-degree'),'raw');
      assert.equal(await slot.locator('.dial i').last().getAttribute('data-degree'),['raw','medium','dark','burnt'][zone]);
      assert.equal(await page.locator('.slot:not(:has(.roast)) .dial[data-ring]').count(),0);
    }
    if(!zone)await page.screenshot({animations:'disabled',path:'docs/'+(fry?'fritoz':'izgara')+'-v7.jpg',quality:94});
   }
  }
  await page.evaluate(()=>{
    const o=g.grill[0];
    g.station=2;g.clock=o.pan.start+heat(g,o).target;render();update();
  });
  const dial=page.locator('.slot:has(.roast) .dial');
  const read=()=>dial.evaluate(d=>[...Array.from(d.querySelectorAll('i'),e=>e.dataset.degree),d.dataset.ring,d.style.getPropertyValue('--p')]);
  const capture=async name=>{
    await page.evaluate(()=>{for(const a of document.getAnimations()){a.pause();a.currentTime=700}});
    await page.screenshot({path:'docs/izgara-'+name+'-v7.8.jpg',quality:96});
  };
  assert.deepEqual(await read(),['raw','medium','light','67.50deg']);
  await capture('alt');
  await page.locator('.roast').tap();
  assert.deepEqual(await read(),['medium','raw','light','67.50deg']);
  await page.evaluate(()=>{g.clock+=12;update()});
  const partial=await read();
  assert.deepEqual(partial.slice(0,3),['medium','light','light']);
  await capture('iki-yuz');
  await page.locator('.roast').tap();
  assert.deepEqual(await read(),['light','medium','light',partial[3]]);
  await page.locator('.roast').tap();
  assert.deepEqual(await read(),partial);
  await page.evaluate(()=>{g.clock+=6;update()});
  assert.deepEqual(await read(),['medium','medium','medium','180.00deg']);
  assert.equal(await dial.evaluate(d=>d.classList.contains('even')),true);
  await capture('dengeli');
  await page.evaluate(()=>Tour.action('takeOff',1));
  assert.equal(await page.locator('.dial[data-ring]').count(),0);
  assert.deepEqual(errors,[]);
  console.log('Iskele','both stations, tickets, navigation and all four cooking states passed.');
  await page.close();
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
