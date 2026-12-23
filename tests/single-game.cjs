const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try{
    const page=await browser.newPage({viewport:{width:800,height:450},hasTouch:true});
    page.setDefaultTimeout(4000);
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('requestfailed',r=>errors.push(r.url()));
    const home=pathToFileURL(process.cwd()+'/index.html').href;
    const tap=k=>page.locator('[data-do="'+k+'"]').first().tap();
    async function singleGame(){
      assert.equal(await page.locator('#scene').count(),1);
      assert.equal(await page.locator('[data-do=classic]').count(),0);
      assert.doesNotMatch(await page.locator('body').textContent(),/klasik/i);
    }
    await page.goto(home);
    await page.evaluate(()=>localStorage.setItem('iskele-v1','old save'));
    await page.goto(home+'?classic');
    await singleGame();
    assert.equal(await page.locator('.go button').count(),1);
    await page.screenshot({path:'docs/baslangic-v7.jpg',animations:'disabled',quality:95});
    for(const k of ['play','start','skip','skip'])await tap(k);
    await page.evaluate(()=>{Tour.action('take');Tour.action('finish');g.bank=123;save()});
    await tap('pause');
    await singleGame();
    for(const url of [home,home+'?classic']){
      await page.goto(url);
      await singleGame();
      assert.deepEqual(await page.evaluate(()=>[g.bank,g.tour.page,g.modal,current().accepted,localStorage.getItem('iskele-v1')]),[123,'floor','pause',true,'old save']);
      await tap('resume');
      await tap('pause');
    }
    assert.deepEqual(errors,[]);
    console.log('Single title, pause menu, old link, active save and isolated legacy storage passed.');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
