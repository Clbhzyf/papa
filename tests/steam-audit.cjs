'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto');
// Run from the project root. This only checks the local package, not rights or Steam ownership.
const read=p=>fs.readFileSync(p);
const sha=data=>crypto.createHash('sha256').update(data).digest('hex').toUpperCase();
const list=JSON.parse(read('steam/windows.files.json').toString().replace(/^\uFEFF/,''));
const dir='steam/windows/';
for(const file of list)assert.equal(sha(read(dir+file.Name.replaceAll('\\','/'))),file.Hash,file.Name);
assert.match(read('steam/steam-pipe.vdf.in').toString(),/^\s*"FileExclusion"\s+"debug\.log"\s*$/m);
const payload=fs.readdirSync(dir,{recursive:true}).filter(f=>f.toLowerCase()!=='debug.log'&&fs.statSync(dir+f).isFile());
assert.deepEqual(payload.sort(),list.map(x=>require('node:path').normalize(x.Name.replaceAll('\\','/'))).sort());
const bytes=read(dir+'resources/app.asar'),base=8+bytes.readUInt32LE(4);
const root=JSON.parse(bytes.toString('utf8',16,16+bytes.readUInt32LE(12)));
let contents={};
function visit(entries,prefix=''){
  for(const [part,node] of Object.entries(entries)){
    if(node.files)visit(node.files,prefix+part+'/');
    else{
      assert(!node.unpacked&&!node.link);
      const offset=base+Number(node.offset),chunk=bytes.subarray(offset,offset+node.size);
      assert.equal(chunk.length,node.size);
      if(node.integrity)assert.equal(sha(chunk),node.integrity.hash.toUpperCase());
      contents[prefix+part]=chunk;
    }
  }
}
visit(root.files);
const source=JSON.parse(read('paket.json'));
const expected=['main.cjs','preload.cjs','files.json','package.json',...[...source,'pc.js','pc.css'].map(f=>'game/'+f)];
assert.deepEqual(Object.keys(contents).sort(),expected.sort());
for(const f of ['main.cjs','preload.cjs','pc.css','pc.js']){
  const entry=f.startsWith('pc.')?'game/'+f:f;
  assert.ok(contents[entry].equals(read('steam/desktop/'+f)),f);
}
for(const f of source)if(!['tour.js','index.html'].includes(f))assert.ok(contents['game/'+f].equals(read(f)),f);
for(const [f,chunk] of Object.entries(contents))if(/\.(?:js|cjs|html|css|svg|json)$/.test(f)&&f!=='game/sound-bank.js')assert.doesNotMatch(chunk.toString(),/cheeseria|flipline|papa.s|steam_appid\.txt|Video Project/i,f);
const archive=contents['game/sound-bank.js'].toString().trim();
const bank=JSON.parse(archive.match(/^const PierSamples=(.*);$/)[1]),samples=JSON.parse(read('docs/ses-kaynaklari.json')).samples;
assert.deepEqual(samples.map(s=>s.name).sort(),Object.keys(bank).sort());
for(const s of samples)assert.equal(sha(Buffer.from(bank[s.name],'base64')),s.sha256,s.name);
console.log({steam:list.length,inside:Object.keys(contents).length,audio:samples.length,iconHash:sha(contents['game/assets/icon-512.png']),ASAR:sha(bytes),exe:list.find(x=>x.Name.endsWith('.exe')).Hash});
