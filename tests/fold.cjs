const {chromium}=require('playwright'),{pathToFileURL}=require('node:url'),assert=require('node:assert/strict');
const path=require('node:path'),output=process.env.TOST_PICTURES;
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 try{
  for(const [width,height,touch,legacy,reduced] of [[844,390,true],[730,360,true,true],[1280,720,false],[568,320,true,false,true]]){
   const p=await b.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,reducedMotion:reduced?'reduce':'no-preference'});
   p.setDefaultTimeout(3000);
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   if(legacy)await p.addInitScript(()=>{
     const supports=CSS.supports.bind(CSS);
     CSS.supports=(k,v)=>v==='1cqw'||k==='translate'?false:supports(k,v);
   });
   await p.goto(pathToFileURL(process.cwd()+'/index.html').href);
   await p.evaluate(()=>{
     Tour.tick=()=>{};
     for(const key of ['play','start','skip','skip','take','finish','guide'])Tour.action(key);
     Tour.action('station',1);
     Tour.action('ingredient','white');
     Tour.action('ingredient','marble');
     Tour.action('ingredient','cheddar',{x:.35,y:.15,tilt:3,vx:.6});
     for(const v of ['turkey','tomato','mustard'])Tour.action('ingredient',v);
   });
   await p.waitForTimeout(430);
   const cd=await p.context().newCDPSession(p);
   const start=await p.locator('.capSlice').boundingBox(),end=await p.locator('.sliceL').boundingBox();
   const ax=start.x+start.width/2,ay=start.y+start.height/2;
   const bx=end.x+end.width/2,by=end.y+end.height/2;
   const input=async(action,x,y)=>{
    if(touch)return cd.send('Input.dispatchTouchEvent',{type:'touch'+action,touchPoints:x==null?[]:[{x,y}]});
    if(action==='Start'){await p.mouse.move(x,y);await p.mouse.down()}
    else if(action==='Move')await p.mouse.move(x,y);
    else await p.mouse.up();
   };
   async function shot(tag){if(output&&width===844)await p.screenshot({path:path.join(output,tag+'.png')})}
   const turn=async(t,tag)=>{
    const x=ax-(ax-end.x-end.width)*t;
    await input('Move',x,ay+(by-ay)*(ax-x)/(ax-bx));
    // Touch moves can be coalesced until the next frame.
    const expected=Math.cos(Math.PI*(reduced?Number(t>=.5):t));
    await p.waitForFunction(expected=>{
      const turn=document.querySelector('.breadTurn');
      return turn&&Math.abs(new DOMMatrix(getComputedStyle(turn).transform).m11-expected)<.04;
    },expected);
    const angle=await p.locator('.breadTurn').evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).m11);
    if(tag)await shot(tag);
    return angle;
   };
   await shot('start');
   await input('Start',ax,ay);
   assert.ok(await turn(.22,'front')>.5);
   if(!reduced)assert.ok(Math.abs(await turn(.5,'edge'))<.12);
   assert.ok(await turn(1,'back')<-.98);
   assert.ok(await turn(.24)>.5);
   await input(touch?'Cancel':'End');
   assert.equal(await p.locator('.moving.close,.grabbed').count(),0);
   assert.deepEqual(await p.evaluate(()=>[current().closed,current().secondPos.x]),[false,.35]);
   await input('Start',ax,ay);
   await turn(.35);
   await input('Move',bx,by);
   await p.waitForSelector('.sliceL.over');
   await shot('over');
   await input('End');
   await p.waitForSelector('.movable');
   assert.deepEqual(await p.evaluate(()=>[g.station,current().closed,current().made.at(-1),current().offsets.at(-1).x,current().offsets.at(-1).tilt]),[2,true,'cheddar',-.35,-3]);
   await p.evaluate(()=>{
    Tour.action('place','',undefined,null,0);
    Tour.action('station',1);
    for(const k of ['wheat','marble','marble','tomato'])Tour.action('ingredient',k);
    Tour.action('close');Tour.action('place','',undefined,null,1);
   });
   await p.waitForTimeout(350);
   await shot('grill');
   assert.equal(await p.locator('.roast').count(),2);
   assert.equal(await p.locator('.roast>b,.toastTag').count(),0);
   await p.evaluate(()=>{
    for(const id of [1,2]){Tour.action('flip',id);Tour.action('takeOff',id)}
   });
   await p.waitForTimeout(280);await shot('cut');
   assert.equal(await p.locator('.knife .split').count(),1);
   assert.equal(await p.locator('.knife .toastTag').count(),0);
   await p.evaluate(()=>Tour.action('station',3));
   await p.waitForTimeout(350);
   await shot('plate');
   assert.equal(await p.locator('.toastChoice .toastMini').count(),2);
   assert.equal(await p.locator('.toastChoice strong,.toastTag').count(),0);
   const other=await p.locator('.toastChoice:not(.chosen)').first();
   const id=Number(await other.getAttribute('data-val'));
   if(touch)await other.tap();else await other.click();
   assert.equal(await p.evaluate(()=>g.pick),id);
   assert.equal(await p.locator('.doneFood .split').count(),1);
   assert.deepEqual(errors,[]);
   console.log(width,'passed',touch?'touch':'mouse',legacy?'old WebView rendering path':'',reduced?'reduced motion':'');
   await p.close();
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
