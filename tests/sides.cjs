const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const p=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.stack));
  p.on('requestfailed',r=>errors.push(r.url()));
  p.setDefaultTimeout(2500);
  const cd=await p.context().newCDPSession(p);
  const shot=name=>p.screenshot({path:'docs/'+name+'-v7.6.jpg',quality:96,animations:'disabled'});
  const touch=(type,q)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:q?[q]:[]});
  async function spread(k){
   const button=p.locator('[data-do="scoop"][data-val="'+k+'"]');
   const b=await button.boundingBox(),a=await p.locator('.potatoes').boundingBox();
   await button.tap();
   assert.equal(await p.evaluate(()=>current().fry.sauce),'');
   let start={x:b.x+b.width/2,y:b.y+b.height/2};
   await touch('touchStart',start);
   for(const [x,y] of [[.1,.2],[.92,.2],[.08,.8],[.93,.8]]){
    const end={x:a.x+a.width*x,y:a.y+a.height*y};
    for(let i=1;i<=6;i++)await touch('touchMove',{x:start.x+(end.x-start.x)*i/6,y:start.y+(end.y-start.y)*i/6});
    start=end;
   }
   await touch('touchEnd');
   await p.waitForTimeout(95);
   assert.equal(await p.evaluate(()=>current().fry.sauce),k);
   assert.equal(await p.evaluate(()=>K.score(g,current()).fry),100);
   assert.ok(await p.locator('.potatoes .coating path,.potatoes .coating ellipse').count());
  }
  await p.goto(pathToFileURL(process.cwd()+'/index.html').href);
  await p.evaluate(()=>{
    Tour.tick=()=>{};
    for(const k of ['play','start','skip','skip'])Tour.action(k);
  });
  const sizes=[[568,320],[640,360],[915,412],[1024,768],[844,390]];
  for(const [idx,day] of [1,2,4,7,10,14,18].entries()){
    if(day>1){
      await p.evaluate(d=>{g.day=d-1;g.modal='end';Tour.action('day')},day);
      if(day===2){
        await shot('yeni-sos');
        await p.reload();
        await p.evaluate(()=>{Tour.tick=()=>{}});
      }
      assert.equal(await p.locator('.newStock span').count(),2);
      for(const [width,height] of sizes){
        await p.setViewportSize({width,height});
        assert.ok(await p.locator('.dockBoard').evaluate(el=>{
          const r=el.getBoundingClientRect();
          return r.y>=0&&r.bottom<=innerHeight&&[...el.querySelectorAll('.newStock span')].every(s=>s.scrollWidth<=s.clientWidth+1)
        }),'morning '+day+' at '+width);
      }
      await p.evaluate(()=>Tour.action('skip'));
    }
    const key=await p.evaluate(()=>{
      const go=Tour.action;
      go('take');go('finish');go('station',1);
      const o=current();
      for(const k of [o.layers[0],o.layers[1],o.layers.at(-1),...o.layers.slice(2,-1)])go('ingredient',k);
      go('close');go('place');g.clock+=heat(g,o).target;go('flip',o.id);
      g.clock+=heat(g,o).target;go('takeOff',o.id);go('station',3);
      go('fry','0-'+o.fries);g.clock+=K.fryHeat(g,g.baskets[0]).target;go('basket',1);
      return o.sauce;
    });
    const shelf=p.locator('.garnish');
    assert.equal(await shelf.locator('.vacant').count(),6-idx);
    assert.equal(await shelf.locator('button .pic').count(),6+idx);
    assert.ok(await p.locator('.sideRow .'+key).count());
    if(day===1){
      await p.evaluate(()=>Tour.action('scoop','cheddarDip',{},[[20,20],[50,50]]));
      assert.equal(await p.evaluate(()=>current().fry.sauce),'');
    }
    for(const [width,height] of sizes){
      await p.setViewportSize({width,height});
      const blocked=await shelf.locator('button').evaluateAll(els=>els.filter(b=>{
        const r=b.getBoundingClientRect(),s=b.querySelector('small').getBoundingClientRect();
        return r.height<35||r.width<35||s.width>r.width+2||document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')!==b;
      }).map(b=>b.dataset.val));
      assert.deepEqual(blocked,[],width+' '+day+' '+blocked);
    }
    if(day===1||day===18)await shot('soslar-'+day);
    await spread(key);
    if(day===4)await shot('jalapeno');
    assert.equal(await p.locator('[fill="undefined"],[stroke="undefined"],[href*="undefined"]').count(),0);
    console.log(day,key,'OK');
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
