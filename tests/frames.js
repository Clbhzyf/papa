// Runs in the isolated Android benchmark package only, never in the game.
(async function profileGame(){
 const out=s=>console.log('PIER '+s),wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 window.addEventListener('error',e=>out('ERROR '+e.message+' '+e.lineno));
 const go=(...actions)=>actions.forEach(a=>Tour.action(...(Array.isArray(a)?a:[a])));
 const next=()=>new Promise(r=>requestAnimationFrame(r));
 const meter=document.createElement('i');
 meter.style='position:fixed;top:1px;left:1px;width:4px;height:4px;background:#76fabe;pointer-events:none;z-index:999;will-change:transform';
 document.body.append(meter);
 const blocked=[];
 if(window.PerformanceObserver&&PerformanceObserver.supportedEntryTypes.includes('longtask')){
   new PerformanceObserver(list=>{for(const e of list.getEntries())blocked.push([Math.round(e.startTime),Math.round(e.duration)])}).observe({type:'longtask'});
 }
 async function scene(name,work=()=>{},ms=4300){
   await wait(500);
   out('START '+name);
   const t=await next(), deltas=[],workTimes=[],gaps=[],actions=[];
   let prev=t;
   while(prev-t<ms){
     const a=performance.now();
     const station=g.station;
     work(prev-t);
     meter.style.transform='translateX('+(deltas.length%12)+'px)';
     workTimes.push(performance.now()-a);
     const b=await next();
     if(b-prev>34)gaps.push([Math.round(prev-t),Math.round(b-prev),Math.round(workTimes.at(-1)),Math.round(a-prev),Math.round(performance.now()-b)]);
     if(g.station!==station)actions.push([Math.round(prev-t),g.station,Math.round(workTimes.at(-1))]);
     deltas.push(b-prev);prev=b;
   }
   const perc=(v,p)=>Math.round(v.sort((a,b)=>a-b)[Math.floor((v.length-1)*p)]);
   out('JS '+name+' fps '+(deltas.length*1000/(prev-t)).toFixed(1)+' p50 '+perc(deltas,.5)+' p95 '+perc(deltas,.95)+' max '+perc(deltas,1)+' slow '+deltas.filter(d=>d>50.5).length+' cpu95 '+perc(workTimes,.95));
   if(gaps.length||actions.length||blocked.length)out('DETAIL '+name+' '+JSON.stringify({gaps:gaps.slice(0,8),actions,blocked:blocked.splice(0).map(([a,b])=>[Math.round(a-t),b]).slice(0,10)}));
 }
 function drag(sel){
   const e=activeView.querySelector(sel), r=e.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;
   e.setPointerCapture=()=>{};
   const send=(type,a,b)=>e.dispatchEvent(new PointerEvent('pointer'+type,{isPrimary:true,pointerId:15,pointerType:'touch',button:0,bubbles:true,cancelable:true,clientX:a,clientY:b}));
   send('down',x,y);
   return t=>t<0?send('cancel',x,y):send('move',innerWidth*(.47-.32*Math.cos(t*.0035)),innerHeight*(.48+.285*Math.sin(t*.005)));
 }
 await document.fonts.ready;await wait(850);
 out('BEGIN '+innerWidth+'x'+innerHeight+' dpr '+devicePixelRatio);
 go('play','start','skip','skip');
 await scene('lobby');
 go('take');
 await scene('order');
 if(g.tour.page==='order')go('finish');
 go(['station',1],['ingredient','white']);
 await scene('build');
 let move=drag('[data-do="ingredient"][data-val="marble"]');
 await scene('cheese',move);move(-1);
 go(...['marble','marble','turkey','tomato','mustard'].map(k=>['ingredient',k]),'close','place');
 await scene('grill');
 go(['flip',g.grill[0].id],['takeOff',g.grill[0].id],['station',3],['fry','0-plain'],['fry','1-curly']);
 await scene('fries');
 go(['basket',1]);
 move=drag('.workshop .chit');
 await scene('ticket',move);move(-1);
 let before=-1000,i=0;
 await scene('switch',t=>{if(t-before>670){go(['station',[1,2,3][i++%3]]);before=t}},5200);
 // A realistic second pass includes repeated cooking actions, not just idle heat.
 if(g.tour.guide)go('guide');
 go(['station',1]);
 for(let n=0;n<4;n++){
   if(g.station!==1)go(['station',1]);
   const bread=['white','panini','rye','wheat'][n];
   go(...[bread,'marble','marble','turkey','tomato','mustard'].map(k=>['ingredient',k]),'close','place');
   await wait(430);
 }
 if(g.grill.length!==4)throw Error('Need four sandwiches');
 const ids=g.grill.map(o=>o.id);
 await scene('fourGrill');
 let j=0;
 await scene('flips',t=>{if(t>=j*750&&j<8)go(['flip',ids[j++%4]])},6100);
 if(j!==8||g.grill.some(o=>o.pan.stage!==1))throw Error('Lost a flip');
 go(['station',3],['fry','0-plain']);
 if(!g.baskets.every(Boolean))throw Error('Need both baskets');
 j=0;
 await scene('baskets',t=>{
   if(t>=j*700&&j<8){
     const slot=(j++>>1)%2;
     go([g.baskets[slot].raised?'lower':'raise',slot+1]);
   }
 },5800);
 if(j!==8||g.baskets.some(o=>o.raised))throw Error('Lost a basket');
 move=drag('.workshop .chit');
 await scene('fullTicket',move);move(-1);
 before=-1000;i=0;
 await scene('busySwitch',t=>{if(t-before>670){go(['station',[2,3,1][i++%3]]);before=t}},5200);
 out('DONE');meter.remove();
})().catch(e=>console.log('PIER ERROR '+e.stack));
