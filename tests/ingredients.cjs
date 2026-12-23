const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const sharp=require('sharp');
(async()=>{
  const b=await chromium.launch({channel:'chrome',headless:true});
  const width=844,height=390,frames=[],delay=[];
  try{
    const p=await b.newPage({viewport:{width,height}});
    const errors=[];p.on('pageerror',err=>errors.push(err.message));
    await p.goto(pathToFileURL(process.cwd()+'/index.html').href);
    await p.evaluate(()=>document.fonts.ready);
    await p.evaluate(()=>{
      for(const k of ['play','start','skip','skip','take','finish'])Tour.action(k);
      Tour.action('station',1)
    });
    await p.waitForTimeout(275);
    const key=v=>'[data-do="ingredient"][data-val="'+v+'"]';
    const state=()=>p.evaluate(()=>[current().made,current().second||'',current().closed]);
    const point=async selector=>{
      const r=await p.locator(selector).boundingBox();
      return [r.x+r.width/2,r.y+r.height/2]
    };
    async function shot(ms){
      const png=await p.screenshot();
      frames.push(await sharp(png).removeAlpha().raw().toBuffer());delay.push(ms)
    }
    async function place(source,target){
      const [x,y]=await point(source),[u,v]=await point(target);
      await p.mouse.move(x,y);await p.mouse.down();
      for(let i=1;i<=9;i++){
        await p.mouse.move(x+(u-x)*i/9,y+(v-y)*i/9);
        await shot(i===9?190:65)
      }
      await p.mouse.up();await p.waitForTimeout(225);await shot(420)
    }
    await p.click(key('white'));
    await p.click(key('marble'));await p.locator(key('marble')).press('Enter');
    await p.locator(key('marble')).dragTo(p.locator('.sliceR'));
    assert.deepEqual(await state(),[['white'],'',false]);
    await p.mouse.move(...await point(key('marble')));await p.mouse.down();
    await p.mouse.move(...await point('.sliceL'),{steps:5});
    await p.evaluate(()=>document.querySelector('.grabbed').dispatchEvent(new PointerEvent('pointercancel',{bubbles:true,pointerId:1})));
    await p.mouse.up();
    assert.deepEqual(await state(),[['white'],'',false]);
    await p.click('[data-do=guide]');await p.click(key('marble'));
    assert.deepEqual(await state(),[['white'],'',false]);
    await p.click('[data-do=guide]');await p.waitForTimeout(460);
    await shot(670);
    await place(key('marble'),'.sliceL');
    assert.deepEqual(await state(),[['white','marble'],'',false]);
    await place(key('marble'),'.sliceR');
    assert.deepEqual(await state(),[['white','marble'],'marble',false]);
    for(const k of ['turkey','tomato','mustard'])await place(key(k),'.sliceL');
    await place('.sliceR','.sliceL');
    assert.deepEqual(await state(),[['white','marble','turkey','tomato','mustard','marble'],'',true]);
    assert.deepEqual(errors,[]);
    const out='docs/surukle-v7.webp';
    await sharp(Buffer.concat(frames),{raw:{width,height:height*frames.length,channels:3,pageHeight:height}})
      .webp({loop:0,delay,quality:83,effort:3}).toFile(out);
    assert.equal((await sharp(out,{animated:true}).metadata()).pages,frames.length);
    console.log('Mouse, keyboard, wrong target, cancelled drag, guide toggle and sandwich passed.',frames.length,'frames')
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
