const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.stack));
  page.on('requestfailed',r=>errors.push(r.url()));
  page.setDefaultTimeout(3500);
  const go=(...args)=>page.evaluate(args=>Tour.action(...args),args);
  const shot=name=>page.screenshot({path:'docs/'+name+'-v7.5.jpg',quality:96,animations:'disabled'});
  await page.goto(pathToFileURL(process.cwd()+'/index.html').href);
  await page.evaluate(()=>{
    Tour.tick=()=>{};
    for(const k of ['play','start','skip','skip','take','finish','guide'])Tour.action(k);
    Tour.action('station',1);
  });
  for(const day of [1,2,3,4,20]){
    if(day!==1){
      await page.evaluate(d=>{
        g.day=d-1;g.modal='end';Tour.action('day');
      },day);
      assert.equal(await page.locator('.newStock').count(),1);
      if(day===2){
        await shot('acilis');
        await page.reload();
        await page.evaluate(()=>{Tour.tick=()=>{}});
        assert.equal(await page.locator('.newStock .oliveLoaf').count(),1);
      }
      await go('skip');await go('take');await go('finish');await go('station',1);
    }else{
      await go('ingredient','oliveLoaf');
      assert.equal(await page.evaluate(()=>current().made.length),0);
    }
    const available=await page.evaluate(()=>K.shelves.map((_,i)=>K.available(g.day,i)));
    for(let i=0;i<3;i++){
      const bins=page.locator('.phase'+i+' .bins');
      assert.equal(await bins.locator('.vacant').count(),[12,12,14][i]-available[i].length);
      assert.deepEqual(await bins.locator('button').evaluateAll(els=>els.map(b=>b.dataset.val)),available[i]);
      assert.equal(await bins.locator('button .pic').count(),available[i].length);
      assert.equal(await bins.locator('[href*="undefined"]').count(),0);
      for(const [width,height] of [[568,320],[640,360],[915,412],[1024,768],[844,390]]){
        await page.setViewportSize({width,height});
        const blocked=await bins.locator('button').evaluateAll(els=>els.filter(b=>{
          const r=b.getBoundingClientRect();
          return r.height<32||r.width<32||document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')!==b
        }).map(b=>b.dataset.val));
        assert.deepEqual(blocked,[],width+' '+day+' '+i+' '+blocked);
      }
      if(day===1||day===20)await shot(['ekmek','peynir','malzeme'][i]+'-'+day);
      const key=await page.evaluate(i=>current().layers[i],i);
      if(i===0)await bins.locator('[data-val="'+key+'"]').tap();
      else if(i===1){await go('ingredient',key);await go('ingredient',key)}
    }
    if(day>1){
      const fresh=await page.evaluate(()=>K.newItem(g.day));
      const layers=await page.evaluate(()=>current().layers.slice(2,-1));
      for(const k of layers)await go('ingredient',k);
      await go('close');
      assert.ok(await page.evaluate(k=>current().made.includes(k),fresh));
    }
  }
  assert.deepEqual(errors,[]);
  console.log('Fixed positions, all icons, 5 viewports, 19 unlocks, save/reload and recipes passed.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
