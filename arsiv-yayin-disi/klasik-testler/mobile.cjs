const {chromium}=require('playwright'),assert=require('node:assert/strict');
const server=require('../server.cjs');
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 const context=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:844,height:390}});
 const p=await context.newPage(),errors=[];
 p.on('pageerror',err=>errors.push(err.message));
 await p.goto('http://127.0.0.1:'+server.address().port+'/?classic');
 await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
 const tap=async(k,v='')=>p.locator('button[data-key="'+k+'"][data-value="'+v+'"]').last().tap({timeout:3500});
 const drag=async(a,b)=>p.locator(a).first().dragTo(p.locator(b).first(),{timeout:3000});
 const get=()=>p.evaluate(()=>g);
 const wait=sec=>p.evaluate(sec=>{K.advance(g,sec);update()},sec);
 await tap('accept');await tap('add','wheat');await tap('undo');await tap('add','white');
 await tap('pause');await context.setOffline(true); await p.reload();
 await p.waitForSelector('.dialog.pause',{timeout:5000});
 assert.deepEqual((await get()).orders[0].made,['white']);
 await tap('resume');
 for(let i=0;i<3;i++){
  if(i)await tap('accept');
  const o=(await get()).orders[i];
  if(i)await tap('add',o.layers[0]);
  for(const k of o.layers.slice(1))await drag('[data-key=add][data-value="'+k+'"]','.base');
  await drag('.lid','.base');await drag('.plank .toast','.pan');
  for(let j=0;j<2;j++){
   await wait([5,7,9][o.level]-.5);
   assert.equal(await p.locator('.meter strong').innerText(),'Tam zamanı!');
   if(j===0)await tap('grill');else await drag('.well .toast','.plank');
  }
  const cut=await p.locator('.slice').boundingBox();
  await p.mouse.move(cut.x+.21*cut.width,cut.y+.6*cut.height);await p.mouse.down();
  await p.mouse.move(cut.x+.5*cut.width,cut.y+.6*cut.height,{steps:5});await p.mouse.up();
  await tap('nav',3);await tap('fry',o.fries);
  await wait(({plain:8,wedge:10,curly:9})[o.fries]-.5);
  await drag('.basket','.drain');
  const area=await p.locator('.paint').boundingBox(),bottle=await p.locator('[data-value="'+o.sauce+'"]').boundingBox();
  await p.mouse.move(bottle.x+bottle.width/2,bottle.y+bottle.height/2);await p.mouse.down();
  for(const x of [.15,.5,.85])for(const y of [.22,.75])await p.mouse.move(area.x+x*area.width,area.y+y*area.height,{steps:3});
  await p.mouse.up();await tap('nav',4);
  await drag('.paper','.deliver');assert.equal((await get()).orders[i].result.total,100);
  await tap('next');
 }
 assert.equal((await get()).bank,140);
 await p.screenshot({path:process.env.TEMP+'/tostend.png'});
 await tap('book','shop');await tap('buy',0);await tap('day');
 const g=await get();assert.equal(g.day,2);assert.equal(g.bank,115);
 await tap('accept');await wait(25);await tap('nav',0);await tap('accept');
 await wait(25);await tap('nav',0);await tap('accept');
 await tap('select',1);assert.equal((await get()).selected,1);
 await tap('nav',3);await tap('fry','curly');await wait(18);
 assert.equal(await p.locator('.meter strong').innerText(),'Yandı!');
 await p.screenshot({path:process.env.TEMP+'/tostburn.png'});
 await drag('.basket','.drain');await tap('refry');
 assert.deepEqual(errors,[]);console.log('Mobile touch, offline, restore, day total, upgrade, three active tickets and burnt fries passed.');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});
