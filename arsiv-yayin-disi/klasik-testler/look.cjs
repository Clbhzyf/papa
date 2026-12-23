const {chromium}=require('playwright');
const {pathToFileURL}=require('url');
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 const p=await b.newPage({hasTouch:true});
 p.on("pageerror",e=>console.log(e));p.on('console',m=>{if(m.type()==='error') console.log(m.text())});
 await p.goto(pathToFileURL(process.cwd()+'/index.html').href+'?classic');
 await p.waitForTimeout(500);
 for(const [width,height] of [[1366,768],[915,412],[844,390],[1024,768],[568,320],[1280,960]]){
   await p.setViewportSize({width,height});
   for(const stage of [0,1,2,3,4,5,6,7]){
     await p.evaluate(stage=>{
       g=K.start();if(stage){ K.act(g,'accept');g.started=false;const o=current();o.made=o.layers.slice(0,stage===1?3:4);o.closed=stage>1;if(stage>=2){K.act(g,'grill');g.clock+=7;K.act(g,'grill');g.clock+=6.5}if(stage>2){K.act(g,'takeOff');if(stage!==5)K.act(g,'cut',50);K.act(g,'fry','plain');g.clock+=8;if(stage!==6){K.act(g,'lift');K.act(g,'sauce','ketchup');K.act(g,'draw',[[15,20],[82,28],[12,68],[90,77]])}}g.station=stage===5?2:stage===6?3:stage;if(stage===7){g=K.start();K.act(g,'accept');g.started=false}}render();
       for(const a of document.getAnimations())if(['appear','walk','arrive','pop'].includes(a.animationName))a.finish();
     },stage);
     await p.screenshot({path:process.env.TEMP+'/tost'+width+'-'+stage+'.png'});
   }
 }
 await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
