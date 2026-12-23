const {chromium}=require('playwright'),sharp=require('sharp');
const {pathToFileURL}=require('url');
(async()=>{
 const width=800,height=450,frames=[],delay=[];
 const b=await chromium.launch({channel:'chrome',headless:true});
 try{
 const p=await b.newPage({viewport:{width,height},hasTouch:true});
 p.on('pageerror',e=>console.error(e));
 await p.goto(pathToFileURL(process.cwd()+'/index.html').href);
 await p.evaluate(()=>document.fonts.ready);
 await p.evaluate(()=>{Tour.tick=()=>{}});
 const freeze=ms=>p.evaluate(t=>{
   for(const a of document.getAnimations()){
     // Pausing at the end of the kitchen fade would skip its removal callback.
     if(a.effect?.target?.matches('.departing') && t>=a.effect.getComputedTiming().endTime){
       a.finish();continue;
     }
     a.pause();a.currentTime=t;
   }
 },ms);
 async function shot(ms,hold=100,name=''){
  await freeze(ms);
  const raw=await p.screenshot();
  if(name)await sharp(raw).jpeg({quality:95}).toFile('docs/'+name+'-v7.jpg');
  frames.push(await sharp(raw).removeAlpha().raw().toBuffer());delay.push(hold)
 }
 const actions=(...items)=>p.evaluate(args=>args.forEach(x=>Tour.action(...(Array.isArray(x)?x:[x]))),items);
 await shot(900,750,'baslangic');
 await actions('play');await shot(1000,800,'sef');
 await actions('start');await shot(750,1350,'hikaye');await actions('skip','skip');
 for(let i=0;i<19;i++)await shot(i*100,100,i===17?'salon':'');
 await actions('take');for(let i=0;i<9;i++)await shot(i*100,100,i===4?'siparis':'');
 await actions('finish',['station',1]);await shot(500,750,'ekmek');
 await actions(['ingredient','white'],['ingredient','marble']);await shot(600,660,'peynir');
 await actions(['ingredient','marble']);await shot(400,490);
 for(const [i,k] of ['turkey','tomato','mustard'].entries()){
   await actions(['ingredient',k]);for(let j=0;j<=5;j++)await shot(j*72,72);
   await shot(480,450,i===1?'hazirlik':'')
 }
 await p.setViewportSize({width:844,height:390});await freeze(400);
 await p.screenshot({type:'jpeg',quality:94,path:'docs/yatay-v7.jpg'});await p.setViewportSize({width,height});
 await actions('close');await shot(400,620);
 await actions('place');
 for(let i=0;i<=12;i++){await p.evaluate(i=>{g.clock=1.5*i;update()},i);await shot(i*80,80)}
 await shot(470,790,'izgara');
 await actions(['flip',1]);for(let i=0;i<6;i++)await shot(i*80,80);
 await p.evaluate(()=>{g.clock=36;update()});await shot(700,430,'cevir');
 await actions(['takeOff',1]);for(let j=0;j<=5;j++)await shot(j*65,65);await shot(500,600,'kes');
 await actions(['station',3],['fry','0-plain']);
 await p.evaluate(()=>{g.clock+=17;update()});
 for(let i=0;i<8;i++)await shot(400+i*100,100,i===4?'fritoz':'');
 await p.evaluate(()=>{g.clock+=13;update()});await shot(620,370);
 await actions(['basket',1]);for(let j=0;j<=8;j++)await shot(j*63,63);await shot(650,380);
 const zig=[[10,20],[90,20],[10,44],[90,48],[10,71],[90,80]];
 await actions(['scoop','grated',{},zig]);await shot(600,930,'teslim');
 await actions('serve');for(let i=0;i<34;i++)await shot(i*80,i===33?1350:80,i===28?'servis':i===10?'lokma':'');
 }finally{await b.close()}
 const dest='docs/oynanis-v7.webp';
 await sharp(Buffer.concat(frames),{raw:{width,height:height*frames.length,channels:3,pageHeight:height}})
   .webp({quality:81,loop:0,delay,effort:3}).toFile(dest);
 const info=await sharp(dest,{animated:true}).metadata();
 if(info.pages!==frames.length||info.pageHeight!==height)throw Error('Bad page count');
 console.log(info.pages+' frames, '+delay.reduce((a,b)=>a+b)+' ms');
})().catch(e=>{console.error(e);process.exit(1)})
