const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('url');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 const p=await browser.newPage({viewport:{width:844,height:390}});
 const errors=[];p.on('pageerror',e=>errors.push(e.stack));
 await p.goto(pathToFileURL(process.cwd()+'/index.html').href);
 const days=await p.evaluate(()=>{
  const go=Tour.action;
  go('play');
  if(document.querySelector('.setup [data-do="pace"]'))throw Error('Unexpected cooking time on first launch');
  go('start');go('skip');go('skip');
  go('pause');go('custom');
  if(!document.querySelector('.setup [data-do="pace"]'))throw Error('Missing pace control in pause settings');
  go('pace');go('start');go('resume');
  if(!g.quick)throw Error('Pace change not applied');
  let count=0;
  const place=o=>{
    go('take');go('finish');go('station',1);
    for(const k of [o.layers[0],o.layers[1],o.layers.at(-1),...o.layers.slice(2,-1)]){
      if(!document.querySelector('[data-do="ingredient"][data-val="'+k+'"]'))throw Error('unavailable ingredient '+k);
      go('ingredient',k)
    }
    go('close');go('place')
  };
  for(let j=0;j<20;j++){
   for(const o of g.orders){
    if(!waiting(g).length)K.advance(g,25);
    place(o);
    g.clock+=heat(g,o).target;go('flip',o.id);
    g.clock+=heat(g,o).target;go('takeOff',o.id);go('station',3);
    go('fry','1-'+o.fries);g.clock+=K.fryHeat(g,g.baskets[1]).target;go('basket',2);
    if(!document.querySelector('[data-do="scoop"][data-val="'+o.sauce+'"]'))throw Error('unavailable topping '+o.sauce);
    go('scoop',o.sauce,{},[[10,20],[90,20],[10,70],[90,70]]);go('serve');
    if(o.result?.prep!==100||o.result.grill!==100||o.result.fry!==100)throw Error('Bad result '+JSON.stringify(o));
    go('next');count++
   }
   if(g.modal!=='end')throw Error('Day did not end');
   go('book','shop');go('buy',0);go('book','menu');go('special',0);go('book','fans');
   go('day');go('skip')
  }
  for(let i=0;i<4;i++){const o=g.orders[i];o.arrived=g.clock;place(o)}
  if(K.onGrill(g).length!==4)throw Error('Fourth slot failed');
  go('station',3);go('fry','1-plain');go('choose',2);go('station',3);go('fry','0-curly');
  if(document.querySelectorAll('.basket').length!==2)throw Error('Two baskets failed');
  g.clock+=50;update();
  if(document.querySelectorAll('.tank[data-zone="3"]').length!==2)throw Error('Burnt state');
  return [count,g.day,g.bank,g.xp]
 });
 console.log('Orders, day, bank, XP',days);assert.equal(days[0],113);assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
