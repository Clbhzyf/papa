const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 try{
  for(const [width,height] of [[1024,768],[844,390]]){
   const page=await b.newPage({hasTouch:true,isMobile:true,viewport:{width,height}});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto(pathToFileURL(process.cwd()+'/index.html').href+'?classic');
   const locator=s=>page.locator(s).first(), state=()=>page.evaluate(()=>g);
   async function drag(a,b){
     await locator(a).dragTo(locator(b),{timeout:2800});
   }
   await page.evaluate(()=>{
     g=K.start();for(let i=0;i<3;i++){g.orders[i].arrived=0;K.act(g,'accept');for(const k of current().layers)K.act(g,'add',k)}
     K.act(g,'select',1);K.act(g,'undo');g.started=false;render();
   });
   const item=locator('.base img[data-piece="0"]');
   const r=await item.boundingBox();
   await page.mouse.move(r.x+r.width*.45,r.y+r.height*.5);await page.mouse.down();
   await page.mouse.move(r.x+r.width*.93,r.y+r.height*.54,{steps:5});await page.mouse.up();
   assert.ok((await state()).orders[0].pieces[2][0].x>.1);
   await page.evaluate(()=>{K.act(g,'add','kasar');K.act(g,'close');render()});
   await drag('.plank .toast','[data-slot="2"]');
   for(const [id,slot] of [[2,0],[3,1]]){
     await locator('[data-key=select][data-value="'+id+'"]').tap();
     await drag('.lid','.base');
     await drag('.plank .toast','[data-slot="2"]');
     assert.equal((await state()).orders[id-1].pan.stage,0);
     await drag('.plank .toast','[data-slot="'+slot+'"]');
   }
   assert.equal(await page.locator('.griddle .busy').count(),3);
   await page.evaluate(()=>{g.clock=5;update()});
   await locator('[data-grilling="2"] .toast').tap();
   assert.equal((await state()).selected,2);
   await page.evaluate(()=>{g.clock=7;update()});
   await locator('[data-grilling="1"] .toast').tap();
   await page.evaluate(()=>{g.clock=10;update()});
   await drag('[data-grilling="2"] .toast','.plank');
   assert.equal(await page.locator('.busy').count(),2);
   assert.deepEqual((await state()).orders[1].pan.times,[5,5]);
   await locator('[data-grilling="3"] .toast').tap();
   assert.equal((await state()).orders[2].pan.stage,2);
   assert.deepEqual(errors,[]);
   console.log(width,height,'individual toppings and shared grill passed');await page.close();
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
