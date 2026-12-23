const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try{
    for(const [width,height] of [[915,412],[844,390],[568,320]]){
      const p=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width,height}});
      const debug=await p.context().newCDPSession(p);
      const errors=[];
      p.on('pageerror',e=>errors.push(e.message));
      await p.goto(pathToFileURL(process.cwd()+'/index.html').href+'?classic');
      await p.waitForTimeout(300);
      const tap=async selector=>p.locator(selector).last().tap({timeout:2300});
      const state=()=>p.evaluate(()=>current());
      const wait=sec=>p.evaluate(sec=>{K.advance(g,sec);update()},sec);
      const point=async(selector,x=.5,y=.5)=>{
        const r=await p.locator(selector).first().boundingBox({timeout:2000});
        return {x:r.x+x*r.width,y:r.y+y*r.height};
      };
      async function swipe(from,...to){
        const event=(type,pt)=>debug.send('Input.dispatchTouchEvent',{type,touchPoints:pt?[pt]:[]});
        let a=await point(...from);
        await event('touchStart',a);
        for(const item of to){
          const b=await point(...item);
          for(let k=1;k<=6;k++)await event('touchMove',{x:a.x+(b.x-a.x)*k/6,y:a.y+(b.y-a.y)*k/6});
          a=b;
        }
        await event('touchEnd');
        await p.waitForTimeout(55);
      }
      await tap('[data-key=accept]');
      await p.waitForTimeout(400);
      await swipe(['button[data-value=white]'],['header']);
      assert.equal((await state()).made.length,0);
      await swipe(['button[data-value=white]'],['.base']);
      await tap('button[data-value=kasar]');
      await tap('button[data-value=tomato]');
      assert.deepEqual((await state()).made,['white']);
      await swipe(['button[data-value=kasar]'],['.lid']);
      assert.deepEqual((await state()).made,['white']);
      await swipe(['button[data-value=kasar]'],['.base',.22,.5]);
      assert.ok((await state()).offsets[1].x<-.4);
      await swipe(['.base',.24],['.base']);
      await swipe(['button[data-value=tomato]'],['.base']);
      await swipe(['button[data-value=kasar]'],['.base']);
      await swipe(['.lid'],['.base']);
      assert.equal((await state()).closed,true);
      await swipe(['.toast'],['.pan']);
      await wait(6.5);
      await swipe(['.toast'],['.pan',.88,.35]);
      await p.waitForTimeout(390);
      await wait(6.15);
      await swipe(['.toast'],['.plank']);
      assert.equal((await state()).pan.stage,3);
      await swipe(['.slice',.2],['.slice',.5,.7]);
      assert.equal((await state()).pan.cut,50);
      await tap('nav button[data-value="3"]');
      await swipe(['button[data-value=plain]'],['.oil']);
      await wait(7.5);
      await swipe(['.basket'],['.drain']);
      await swipe(['button[data-value=ketchup]'],['.paint',.12,.25],['.paint',.86,.25],['.paint',.12,.73],['.paint',.85,.73]);
      const covered=await p.evaluate(()=>K.coverage(current().fry.strokes));
      assert.equal(covered.length,6);
      await tap('nav button[data-value="4"]');
      await swipe(['.paper'],['.deliver']);
      const order=await state();
      console.log(width,height,order.result);
      assert.equal(order.result.total,100);
      assert.deepEqual(errors,[]);
      await p.screenshot({path:process.env.TEMP+'/tost-result-'+width+'.png'});
      await p.close();
    }
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
