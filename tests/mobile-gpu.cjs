const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');

(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
  const page=await browser.newPage({viewport:{width:730,height:360},isMobile:true,hasTouch:true});
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  page.on('requestfailed',r=>errors.push(r.url()));
  await page.addInitScript(()=>{
    // Select the same rendering code as WebView 101, without changing the user agent.
    const supports=CSS.supports.bind(CSS);
    CSS.supports=(property,...values)=>values[0]==='1cqw'?false:supports(property,...values);
  });
  await page.goto(pathToFileURL(process.cwd()+'/index.html').href);
  await page.evaluate(()=>document.fonts.ready);
  const go=(...actions)=>page.evaluate(list=>list.forEach(a=>Tour.action(...(Array.isArray(a)?a:[a]))),actions);
  const active='.stationView:not(.inactive) ';
  const tap=key=>page.locator(active+'[data-do="'+key+'"]').first().tap({timeout:3000});
  const cd=await page.context().newCDPSession(page);
  const point=async sel=>{
    const b=await page.locator(active+sel).first().boundingBox();
    return {x:b.x+b.width/2,y:b.y+b.height/2};
  };
  const touch=(type,q)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:q?[q]:[]});
  const drag=async(sel,to,cancel=false,inFlight=false)=>{
    const a=await point(sel),b=await point(to);
    await touch('touchStart',a);
    for(let i=1;i<=10;i++)await touch('touchMove',{x:a.x+(b.x-a.x)*i/10,y:a.y+(b.y-a.y)*i/10});
    if(inFlight){
      assert.equal(await page.locator('.moving.ticketMove').count(),1);
      assert.equal(await page.locator(active+'.chit.carried').count(),0);
    }else if(sel==='.chit'){
      assert.equal(await page.locator(active+'.chit.carried').count(),1);
      assert.equal(await page.locator('.moving.ticketMove').count(),0);
      // Chrome may coalesce the final touchmove until the next frame.
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
      const actual=await point('.chit');
      assert.ok(Math.hypot(actual.x-b.x,actual.y-b.y)<6,'Ticket lost the grab point at '+to+' '+JSON.stringify({actual,b}));
    }
    await touch(cancel?'touchCancel':'touchEnd');
    await page.waitForTimeout(230);
    assert.equal(await page.locator('.moving,.liveStroke,.grabbed,.carried').count(),0);
  };
  await go('play','start','skip','skip');
  assert.equal(await page.locator('.rig').count(),2);
  await go('take','finish',['station',1],['ingredient','white']);
  const preserved=await page.evaluateHandle(()=>[$('.dock'),$('.workshop .chit'),$('.bins'),$('.sliceL .pile')]);
  await drag('[data-val="marble"]','.sliceL');
  assert.ok(await page.evaluate(nodes=>nodes.every(n=>n.isConnected&&activeView.contains(n)),preserved));
  await tap('undo');
  assert.equal(await page.locator(active+'.sliceL i').count(),1);
  await drag('[data-val="marble"]','.sliceL');
  await drag('[data-val="marble"]','.sliceR');
  await go(['ingredient','turkey'],['ingredient','tomato']);
  const prep=await page.evaluateHandle(()=>$('.prep'));
  await go(['station',0],['station',2],['station',1]);
  assert.ok(await page.evaluate(node=>node===$('.prep'),prep));
  assert.equal(await page.locator(active+'.sliceL i').count(),4);
  const prepDock=await page.evaluateHandle(()=>$('.dock'));
  await go('undo',['ingredient','tomato'],['ingredient','mustard'],'close','place');
  await go(['station',1]);
  assert.ok(await page.evaluate(node=>node===$('.dock')&&!!$('.phase0')&&!$('.sliceL')&&!$('[data-do="undo"]'),prepDock));
  await go(['station',3],['fry','0-plain'],['fry','1-curly']);
  for(let i=0;i<6;i++)await go(['station',i%3+1]);
  assert.equal(await page.locator('.stationView .workshop').count(),3);
  assert.ok(await page.locator('.stationView').count()<=4);
  assert.equal(await page.locator('.stationView:not(.inactive)').count(),1);
  assert.ok(await page.evaluate(()=>document.querySelectorAll('[id]').length===new Set([...document.querySelectorAll('[id]')].map(n=>n.id)).size));
  await page.evaluate(()=>Promise.all([...document.querySelectorAll('img')].map(i=>i.decode())));
  await page.setViewportSize({width:844,height:390});
  for(const i of [1,0,2,3]){
    await page.locator(active+'.dock [data-val="'+i+'"]').tap({timeout:3000});
    assert.equal(await page.evaluate(()=>g.station),i);
    assert.ok(await page.evaluate(()=>[...document.querySelectorAll('.inactive')].every(v=>v.inert&&v.getAttribute('aria-hidden')==='true')));
  }
  const firstBasket=await page.evaluateHandle(()=>$('.basket .oil>.pic'));
  const other=await page.evaluateHandle(()=>$('.basket[data-val="2"]'));
  const progress=()=>page.evaluate(()=>[...activeView.querySelectorAll('.basket b>span')].map(el=>new DOMMatrix(getComputedStyle(el).transform).m22));
  await tap('basket');assert.equal(await page.evaluate(()=>g.baskets[0].raised),true);
  assert.ok(await page.evaluate(el=>el===$('.basket .oil>.pic')&&getComputedStyle($('.basket .oil i')).display==='none',firstBasket));
  const raised=await progress();
  await page.waitForTimeout(270);
  const later=await progress();
  assert.equal(later[0],raised[0]);assert.ok(later[1]>raised[1]);
  await tap('basket');await page.waitForTimeout(180);assert.ok((await progress())[0]>raised[0]);
  assert.ok(await page.evaluate(el=>el===$('.basket .oil>.pic')&&getComputedStyle($('.basket .oil i')).display!=='none',firstBasket));
  await tap('basket');await drag('.basket','.china');
  assert.ok(await page.evaluate(el=>el===$('.basket[data-val="2"]'),other));
  await go(['station',2]);
  const steel=await page.evaluateHandle(()=>$('.steel'));
  const filling=await page.evaluateHandle(()=>$('.roast [data-layer="turkey"]'));
  await tap('flip');assert.equal(await page.evaluate(()=>g.grill[0].pan.stage),2);
  assert.ok(await page.evaluate(el=>el&&el===$('.roast [data-layer="turkey"]')&&!!$('.roast .topCrust .crust'),filling));
  await drag('.roast','.knife');
  assert.ok(await page.evaluate(el=>el===$('.steel'),steel));
  await go(['station',3]);
  await drag('[data-val="grated"]','.potatoes');
  const deposit=()=>page.evaluate(()=>[current().fry.sauce,current().fry.strokes.length,$('.coating').outerHTML]);
  const committed=await deposit();
  assert.equal(committed[0],'grated');
  assert.ok(committed[2].includes('path'));
  await drag('[data-val="ketchup"]','.potatoes',true);
  assert.deepEqual(await deposit(),committed);
  await drag('[data-val="ketchup"]','.potatoes');
  assert.equal((await deposit())[0],'ketchup');
  await go(['station',2],['station',1],['station',3]);
  // Catch the ticket while its return animation still owns the transform.
  // Freeze it at a known point so the mobile hit test sees the same position.
  await page.evaluate(()=>{
    const el=$('.chit');
    Motion.flyTicket(el,$('.china').getBoundingClientRect());
    const animation=el.getAnimations()[0];
    animation.pause();animation.currentTime=82;
  });
  await drag('.chit','.rail',true,true);
  await page.evaluate(()=>$('.chit').getAnimations().forEach(a=>a.finish()));
  await drag('.chit','.rail',true);
  assert.ok(await page.evaluate(()=>!$('.chit').style.transform&&!g.parkedTicket));
  await drag('.chit','.rail');
  await tap('choose');
  assert.equal(await page.locator(active+'.chit').count(),0);
  await drag('.peg','.pinStud');
  await drag('.chit','.holder');
  assert.equal(await page.evaluate(()=>g.modal),'result');
  assert.equal(await page.locator('.rig').count(),2);
  await go('next',['station',1],['ingredient','white'],['ingredient','marble'],['ingredient','marble'],'close');
  await go(['station',1]);
  assert.equal(await page.locator(active+'.finished').count(),1,'Unplaced sandwich should stay closed');
  await go(['station',2],'place',['station',1]);
  assert.equal(await page.locator(active+'.phase0').count(),1);
  await go(['station',2]);
  const angles=await page.evaluate(()=>{
    Tour.tick=()=>{};
    const t=g.grill[0],hand=$('.occupied .dial u');
    return [0,8,12,24,36,46,54,64,100].map(seconds=>{
      g.clock=t.pan.start+seconds;
      update();
      const m=new DOMMatrix(getComputedStyle(hand).transform);
      const measured=(Math.atan2(m.b,m.a)*180/Math.PI+360)%360;
      return [measured,K.grillDial(g,t).angle];
    });
  });
  for(const [actual,expected] of angles)assert.ok(Math.abs(expected-actual)<.4,'Grill hand disagrees with Kitchen '+actual+' vs '+expected);
  assert.deepEqual(errors,[]);
  console.log('WebView rendering, retained stations, gestures, toppings, ticket and service passed');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
