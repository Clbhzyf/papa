const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  for(const [width,height] of [[568,320],[844,390],[1024,768]]){
   const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true});
   const errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.setDefaultTimeout(4000);
   await p.goto(pathToFileURL(process.cwd()+'/index.html').href);
   const point=async(s,x=.5,y=.5)=>{
     const r=await p.locator(s).first().boundingBox();
     return [r.x+r.width*x,r.y+r.height*y];
   };
   const drag=async(s,t,x=.5)=>{
     await p.mouse.move(...await point(s));await p.mouse.down();
     await p.mouse.move(...await point(s,.75,.75),{steps:4});
     await p.mouse.move(...await point(t,x),{steps:5});
     assert.ok(await p.locator(t+'.over').count(),t);
     await p.mouse.up();
   };
   await p.evaluate(()=>{
     for(const key of ['play','start','skip','skip','take','finish'])Tour.action(key);
     window.makeToast=()=>{
       for(const k of ['white','marble','marble','turkey','tomato','mustard'])Tour.action('ingredient',k);
       Tour.action('close');
     };
     g.started=false;makeToast()
   });
   await p.waitForTimeout(320);
   await drag('.movable','.scrap');
   assert.equal(await p.evaluate(()=>current().made.length),0);
   await p.evaluate(()=>{makeToast();Tour.action('place');g.clock+=12;update()});
   const ring=()=>p.locator('.dial').first().evaluate(el=>el.style.getPropertyValue('--p'));
   const first=await ring();
   await p.locator('.roast').tap();assert.equal(await ring(),first);
   await p.evaluate(()=>{g.clock+=7;update()});
   assert.ok(parseFloat(await ring())>parseFloat(first));
   await drag('.roast','.knife',.62);
   assert.ok(await p.evaluate(()=>K.picked(g).pan.cut<50));
   await p.evaluate(()=>{
     Tour.action('station',3);Tour.action('fry','0-plain');
     g.orders[1].arrived=0;K.act(g,'accept');g.started=false;g.station=3;
     Tour.action('fry','1-curly');
   });
   await p.waitForTimeout(300);
   await drag('.basket[data-val="1"]','.discard');
   assert.deepEqual(await p.evaluate(()=>[...g.baskets.map(b=>b?.stage??0),g.selected]),[0,1,2]);
   await p.evaluate(()=>{Tour.action('choose',1);Tour.action('fry','0-plain');g.clock+=30;Tour.action('basket',1)});
   await p.waitForTimeout(500);
   await p.mouse.move(...await point('[data-do="scoop"][data-val="grated"]'));
   await p.mouse.down();
   for(const [x,y] of [[.1,.2],[.9,.2],[.1,.82],[.9,.82]])await p.mouse.move(...await point('.potatoes',x,y),{steps:6});
   assert.equal(await p.locator('.shaker.scattering').count(),1);
   if(width===844)await p.screenshot({path:'docs/kepce-v7.jpg',quality:94});
   await p.mouse.up();
   assert.ok(await p.locator('.potatoes .coating g').count()>20);
   assert.equal(await p.evaluate(()=>K.coverage(current().fry.strokes).length),6);
   await p.locator('.chit').dragTo(p.locator('.holder'));
   await p.locator('.departing').waitFor({state:'detached'});
   assert.equal(await p.locator('.departing').count(),0);
   assert.equal(await p.evaluate(()=>current().result.fry),100);
   assert.deepEqual(errors,[]);
   console.log(width,'discard, ring, cut, separate fryers, cheese coverage, handoff passed');
   await p.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
