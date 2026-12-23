const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const size={width:844,height:390};
  const p=await browser.newPage({viewport:size,hasTouch:true,isMobile:true});
  const cd=await p.context().newCDPSession(p);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.stack));
  p.on('requestfailed',r=>errors.push(r.url()));
  p.setDefaultTimeout(4000);
  const preview=process.argv.includes('--preview');
  const frames=[],delay=[];
  const frame=async ms=>{
    if(!preview)return;
    const sharp=require('sharp');
    frames.push(await sharp(await p.screenshot()).removeAlpha().raw().toBuffer());
    delay.push(ms);
  };
  const shot=async name=>p.screenshot({path:'docs/fis-'+name+'-v7.9.jpg',quality:96});
  const touch=(type,q)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:q?[q]:[]});
  const rect=sel=>p.locator(sel).first().boundingBox();
  const point=async(sel,x=.5,y=.5)=>{
    const r=await rect(sel);
    return {x:r.x+x*r.width,y:r.y+y*r.height};
  };
  const go=(...items)=>p.evaluate(list=>list.forEach(x=>Tour.action(...(Array.isArray(x)?x:[x]))),items);
  const big='.workshop .chit',peg=n=>'.peg[data-val="'+n+'"]';
  async function drag(s,target,film=false,cancel=false){
    const a=await point(s),b=await point(...target);
    const steps=film&&preview?14:6;
    await touch('touchStart',a);
    for(let i=1;i<=steps;i++){
      const f=i/steps;
      await touch('touchMove',{x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f});
      if(film)await frame(42);
    }
    if(target[0]==='.pinStud')await p.locator('.ticketDock.over').waitFor({state:'attached',timeout:1000});
    if(target[0]==='.rail')assert.ok((await rect('.ticketMove')).height<innerHeightForRail());
    await touch(cancel?'touchCancel':'touchEnd');
    await p.waitForTimeout(240);
    assert.equal(await p.locator('.ticketMove,.grabbed').count(),0);
    if(film)await frame(720);
  }
  function innerHeightForRail(){return p.viewportSize().height*.21}
  const staysPut=async n=>{
    const snapshot=()=>p.evaluate(()=>[g.selected,g.station,g.parkedTicket,
      document.querySelector('.workshop .chit .num')?.textContent,
      ...Array.from(document.querySelectorAll('.stub'),s=>s.getBoundingClientRect().width)]);
    const before=await snapshot();
    await p.locator(peg(n)).tap();
    await p.waitForTimeout(65);
    assert.deepEqual(await snapshot(),before,'tapping must not enlarge or change the ticket');
    await p.locator(peg(n)).click();
    assert.deepEqual(await snapshot(),before,'clicking must not change the ticket');
  };
  const noOverlap=async()=>{
    const ok=await p.evaluate(()=>{
      const pegs=[...document.querySelectorAll('.peg')];
      const boxes=pegs.map(b=>b.getBoundingClientRect()).sort((a,b)=>a.x-b.x);
      const tools=document.querySelector('.tools').getBoundingClientRect();
      return boxes[0].left>=tools.right-1&&boxes.every((r,i)=>r.width>=37&&
        (!i||boxes[i-1].right<=r.left+1)&&r.right<=document.querySelector('.rail').getBoundingClientRect().right+1)&&
        pegs.every(el=>{const r=el.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('.peg')===el});
    });
    assert.ok(ok,'unobstructed rail '+p.viewportSize().width);
  };
  await p.goto(pathToFileURL(process.cwd()+'/index.html').href);
  await p.evaluate(async()=>{await document.fonts.ready;Tour.tick=()=>{}});
  await go('play','start','skip','skip','take','finish','guide');
  await staysPut(1);
  assert.equal(await p.evaluate(()=>g.station),0);
  await drag(peg(1),['.room',.88,.095]);
  assert.equal(await p.evaluate(()=>g.station),1);
  await p.waitForTimeout(380);
  assert.equal(await p.locator('.paper').count(),1);
  assert.equal(await p.locator(big+' .num').innerText(),'01');
  const rows=await p.locator(big+' .pic').count();
  await shot('pim');await frame(820);
  await drag(big,['.rail',.69,.41],true);
  assert.equal(await p.locator(big).count(),0);
  assert.equal(await p.locator('.peg .pic').count(),rows);
  await drag(peg(1),['.rail',.28,.41],true);
  assert.ok(Math.abs((await point(peg(1))).x-(await point('.rail',.28)).x)<2);
  await shot('ray');
  await staysPut(1);
  await drag(peg(1),['.pinStud'],true);
  assert.equal(await p.locator(big).count(),1);
  if(preview){
    const sharp=require('sharp');
    await sharp(Buffer.concat(frames),{raw:{width:size.width,height:size.height*frames.length,channels:3,pageHeight:size.height}})
      .webp({quality:85,loop:0,delay,effort:3}).toFile('docs/fis-v7.10.webp');
    const info=await sharp('docs/fis-v7.10.webp',{animated:true}).metadata();
    assert.equal(info.pages,frames.length);
  }
  await drag(big,['.rail',.33],false,true);
  await drag(big,['.phase0 .bins']);
  assert.equal(await p.locator(big).count(),1);
  assert.equal(await p.evaluate(()=>current().made.length),0);
  await drag(big,['.rail',.52]);
  await go(['station',2],'pause');
  await p.reload();await p.evaluate(()=>{Tour.tick=()=>{};Tour.action('resume')});
  assert.equal(await p.locator(big).count(),0);
  assert.ok(Math.abs((await point(peg(1))).x-(await point('.rail',.52)).x)<2);
  await staysPut(1);
  await drag(peg(1),['.workshop',.88,.5]);
  assert.equal(await p.locator(big).count(),0,'the area below the pin must not accept drops');
  await drag(peg(1),['.pinStud']);
  assert.equal(await p.locator(big).count(),1);
  await p.evaluate(()=>{
    g.day=2;g.modal='end';Tour.action('day');Tour.action('skip');
    for(const o of g.orders.slice(0,4)){o.arrived=0;Tour.action('take');Tour.action('finish')}
    Tour.action('station',1);Tour.action('ingredient','white');
  });
  await drag(big,['.rail',.68]);
  await drag(peg(2),['.rail',.68]);
  assert.equal(await p.locator('.peg').count(),4);
  assert.equal(await p.evaluate(()=>g.selected),4);
  for(const [width,height] of [[568,320],[640,360],[915,412],[1024,768],[844,390]]){
    await p.setViewportSize({width,height});
    await p.waitForTimeout(90);
    await noOverlap();await staysPut(2);
    await drag(peg(4),['.pinStud']);
    assert.equal(await p.locator(big+' .num').innerText(),'04');
    await drag(big,['.rail',.68]);
    assert.equal(await p.locator(big).count(),0);
    await noOverlap();
  }
  await shot('dort');
  await drag(peg(2),['.pinStud']);
  assert.equal(await p.evaluate(()=>g.selected),2);
  assert.equal(await p.locator(big+' .num').innerText(),'02');
  assert.equal(await p.locator('.peg').count(),3);
  await staysPut(4);
  await drag(peg(4),[big]);
  assert.equal(await p.evaluate(()=>g.selected),2,'dropping on the middle of a large ticket is not pinning it');
  await drag(peg(4),['.pinStud']);
  assert.deepEqual(await p.evaluate(()=>[g.selected,current().made]),[4,['white']]);
  await go(['station',3]);await drag(big,['.rail',.48]);
  await p.evaluate(()=>{
    const o=current();
    for(const k of [o.layers[1],o.layers.at(-1),...o.layers.slice(2,-1)])Tour.action('ingredient',k);
    Tour.action('close');Tour.action('place');
    const t=g.grill[0];
    g.clock+=K.heat(g,t).target;Tour.action('flip',t.id);
    g.clock+=K.heat(g,t).target;Tour.action('takeOff',t.id);
    Tour.action('station',3);Tour.action('fry','0-plain');Tour.action('basket',1);
  });
  await staysPut(4);await staysPut(1);
  await drag(peg(1),['.holder']);
  assert.equal(await p.evaluate(()=>g.modal),'');
  await drag(peg(4),['.holder']);
  assert.deepEqual(await p.evaluate(()=>[g.modal,g.last]),['result',4]);
  assert.deepEqual(errors,[]);
  console.log('Tap/click ignored, pin-only restore, slide, cancel, save/reload, four orders, 5 sizes and correct service passed.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
