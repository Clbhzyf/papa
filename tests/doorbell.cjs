const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');

(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(pathToFileURL(process.cwd()+'/index.html').href);
  const badges=()=>page.locator('.dock .tab em').count();
  const hints=()=>page.locator('.coach,.swipeCue,.hint,.guide').count();
  const shot=name=>page.screenshot({animations:'disabled',path:'docs/'+name+'-v7.jpg',quality:94});
  const accept=()=>page.evaluate(()=>{
    {Tour.action('take');Tour.action('finish');Tour.action('station',1)}
  });
  const arrive=()=>page.evaluate(()=>{
    window.notes=[];g.next=g.clock;tick();
    return [K.waiting(g).length,notes.slice()];
  });
  await page.evaluate(()=>{
    for(const k of ['play','start','skip','skip'])Tour.action(k);
    window.notes=[];tone=f=>notes.push(f);
  });
  assert.equal(await badges(),0);
  await accept();
  assert.ok(await hints()>0);
  assert.deepEqual(await arrive(),[1,[]]);
  assert.equal(await badges(),0);
  assert.equal(await page.locator('#notice').textContent(),'');
  await accept();
  assert.equal(await hints(),0);
    await page.evaluate(()=>Tour.action('ingredient','wheat'));
    await page.locator('[data-do=ingredient][data-val=cheddar]').tap();
    assert.equal(await page.locator('#notice').textContent(),'');
    assert.equal(await page.evaluate(()=>current().made.length),1);
    assert.equal(await hints(),0);
    await shot('ikinci-siparis');
    await page.evaluate(()=>Tour.action('choose',1));
    assert.ok(await hints()>0);
    await page.evaluate(()=>Tour.action('choose',2));
    assert.equal(await hints(),0);
  await page.evaluate(()=>{g.modal='end';book='shop';g.bank=29;render()});
  const bell=page.getByRole('button',{name:/Kapı zili/});
  assert.equal(await bell.isDisabled(),true);
  await page.evaluate(()=>{g.bank=80;render()});
  await shot('dukkan');
  await bell.tap({timeout:3000});
  assert.equal(await bell.isDisabled(),true);
  assert.deepEqual(await page.evaluate(()=>[g.bank,K.hasBell(g)]),[50,true]);
  await page.reload();
  await page.evaluate(()=>{window.notes=[];tone=f=>notes.push(f)});
  await page.locator('[data-key=day]').tap({timeout:3000});
  await page.locator('[data-do=skip]').tap({timeout:3000});
  assert.equal(await badges(),0);
  assert.equal(await page.evaluate(()=>notes.filter(f=>f===988).length),1);
  assert.equal(await hints(),0);
  await accept();
  assert.equal(await badges(),0);
  assert.equal(await hints(),0);
  assert.deepEqual(await arrive(),[1,[988,1319]]);
  assert.deepEqual(await arrive(),[2,[988,1319]]);
  assert.equal(await badges(),0);
  await page.evaluate(()=>{sound=false});
  assert.deepEqual(await arrive(),[3,[]]);
  assert.equal(await badges(),0);
  await accept();
  assert.equal(await badges(),0);
  assert.deepEqual(errors,[]);
  console.log('Iskele','tutorial, silent arrivals, purchase, save, next day, no badges and mute passed');
  await page.close();
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
