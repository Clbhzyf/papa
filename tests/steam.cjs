'use strict';
// Exercise the shipped binary. A unique Chromium profile keeps the player's save intact.
const {_electron}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const executablePath=process.env.ISKELE_EXE||path.resolve(__dirname,'../steam/windows/TostIskelesi.exe');
const saveDir=fs.mkdtempSync(path.join(os.tmpdir(),'iskele-test-'));
const shots=process.argv.includes('--screenshots')?path.resolve(__dirname,'../steam/store/screenshots'):null;
if(shots)fs.mkdirSync(shots,{recursive:true});
const problems=[];
let app,p,cd,win;
const wait=ms=>p.waitForTimeout(ms);
async function open(){
  app=await _electron.launch({executablePath,args:['--disable-backgrounding-occluded-windows','--disable-renderer-backgrounding','--disable-background-timer-throttling','--disable-features=CalculateNativeWinOcclusion','--mute-audio','--iskele-check','--user-data-dir='+saveDir],timeout:14000});
  p=await app.firstWindow({timeout:9000});
  p.setDefaultTimeout(5200);
  p.on('pageerror',e=>problems.push(e.message));
  p.on('console',msg=>{if(msg.type()==='error')problems.push(msg.text().slice(0,360))});
  p.on('request',r=>{if(/^https?:/.test(r.url()))problems.push(r.url())});
  assert.equal(await app.evaluate(({app})=>app.getPath('userData')),saveDir);
  win=await app.browserWindow(p);
  // A fully hidden window is throttled to about one frame per second on Windows.
  await win.evaluate(w=>{
    w.setSkipTaskbar(true);w.setOpacity(0);w.setIgnoreMouseEvents(true);
    w.showInactive();w.setContentSize(1920,1080);
  });
  cd=await p.context().newCDPSession(p);
  await p.waitForSelector('#scene');
  await p.evaluate(()=>document.fonts.ready.then(()=>true));
  assert.equal(p.url(),'iskele://game/index.html');
  assert.equal(await p.title(),'Tost İskelesi');
  assert.equal(await p.evaluate(()=>typeof require),'undefined');
  assert.deepEqual(await p.evaluate(()=>[innerWidth,innerHeight]),[1920,1080]);
}
async function capture(name,folder=shots){
  if(!folder)return;
  const data=await cd.send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width:1920,height:1080,scale:1}});
  const png=Buffer.from(data.data,'base64');
  assert.equal(png.readUInt32BE(16),1920);assert.equal(png.readUInt32BE(20),1080);
  fs.writeFileSync(path.join(folder,name+'.png'),png);
  console.log('Captured',name);
}
const action=(k,v)=>'[data-do="'+k+'"]'+(v!=null?'[data-val="'+v+'"]':'');
async function click(k,v){await p.mouse.click(...await point(action(k,v)));await wait(115)}
const item=k=>action('ingredient',k);
const press=key=>p.keyboard.press(key);
async function point(s,x=.5,y=.5){
  const b=await p.locator(s+':visible').first().boundingBox();
  assert.ok(b,s);return [b.x+x*b.width,b.y+y*b.height]
}
async function windowButtons(panel){
  // The title's play row used to intercept both PC buttons. Check actual mouse targets.
  const toggle=panel+' [data-window="screen"]',exit=panel+' [data-window="exit"]';
  for(const full of [true,false]){
    await p.mouse.click(...await point(toggle));
    await p.waitForFunction(flag=>document.body.classList.contains('wideScreen')===flag,full);
    assert.equal(await win.evaluate(w=>w.isFullScreen()),full);
    await wait(280);
    assert.ok(await p.evaluate(([x,y])=>document.elementFromPoint(x,y)?.closest('[data-window]')?.dataset.window==='exit',await point(exit)),exit);
  }
}
async function drag(src,...steps){
  await p.mouse.move(...await point(src));await p.mouse.down();
  for(const to of steps)await p.mouse.move(...await point(...(Array.isArray(to)?to:[to])),{steps:8});
  await p.mouse.up();await wait(145);
}
async function station(key){
  await press(String(key));await wait(340);
  assert.equal(await p.evaluate(()=>g.station),key-1);
}
async function heatNow(fries){
  await p.evaluate(fries=>{
    const t=g.grill[0],b=fries?g.baskets[0]:t.pan;
    g.clock=b.start+(fries?K.fryHeat(g,b):heat(g,t)).target;
    update();
  },fries);
}
const progress=()=>p.evaluate(()=>[g.bank,g.xp,g.tour.name,g.grill.length,served(g).length,g.modal,sound]);
async function run(){
  await open();
  await p.waitForSelector('.cover');
  await wait(500);
  await capture('title',saveDir);
  await windowButtons('.cover');
  await press('F11');await p.waitForFunction(()=>document.body.classList.contains('wideScreen'));
  assert.equal(await win.evaluate(w=>w.isFullScreen()),true);
  await press('Alt+Enter');await p.waitForFunction(()=>!document.body.classList.contains('wideScreen'));
  assert.equal(await win.evaluate(w=>w.isFullScreen()),false);
  await wait(270);
  await press('m');assert.equal(await p.evaluate(()=>sound),false);
  await press('m');assert.equal(await p.evaluate(()=>sound),true);
  await press('Enter');await click('forward',0);
  assert.equal(await p.locator('.setup [data-do="pace"]').count(),0);
  await p.fill('#nickname','Deniz');await click('start');
  await click('skip');await click('skip');await wait(1550);
  await click('guide');
  await click('take');
  if(shots){await wait(5850);await capture('01-siparis')}
  if(await p.evaluate(()=>g.tour.page==='order'))await click('finish');
  await wait(350);
  await p.waitForFunction(()=>g.started&&g.clock>0,null,{polling:200});
  await press('Escape');
  assert.equal(await p.evaluate(()=>g.modal),'pause');
  await wait(180);await capture('pause',saveDir);
  await windowButtons('.pause');
  await press('Escape');assert.equal(await p.evaluate(()=>g.modal),'');
  // Control only elapsed kitchen time for reproducible doneness. Leave rendering and input live.
  await p.evaluate(()=>{Tour.tick=()=>{}});
  await station(1);await station(2);
  await drag('.chit','.rail');
  await click('choose');assert.ok(await p.evaluate(()=>!!g.parkedTicket));
  await drag('.peg','.ticketDock');
  assert.ok(await p.evaluate(()=>!g.parkedTicket));
  await wait(460);await capture('02-ekmek');
  await click('ingredient','white');
  await click('ingredient','marble');
  assert.deepEqual(await p.evaluate(()=>current().made),['white']);
  await drag(item('marble'),'.sliceL');await wait(400);await capture('03-peynir');
  await drag(item('marble'),'.sliceR');
  for(const k of ['turkey','tomato','mustard'])await drag(item(k),'.sliceL');
  await wait(450);await capture('04-hazirlik');
  await drag('.sliceR','.sliceL');await wait(350);
  await drag('.movable','[data-slot="0"]');
  assert.equal(await p.evaluate(()=>g.grill[0].pan.slot),0);
  if(shots){
    for(const bread of ['panini','swirl','rye']){
      await station(2);await click('ingredient',bread);
      await drag(item('cheddar'),'.sliceL');await drag(item('cheddar'),'.sliceR');
      await drag(item('lettuce'),'.sliceL');await drag('.sliceR','.sliceL');await wait(250);
      await drag('.movable','[data-slot="'+await p.evaluate(()=>g.grill.length)+'"]');
    }
    assert.equal(await p.evaluate(()=>g.grill.length),4);
  }
  await heatNow(false);
  await click('flip');await wait(360);
  await click('flip');await wait(360);
  await click('flip');await wait(360);
  assert.equal(await p.evaluate(()=>g.grill[0].pan.stage),2);
  if(shots){
    for(const id of await p.evaluate(()=>g.grill.slice(1).map(t=>t.id)))await click('flip',id);
  }
  await heatNow(false);await wait(640);await capture('05-izgara');
  await drag('.roast','.knife');await wait(500);
  await station(4);
  await click('fry','0-plain');await click('fry','1-curly');
  await heatNow(true);await wait(380);await capture('06-patates');
  await click('basket',1);assert.ok(await p.evaluate(()=>g.baskets[0].raised));
  await wait(300);await click('basket',1);assert.equal(await p.evaluate(()=>g.baskets[0].raised),false);
  await wait(300);await click('basket',1);await wait(350);
  await drag(action('basket',1),'.china');
  await drag(action('scoop','grated'),['.potatoes',.1,.2],['.potatoes',.94,.2],['.potatoes',.08,.8],['.potatoes',.97,.8]);
  await wait(500);await capture('07-servis');
  await drag('.chit','.holder');
  const result=await p.evaluate(()=>current().result);
  console.log('First sale',result);
  assert.ok(result&&result.grill===100&&result.fry===100&&result.prep===100);
  if(shots){await wait(2700);await capture('08-puan')}
  await click('next');await press('Escape');
  const expected=await progress();
  assert.ok(expected[0]>0&&expected[4]===1&&expected[5]==='pause');
  const quitButton=await point('.pause [data-window="exit"]');
  await Promise.all([app.waitForEvent('close',{timeout:5500}),p.mouse.click(...quitButton)]);
  app=null;await open();
  assert.deepEqual(await progress(),expected);
  await press('Escape');assert.equal(await p.evaluate(()=>g.modal),'');
  assert.deepEqual(problems,[]);
  console.log('PASS Windows x64 / keyboard / mouse / tickets / grill / baskets / sale / persistent profile',expected);
}
run().catch(async e=>{
  console.error(e,problems);
  if(p&&!p.isClosed()){
    console.log(await p.evaluate(()=>[document.body.innerText.slice(0,320),g.tour.page,g.modal,g.station,g.clock,g.started,document.hidden]).catch(()=>[]));
    await capture('failed',saveDir).catch(()=>{});
  }
  console.error(saveDir);process.exitCode=1;
}).finally(async()=>{if(app)await app.close()});
