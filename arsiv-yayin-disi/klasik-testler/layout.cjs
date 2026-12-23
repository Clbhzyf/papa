const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 const p=await b.newPage({hasTouch:true,isMobile:true});
 await p.goto(pathToFileURL(process.cwd()+'/index.html').href+'?classic');
 await p.evaluate(()=>document.fonts.ready);
 let errors=[];
 for(const [width,height] of [[568,320],[640,360],[667,375],[740,360],[800,360],[844,390],[915,412],[932,430],[1024,768],[1180,820],[1366,768],[1440,900]]){
  await p.setViewportSize({width,height});
  await p.waitForFunction(()=>!document.getElementById('game').inert);
  const faults=await p.evaluate(()=>{
    const faults=[];
    for(let stage=0;stage<9;stage++){
      g=K.start({day:9,bank:1225});K.act(g,'accept');K.advance(g,55);K.act(g,'accept');K.advance(g,60);K.act(g,'accept');
      for(const o of active(g)){o.fry.stage=1;o.fry.type=o.fries;o.fry.start=g.clock}
      g.started=false;const o=current();o.made=o.layers.slice(0,stage===1?4:6);o.closed=stage>1;
      if(stage>=2){K.act(g,'grill');g.clock+=7;K.act(g,'grill');g.clock+=6.5}
      if(stage>2){K.act(g,'takeOff');if(stage!==6)K.act(g,'cut',50);if(stage!==7){K.act(g,'lift');K.act(g,'sauce','ketchup');K.act(g,'draw',[[12,22],[90,25],[11,74],[82,73]])}}
      g.station=[0,1,2,3,4,0,2,3,1][stage];if(stage===8){o.closed=false;o.made=[]}render();
      for(const el of document.querySelectorAll('#game button')){
        const {left,right,top,bottom,width,height}=el.getBoundingClientRect();
        const hit=document.elementFromPoint(left+width/2,top+height/2)?.closest('button');
        if(hit!==el||left<-.5||right>innerWidth+.5||bottom>innerHeight+.5||top<-.5)faults.push([stage,el.dataset.key,el.dataset.value,Math.round(left),Math.round(right),Math.round(top),Math.round(bottom),hit?.dataset.key]);
      }
    }
    return faults;
  });
  if(faults.length)errors.push({width,height,faults});
 }
 await b.close();
 if(errors.length){console.log(JSON.stringify(errors));process.exitCode=1}
 else console.log('All controls reachable at 12 viewport sizes with three tickets.');
})().catch(e=>{console.error(e);process.exit(1)})
