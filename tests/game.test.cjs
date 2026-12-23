const K=require('../game.js');
const {test}=require('node:test');
const assert=require('node:assert/strict');
function play(g){
  const act=(a,b)=>K.act(g,a,b),wait=t=>K.advance(g,t);
  return {act,wait,build(){
    const o=g.orders[g.selected-1];
    o.layers.forEach(k=>act('add',k)); act('close');
  }};
}
test('First order, parallel fry, perfect flip, pause and payout',()=>{
  const g=K.start(),o=g.orders[0],{act,wait,build}=play(g);
  wait(99);assert.equal(g.clock,0);
  act('accept');act('serve');assert.equal(g.bank,0);
  build();act('grill');wait(6);act('fry','plain');wait(12);act('grill');
  act('pause');wait(90);act('resume');wait(18);
  act('takeOff');act('lift');act('sauce','ketchup');act('cut',50);act('draw',[[10,20],[90,20],[90,75],[10,75]]);act('serve');
  assert.equal(o.result.total,100);assert.equal(g.bank,45);
  act('serve');assert.equal(g.bank,45);act('next');assert.equal(K.waiting(g).length,2);
});
test('burnt food, early flip, missed ingredients, late service',()=>{
  const g=K.start(),o=g.orders[0],{act,wait}=play(g);
  act('accept');act('add','rye');act('add','swiss');act('close');
  act('grill');wait(1);act('grill');act('fry','wedge');wait(220);
  assert.equal(K.heat(g,g.grill[0]).zone,3);assert.equal(K.patience(g,o),0);
  act('takeOff');act('lift');act('sauce','mayo');act('cut',12);act('draw',[[50,50]]);act('serve');
  assert.equal(o.result.prep,0);assert.equal(o.result.fry,0);
  assert.ok(o.result.grill<12);assert.equal(o.result.tip,0);
});
test('independent tickets, refry and undo',()=>{
  const g=K.start(),{act,wait,build}=play(g);
  act('accept');act('fry','plain');act('discard',0);assert.equal(g.baskets[0],null);act('add','rye');act('undo');
  assert.deepEqual(g.orders[0].made,[]);build();wait(25);act('accept');build();
  act('grill');wait(3);act('select',1);act('remake');
  assert.equal(g.grill[0].closed,true);assert.equal(K.heat(g,g.grill[0]).time,3);
  assert.equal(g.orders[0].fry.stage,0);assert.equal(g.orders[0].closed,false);
});
test('all recipes, days, upgrades and daily accounting',()=>{
  let g=K.start();
  for(let d=1;d<=15;d++){
    const {act,wait,build}=play(g);
    const bank=g.bank;
    for(const o of g.orders){
      act('accept');build();act('grill');
      for(let i=0;i<2;i++){wait(K.heat(g,o).target);act(i?'takeOff':'grill')}
      act('fry',o.fries);wait(K.fryHeat(g,g.baskets[0]).target);
      act('lift');act('sauce',o.sauce);act('cut',50);act('draw',[[10,20],[90,20],[90,75],[10,75]]);act('serve');act('next');
      assert.equal(o.result.grill,100);assert.equal(o.result.prep,100);assert.equal(o.result.fry,100);
    }
    assert.equal(g.bank,bank+g.orders.reduce((a,o)=>a+o.result.tip+o.result.sale+o.result.bonus,0));
    assert.equal(g.modal,'end'); const old=g.bank;
    act('buy',0);act('buy',0);assert.equal(g.bank,old-(d===1?25:0));
    g=K.start(g);assert.deepEqual(g.perks,[0]);
  }
});
test('coverage, accuracy, bonuses, loyalty, recipe unlocks, legacy progress',()=>{
  const g=K.start(),o=g.orders[0],{act,wait,build}=play(g);
  act('accept');build();act('grill');wait(18);act('grill');wait(18);act('takeOff');
  act('fry','plain');wait(30);act('lift');act('sauce','ketchup');
  assert.equal(K.ready(g,o),false);act('draw',[[10,20]]);
  assert.equal(K.ready(g,o),false);act('cut',25);
  const partial=K.score(g,o);assert.equal(partial.spread,1);assert.ok(partial.cut<50&&partial.grill<95);
  act('draw',[[10,20],[90,20],[90,70],[10,70]]);assert.equal(K.score(g,o).fry,100);
  K.picked(g).offsets[2]={x:.82,y:.6};assert.ok(K.score(g,o).prep<100);
  act('sauce','bbq');assert.equal(K.ready(g,o),true);assert.equal(K.score(g,o).mismatch,'sauce');
  const old=JSON.parse(JSON.stringify(g));delete old.xp;delete old.orders[0].offsets;old.orders[0].made=o.layers.slice();
  assert.equal(K.restore(old).orders[0].offsets.length,4);
  g.modal='end';act('special',2);assert.equal(g.special,0);
  g.xp=1300;act('special',2);assert.equal(K.start(g).orders[1].special,2);
  g.bank=500;act('buy',6);assert.ok(K.start(g).terrace);
});
test('three independent grill zones, occupied drop rejection, reload and out-of-order pickup',()=>{
  const g=K.start(),{act,wait,build}=play(g);
  act('accept');build();act('grill',{slot:2});wait(2);
  act('accept');build();act('grill',{slot:2});
  assert.equal(g.orders[1].pan.stage,0);
  act('grill',{slot:0});wait(2);
  act('accept');build();act('grill',{slot:1});wait(3);
  assert.deepEqual(K.onGrill(g).map(o=>o.pan.slot),[2,0,1]);
  act('grill',{id:1});act('grill',{id:2});
  assert.equal(g.selected,3);assert.equal(g.grill[2].pan.stage,1);
  wait(5);act('takeOff',{id:2});act('grill',{id:3});
  assert.deepEqual(K.onGrill(g).map(o=>o.id),[1,3]);
  assert.deepEqual(K.picked(g).pan.times,[5,5]);
  const old=JSON.parse(JSON.stringify(g));
  for(const o of old.grill)delete o.pan.slot;
  assert.equal(new Set(K.onGrill(K.restore(old)).map(o=>o.pan.slot)).size,2);
  wait(2);act('takeOff',{id:1});
  assert.deepEqual(K.picked(g).pan.times,[7,7]);
  assert.equal(K.onGrill(g)[0].id,3);
});
test('individual pieces stay with a layer and are removed by undo',()=>{
  const g=K.start(),{act}=play(g);
  const o=g.orders[0];
  act('accept');act('add','white');act('add','kasar');act('add','tomato');
  K.act(g,'piece',1,{x:.3,y:.1});assert.ok(K.score(g,o).alignment<100);
  act('undo');assert.equal(o.pieces[2],undefined);
  act('add','tomato');assert.equal(K.score(g,o).alignment,100);
});
test('Repeated flips retain face time and slot until a separate board transfer',()=>{
  const g=K.start(),o=g.orders[0],{act,wait,build}=play(g);
  act('accept');build();act('grill',{slot:2});
  const t=g.grill[0];
  for(let i=0;i<72;i++){
    wait(.5);act('grill');
    assert.equal(t.pan.stage,i%2?1:2);assert.equal(t.pan.slot,2);
    assert.equal(K.heat(K.restore(structuredClone(g)),t).time,Math.floor((i+1)/2)*.5);
  }
  assert.deepEqual(t.pan.times,[18,18]);assert.equal(K.needsTurn(g,t),false);
  act('takeOff');act('cut',50);wait(100);
  assert.equal(K.score(g,o).grill,100);assert.equal(K.onGrill(g).length,0);
});
test('Raising a basket freezes only those fries, including after saving',()=>{
  let g=K.start();
  const {act,wait,build}=play(g);
  act('accept');build();act('grill');act('fry','plain');wait(3);
  act('accept');act('fry','plain');wait(27);
  act('select',1);act('raise');wait(2);act('raise');
  g=K.restore(JSON.parse(JSON.stringify(g)));
  K.advance(g,10);
  const [a]=g.orders;
  assert.equal(K.fryHeat(g,g.baskets[0]).time,30);assert.equal(K.fryHeat(g,g.baskets[1]).time,39);
  assert.equal(K.heat(g,g.grill[0]).time,42);assert.equal(K.fryHeat(g,g.baskets[0]).zone,1);
  K.act(g,'lift');assert.equal(a.fry.time,30);assert.equal(a.fry.stage,2);
  K.act(g,'refry');assert.equal(a.fry.raised,false);
});
test('Lowering resumes the same batch, ignoring all time above the oil',()=>{
  let g=K.start();
  K.act(g,'accept');K.act(g,'fry','plain');
  for(let elapsed=1;elapsed<=30;elapsed++){
    K.advance(g,1);K.act(g,'raise');K.advance(g,5);
    g=K.restore(JSON.parse(JSON.stringify(g)));
    K.act(g,'lower');
    assert.equal(g.baskets[0].raised,false);
    assert.equal(K.fryHeat(g,g.baskets[0]).time,elapsed);
  }
  K.act(g,'raise');K.advance(g,7);K.act(g,'lift');K.act(g,'lower');
  assert.equal(g.orders[0].fry.stage,2);assert.equal(g.orders[0].fry.time,30);
  assert.equal(K.fryHeat(g,g.orders[0].fry).zone,1);
});
test('7.2 save moves cooking fries, but leaves the plated batch with its order',()=>{
  const g=K.start(),[first,second]=g.orders;
  delete g.baskets;
  first.accepted=second.accepted=g.started=true;
  g.clock=28;
  Object.assign(first.fry,{stage:1,raised:true,slot:1,type:'wedge',time:13});
  Object.assign(second.fry,{stage:2,type:'curly',time:28,sauce:'mayo',strokes:[[[10,20]]]});
  K.restore(g);
  assert.equal(first.fry.stage,0);
  assert.equal(second.fry.type,'curly');
  assert.equal(g.baskets[0],null);
  K.advance(g,5);
  assert.equal(K.fryHeat(g,g.baskets[1]).time,13);
  K.act(g,'lower',1);K.advance(g,20);K.act(g,'lift',1);
  assert.equal(first.fry.time,33);
  assert.equal(second.fry.sauce,'mayo');
});
test('Wrong sandwich, wrong fries, missing topping and wrong topping are scored on delivery',()=>{
  for(const mistake of ['sandwich','fries','missing','sauce']){
    const g=K.start(),o=g.orders[0],{act,wait,build}=play(g);
    act('accept');build();
    if(mistake==='sandwich')o.made[1]='cheddar';
    act('grill');wait(18);act('grill');wait(18);act('takeOff');act('cut',50);
    act('fry',mistake==='fries'?'curly':'plain');wait(K.fryHeat(g,g.baskets[0]).target);act('lift');
    if(mistake!=='missing'){
      act('sauce',mistake==='sauce'?'mayo':'ketchup');act('draw',[[10,20],[90,20],[10,75],[90,75]]);
    }
    assert.equal(K.ready(g,o),true);
    act('serve');
    assert.equal(o.result.mismatch,mistake==='missing'?'sauce':mistake);
    assert.ok(o.result.total<80&&o.result.tip<20);
    assert.equal(g.fans[o.who],0);
  }
});
test('7.3 save moves hot and cut sandwiches once, leaving finished plates intact',()=>{
  const g=K.start(),[hot,cut,served]=g.orders;
  delete g.grill;delete g.rack;delete g.toastNo;
  for(const o of [hot,cut,served]){
    o.accepted=o.closed=true;o.made=o.layers.slice();
    o.offsets=o.made.map(()=>({x:0,y:0}));
    o.pan={stage:3,start:0,times:[18,17],cut:49};
  }
  g.clock=33;g.started=true;g.selected=cut.id;
  hot.pan={stage:2,slot:3,start:18,times:[18],cut:null};
  served.result={total:85};
  K.restore(g);K.restore(g);
  assert.equal(g.grill.length,1);
  assert.equal(g.grill[0].pan.slot,3);
  assert.equal(K.heat(g,g.grill[0]).time,15);
  assert.equal(g.rack.length,1);
  assert.equal(K.picked(g).pan.cut,49);
  assert.deepEqual(K.picked(g).made,cut.layers);
  assert.deepEqual(served.made,served.layers);
  assert.ok(!hot.closed&&!cut.closed);
});
test('Changing tickets never moves a toast. Serving evaluates the chosen toast against the receiving customer',()=>{
  const g=K.start(),{act,wait,build}=play(g);
  act('accept');build();act('grill',{slot:3});
  build();act('cookLevel',0);act('grill',{slot:1});
  assert.equal(K.active(g).length,1);
  wait(12);act('grill',{id:2});wait(6);act('grill',{id:1});wait(6);
  act('takeOff',{id:2});act('cut',50);wait(12);act('takeOff',{id:1});act('cut',50);
  act('accept');act('nav',3);act('select',1);act('select',2);
  assert.equal(g.station,3);
  assert.equal(g.pick,1);
  act('pick',2);act('fry','curly');wait(28);act('lift');act('sauce','mayo');act('draw',[[10,20],[90,20],[10,75],[90,75]]);
  act('serve');act('serve');
  const r=g.orders[1].result;
  assert.equal(r.mismatch,'sandwich');assert.equal(r.grill,100);assert.equal(r.fry,100);
  assert.equal(g.orders[1].toastId,2);assert.equal(g.pick,1);assert.equal(g.rack.length,1);
  assert.equal(K.served(g).length,1);
});
test('19 daily additions keep their positions and no customer can request a locked ingredient',()=>{
  const all=K.shelves.flat().filter(Boolean);
  assert.equal(new Set(all).size,38);
  const original=K.shelves.map(row=>row.slice());
  let g=K.start();
  for(let day=1;day<=45;day++){
    const pools=K.shelves.map((_,i)=>K.available(day,i));
    if(day===1)assert.deepEqual(pools.map(a=>a.length),[6,6,7]);
    assert.equal(pools.flat().length,19+Math.min(day-1,19));
    if(day>=2&&day<=20){
      const k=K.newItem(day);
      assert.ok(K.menu[k]&&g.orders[0].layers.includes(k));
      assert.equal(K.unlockDay(k),day);
    }
    for(const o of g.orders){
      assert.ok(pools[0].includes(o.layers[0]));
      assert.ok(pools[1].includes(o.layers[1]));
      for(const k of o.layers.slice(2,-1))assert.ok(pools[2].includes(k));
    }
    assert.deepEqual(K.shelves,original);
    const saved=K.restore(JSON.parse(JSON.stringify(g)));
    assert.deepEqual(K.available(saved.day,0),pools[0]);
    g=K.start(saved);
  }
});
test('Fryer shelf expands from 6 to 12. Recipes, saves and scoring respect the unlock days',()=>{
  const arrivals={2:'cheddarDip',4:'jalapeno',7:'feta',10:'hotDip',14:'crispyOnion',18:'oliveRings'};
  const open=new Set(['ranch','ketchup','mayo','bbq','grated','crumb']);
  assert.equal(new Set(K.sidesShelf).size,12);
  for(let day=1;day<=25;day++){
    const g=K.start({day:day-1}),o=g.orders[0],{act}=play(g);
    assert.equal(K.newSide(day),arrivals[day]);
    if(arrivals[day]){
      open.add(arrivals[day]);
      assert.equal(o.sauce,arrivals[day]);
      assert.ok(o.layers.includes(K.newItem(day)));
    }
    assert.deepEqual(new Set(K.sidesShelf.filter(k=>K.sideOpen(day,k))),open);
    for(const order of g.orders)assert.ok(open.has(order.sauce));
    act('accept');act('fry',o.fries);g.clock+=K.fryHeat(g,g.baskets[0]).target;act('lift');
    for(const k of [...K.sidesShelf,'mustard','plain']){
      act('sauce',k);
      assert.equal(o.fry.sauce===k,open.has(k));
    }
    act('sauce',o.sauce);act('draw',[[10,20],[90,20],[10,70],[90,70]]);
    const saved=K.restore(JSON.parse(JSON.stringify(g)));
    assert.equal(saved.orders[0].fry.sauce,o.sauce);
    assert.equal(K.score(saved,saved.orders[0]).fry,100);
    act('sauce',o.sauce==='grated'?'ranch':'grated');act('draw',[[10,20],[90,20],[10,70],[90,70]]);
    assert.equal(K.score(g,o).fry,75);
  }
});
test('Grill meter reads the two physical faces, with the outside hand driven by total time',()=>{
  for(const quick of [false,true])for(const precision of [false,true]){
    const g=K.start();
    g.quick=quick;
    if(precision)g.perks.push(1);
    const {act,build}=play(g);
    act('accept');build();act('grill');
    const t=g.grill[0],read=()=>K.grillDial(g,t);
    const x=quick?0.45:1;
    assert.deepEqual(read(),{top:'raw',bottom:'raw',ring:'raw',angle:0});
    g.clock=18*x;
    const first=read();
    assert.equal(first.bottom,'medium');
    assert.equal(first.ring,'light');
    act('grill',{id:t.id});
    assert.deepEqual(read(),{...first,bottom:'raw',top:'medium'});
    g.clock=30*x;
    const second=read();
    assert.equal(second.bottom,'light');
    assert.ok(second.angle>first.angle);
    for(let i=0;i<6;i++){
      act('grill',{id:t.id});
      assert.equal(read().top,i%2?'medium':'light');
      assert.equal(read().angle,second.angle);
    }
    g.clock=36*x;
    assert.deepEqual(read(),{top:'medium',bottom:'medium',ring:'medium',angle:180});
    const restored=K.restore(structuredClone(g));
    assert.deepEqual(K.grillDial(restored,restored.grill[0]),read());
  }
});
test('Dial colours and hand positions are the same across tickets, including quick mode',()=>{
  for(const quick of [false,true])for(const level of [0,1,2]){
    const g=K.start();
    g.quick=quick;
    const t={level,pan:{stage:1,start:0,times:[]}};
    const scale=quick?0.45:1;
    let last=-1;
    for(let i=0;i<65;i++){
      t.pan.times[1]=g.clock=i*.5*scale;
      const d=K.grillDial(g,t);
      assert.ok(d.angle>=last&&d.angle<360);
      last=d.angle;
    }
    for(const [value,band,angle] of [[12,'light',90],[18,'medium',180],[23,'dark',270]]){
      t.pan.times[1]=g.clock=value*scale;
      assert.deepEqual(K.grillDial(g,t),{top:band,bottom:band,ring:band,angle});
    }
    g.clock=K.heat(g,t).burning+1;
    assert.equal(K.grillDial(g,t).bottom,'burnt');
    assert.equal(K.grillDial(g,t).top,'dark');
  }
});
