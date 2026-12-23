const {chromium}=require('playwright');
const {pathToFileURL}=require('url');
const assert=require('node:assert/strict');
const fs=require('node:fs');
(async()=>{
  assert.equal(JSON.parse(fs.readFileSync('app.webmanifest','utf8')).orientation,'landscape');
  assert.match(fs.readFileSync('android/AndroidManifest.xml','utf8'),/android:screenOrientation="sensorLandscape"/);
  const b=await chromium.launch({channel:'chrome',headless:true});
  try{
    const tall={width:390,height:844},wide={width:844,height:390};
    const p=await b.newPage({viewport:tall,hasTouch:true,isMobile:true});
    const errors=[];p.on('pageerror',e=>errors.push(e.message));
    const rotate=async size=>{
      await p.setViewportSize(size);
      const blocked=size.width<=size.height;
      await p.waitForFunction(flag=>document.querySelector('#game').inert===flag,blocked,{timeout:2500});
      assert.equal(await p.locator('#rotate').isVisible(),blocked);
      assert.equal(await p.locator('#game').isVisible(),!blocked);
    };
    await p.goto(pathToFileURL(process.cwd()+'/index.html').href);
    await p.evaluate(()=>document.fonts.ready);
    await rotate(tall);
    await p.touchscreen.tap(182,154);assert.equal(await p.evaluate(()=>g.started),false);
    await rotate({width:660,height:660});await rotate(wide);
      const tap=k=>p.locator('[data-do="'+k+'"]').first().tap({timeout:2800});
      await tap('play');await tap('start');
      await p.waitForSelector('.dockBoard');await rotate(tall);await rotate(wide);
      assert.equal(await p.evaluate(()=>g.tour.page),'welcome');
      await tap('skip');await tap('skip');
      await p.evaluate(()=>Tour.action('take'));
      await rotate(tall);const order=await p.locator('.ask').textContent();
      await p.waitForTimeout(1100);await rotate(wide);
      assert.equal(await p.locator('.ask').textContent(),order);
      await p.evaluate(()=>{
        Tour.action('finish');
        for(const k of ['white','kasar','kasar','salami','tomato','mustard'])Tour.action('ingredient',k);
        Tour.action('close');Tour.action('place');Tour.action('fry','0-plain')
      });
    await p.waitForTimeout(500);
    await p.screenshot({path:'docs/yatay-v6.jpg',quality:95});
    await rotate(tall);
    const snapshot=()=>p.evaluate(()=>[g.clock,heat(g,g.grill[0]).time,K.fryHeat(g,g.baskets[0]).time,K.patience(g,current()),g.grill[0].pan.stage]);
    const previous=await snapshot();
    await p.screenshot({path:'docs/cevir-v6.png'});
    await p.waitForTimeout(1550);
    assert.deepEqual(await snapshot(),previous);
    await rotate(wide);await p.waitForTimeout(410);
    const elapsed=(await snapshot())[0]-previous[0];
    assert.ok(elapsed>.15&&elapsed<1,'unexpected elapsed time '+elapsed);
    // Execute the Android back button handler in the same global scope as the WebView.
    const activity=fs.readFileSync('android/MainActivity.java','utf8');
    const callback=activity.match(/game\.evaluateJavascript\("([^"]*suspend[^"]*)", null\)/);
    assert.ok(callback,'Android pause callback');
    await p.evaluate(callback[1]);
    assert.equal(await p.evaluate(()=>g.modal),'pause');
    const frozen=await snapshot();
    for(const [width,height] of [[568,320],[730,360],[844,390]]){
      await rotate({width,height});
      const fits=await p.locator('.dialog.pause').evaluate(el=>
        el.scrollHeight<=el.clientHeight+1&&el.scrollWidth<=el.clientWidth+1);
      assert.ok(fits,'pause controls clipped at '+width+'x'+height);
    }
    assert.deepEqual(await snapshot(),frozen);
    await rotate(tall);await rotate(wide);
    assert.equal(await p.evaluate(()=>g.modal),'pause');
    assert.deepEqual(errors,[]);
    console.log('Tour','orientation, frozen timers and resume passed');
    await p.close();
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
