const {chromium}=require('playwright');
const sharp=require('sharp');
const {pathToFileURL}=require('url');
(async()=>{
 const width=800,height=450,frames=[],delay=[];
 const b=await chromium.launch({channel:'chrome',headless:true});
 try{
 const p=await b.newPage({viewport:{width,height},hasTouch:true});
 p.on('pageerror',e=>console.error(e));
 await p.goto(pathToFileURL(process.cwd()+'/index.html').href+'?classic');
 await p.evaluate(()=>document.fonts.ready);
 const freeze=ms=>p.evaluate(t=>{for(const a of document.getAnimations()){a.pause();a.currentTime=t}},ms);
 async function shot(ms,hold=100,name=''){
  await freeze(ms);
  const raw=await p.screenshot();
  if(name)await sharp(raw).jpeg({quality:94}).toFile('docs/'+name+'-v3.jpg');
  frames.push(await sharp(raw).removeAlpha().raw().toBuffer());delay.push(hold);
 }
 for(let i=0;i<26;i++)await shot(100*i,100,i===17?'salon':'');
 await shot(3000,850);
 await p.evaluate(()=>{g=K.start();K.act(g,'accept');g.started=false;for(const k of ['white','kasar','tomato'])K.act(g,'add',k);render()});
 await shot(900,1400,'hazirlik');
 await p.setViewportSize({width:844,height:390});
 await p.waitForTimeout(200);await freeze(900);
 await p.screenshot({type:'jpeg',quality:94,path:'docs/yatay-klasik.jpg'});
 await p.setViewportSize({width,height});
 await p.evaluate(()=>{
   g=K.start();
   for(let i=0;i<3;i++){
    const o=g.orders[i];o.arrived=0;K.act(g,'accept');
    for(const k of o.layers)K.act(g,'add',k);
    K.act(g,'close');K.act(g,'grill',{slot:i});
   }
   g.started=false;g.clock=6;g.orders[1].pan.start=3;g.orders[2].pan.start=5;
   K.act(g,'select',1);render()
 });
 for(let i=0;i<11;i++){
   await p.evaluate(i=>{g.clock=6+i/10;update()},i);
   await shot(800+i*100,100,i===6?'izgara':'');
 }
 await p.evaluate(()=>perform('grill'));
 for(let i=0;i<6;i++)await shot(i*100,i===5?450:100);
 await p.evaluate(()=>{
    K.act(g,'grill',{id:2});g.clock=11;K.act(g,'takeOff',{id:2});
    K.act(g,'cut',50);g.clock=14;K.act(g,'grill',{id:3});K.act(g,'takeOff',{id:1});render()
 });
 await shot(750,750);
 await p.evaluate(()=>{
    K.act(g,'cut',50);K.act(g,'fry','plain');g.clock+=7.8;g.station=3;render()
 });
 await shot(900,1050,'patates');
 await p.evaluate(()=>{K.act(g,'lift');K.act(g,'sauce','ketchup');K.act(g,'draw',[[12,20],[90,29],[12,75],[91,81]]);g.station=4;render()});
 await shot(900,950);
 await p.evaluate(()=>{K.act(g,'serve');if(g.modal!=='result')throw Error('Service failed');render()});
 for(let i=0;i<26;i++)await shot(i*100,i===25?950:100,i===10?'servis':'');
 }finally{await b.close()}
 const dest='docs/oynanis-v3.webp';
 await sharp(Buffer.concat(frames),{raw:{width,height:height*frames.length,channels:3,pageHeight:height}})
   .webp({quality:80,loop:0,delay,effort:3}).toFile(dest);
 const info=await sharp(dest,{animated:true}).metadata();
 if(info.pages!==frames.length||info.pageHeight!==height)throw Error('Bad page count');
 console.log(info.pages+' frames, '+delay.reduce((a,b)=>a+b)+' ms');
})().catch(e=>{console.error(e);process.exit(1)})
