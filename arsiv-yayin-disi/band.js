'use strict';
const Band=(()=>{
 const hair=['#f6e980','#281810','#b93318','#583425','#df9224','#241e24'];
 const skin=['#ffd5ad','#935334','#da8647','#f2a168','#673424'];
 const shirts=['#212027','#ffd026','#db1b19','#379ec4','#922598','#00a387'];
 const people=[[1,1,1,1],[3,0,2,2],[2,0,3,3],[5,4,4,0],[4,3,5,1],[0,2,0,2]];
 const p=(d,c,b='#361e17',w=2.4)=>`<path d="${d}" fill="${c}" stroke="${b}" stroke-width="${w}"/>`;
 const e=(x,y,a,b,c,s='none',w=2)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
 const tips=`<g class="writing">${p('M115 184L150 169L168 188L134 204Z','#faf4dd')+p('M125 119L133 118L142 179L139 187L134 181Z','#ffbf15')+p('M125 119L133 118L134 129L126 130Z','#f36e78')}</g>`;
 function actor(id,pose='',back=false){
   const [h,s,c,style]=Array.isArray(id)?id:people[id],H=hair[h],S=skin[s],C=shirts[c];
   const chef=Array.isArray(id),long=style===1||style===3;
   const hairline=style===0?'M61 51Q46 48 50 43L58 39Q45 28 53 18L62 26Q55 7 69 9L80 19Q82 1 92 7L103 17Q118 7 124 17L131 28L146 31L136 39L142 66L129 74L121 45Q114 38 109 28Q95 43 61 51Z':long?'M56 65Q35 26 71 17Q113 -7 138 36L137 73Q122 55 114 31Q77 53 56 44Z':'M55 63L47 33L68 37L80 14L91 28L113 13L112 25L136 27L129 69L120 43L105 51L106 40L78 52L80 40Z';
   let locks=long?p('M58 45Q35 143 15 133Q37 163 72 138L104 132Q141 169 169 137Q142 137 140 77L124 32Z',H)+p('M54 90Q48 133 28 137M133 85Q135 130 156 138','none','#ffffff26',4):'';
   const cap=style===2?p('M53 38Q70 -14 124 15Q148 23 140 56L119 46Q83 41 53 38','#da241f')+p('M116 45Q43 55 28 41Q48 29 103 35Z','#2755a5')+e(81,24,9,9,'#ffe254','#562920'):long?p('M46 50Q54 10 94 14Q139 18 141 75Q130 24 92 23Q61 23 46 50','#ed4b14'):'';
   const gaze=`<g class="gaze">${[73,95].map(x=>e(x,66,8,11,'#412218')+e(x,66,4,7,S)).join('')}</g>`;
   const face=back?'':p('M61 51q8 -11 17 -4M88 44q8 -8 15 2','none','#4d2b1e',3)+gaze+`<g class="mouth">${p('M69 83Q92 93 113 75Q99 113 69 83Z','#622e25')+p('M73 85Q90 91 109 79Q102 90 89 91Z','white','none')}</g><g class="sad">${p('M70 91Q88 78 105 92','none','#491e16',4)}</g>`;
   const skull=`<g class="sk">${e(95,62,44,46,S,'#4e3021',2.5)+p('M115 25Q157 73 98 107Q139 106 139 61Z','#54180424','none')+face+(back?e(95,56,46,49,H,'#40221b')+p(hairline,H,'#422812',1.6)+p('M59 61Q73 83 112 92M77 64Q94 79 118 81M102 55Q124 71 130 69','none','#4b2d1533',5):p(hairline,H))+p('M69 33Q78 30 99 24M113 26Q125 31 128 40','none','#ffffff54',4)+cap}</g>`;
   const leg=(x,near)=>`<g class="boot ${near?'front':''}" style="transform-origin:${x}px 229px">${p('M'+x+' 228l-8 49','none','#291821',16)+p('M'+x+' 225l-8 49','none',S,10)}<g transform="translate(${x-32} 270)">${p('M4 27Q-9 21 6 8Q22 -4 37 5Q52 13 45 27Q23 35 4 27Z','#543529')+p('M1 23Q18 30 46 20L46 28Q25 35 3 28Z','#29242a')+p('M5 15L18 9','none','#fff5cf60',4)}</g></g>`;
   const arm=near=>{
     const x=near?121:66;
     return `<g class="limb ${near?'front':''}" transform="translate(${x} 136)"><g class="sw"><path d="M0 0L10 40" stroke="#321a14" stroke-width="14"/><path d="M0 0L10 40" stroke="${S}" stroke-width="10"/>${p('M-12 1L11 -7L17 16L-6 24Z',C)+p('M-6 16L14 9','none','#ffb719',4)}<g transform="translate(10 40)"><g class="lower"><path d="M0 0L-9 39" stroke="#352016" stroke-width="14"/><path d="M0 -1L-9 39" stroke="${S}" stroke-width="10"/>${p('M-15 36Q-32 39 -20 46Q-23 57 -14 54Q-8 60 -4 53Q7 56 4 47Q14 36 -4 37Z',S)}</g></g></g></g>`
   }
   let body=p('M71 128L94 100L118 127L134 222Q94 246 50 222Z',C)+p('M59 195Q99 211 130 193L135 233Q92 250 47 233Z',chef?'#f0a513':c===1?'#af4522':'#254763')+p('M70 132L93 144L115 132M51 220Q95 235 134 219','none','#ffffff6e',4);
   if(chef)body+=p('M88 115L68 127L58 213Q90 234 130 211L116 128L102 117L96 148Z','#24242b')+p('M114 153A20 20 0 1 1 84 151L95 168Z','#f7ae14')+p('M61 198L78 203M113 203L127 198','none','#535059',3);
   else if(c===1)body+=p('M69 125L77 123L127 184L130 199L63 157Z M55 185L60 169L83 198L70 199Z','white','none')+e(94,158,13,13,'#ffbd0a','#412222')+p('M81 154h27l-4 7h-6l-4 -6l-3 6h-7Z','#2b2324');
   return `<svg viewBox="0 0 190 310" class="puppet ${pose} ${back?'back':''}" stroke-linejoin="round" stroke-linecap="round" overflow="visible">${e(84,298,69,10,'#0004')}<g class="bounce">${leg(112,false)+leg(75,true)}<g class="upper">${locks+arm(false)+body+p('M88 99L87 119L96 127L102 116L101 98Z',S)+skull+(back?tips:'')+arm(true)}</g></g></svg>`
 }
 return {actor,hair,skin,shirts};
})();
