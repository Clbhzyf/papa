'use strict';
// Run via build.ps1. Read only the validated web payload and the PC shell.
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const {createRequire}=require('node:module');
const [root,work,output,tools]=process.argv.slice(2);
const dep=createRequire(path.join(tools,'package.json'));
const {createPackage,listPackage,extractFile}=dep('@electron/asar');
const {NtExecutable,NtExecutableResource}=dep('pe-library');
const {Resource,Data}=dep('resedit');
const app=path.join(work,'app'),game=path.join(app,'game');
const read=f=>fs.readFileSync(f,'utf8');
function replace(str,from,to){
  assert.equal(str.split(from).length,2,'Check source marker '+from);
  return str.replace(from,()=>to);
}
function stage(){
  const files=JSON.parse(read(path.join(root,'paket.json')));
  fs.mkdirSync(path.join(game,'assets'),{recursive:true});
  for(const f of files){
    assert.ok(/^(?:assets\/)?[\w.-]+$/.test(f)&&!f.includes('..'));
    fs.copyFileSync(path.join(root,f),path.join(game,f));
  }
  const desktop=path.join(root,'steam','desktop');
  for(const f of ['main.cjs','preload.cjs'])fs.copyFileSync(path.join(desktop,f),path.join(app,f));
  for(const f of ['pc.js','pc.css']){
    fs.copyFileSync(path.join(desktop,f),path.join(game,f));files.push(f);
  }
  const entry=path.join(game,'index.html'),render=path.join(game,'tour.js');
  let html=replace(read(entry),'</head>','<link rel="stylesheet" href="pc.css">\n</head>');
  html=replace(html,'</body>','<script src="pc.js"></script>\n</body>');
  fs.writeFileSync(entry,html);
  const controls='<div class="pcWindow"><button type="button" data-window="screen"><span class="enterLabel">Tam ekran</span><span class="leaveLabel">Pencere</span><kbd>F11</kbd></button><button type="button" class="exitGame" data-window="exit">Çıkış</button></div>';
  let js=replace(read(render),'<div class="cover">','<div class="cover">'+controls);
  const replay="control('replay','Hikâyeye dön')}";
  js=replace(js,replay,replay+'<p class="pcKeys">1–4 İstasyon seç &nbsp; · &nbsp; Esc Mola &nbsp; · &nbsp; M Ses</p>'+controls);
  js=js.replaceAll('dokunup','tıklayıp').replaceAll('Dokunup','Tıklayıp')
    .replaceAll('dokun','tıkla').replaceAll('Parmağını','Fareyi');
  fs.writeFileSync(render,js);
  fs.writeFileSync(path.join(app,'files.json'),JSON.stringify(files));
  fs.writeFileSync(path.join(app,'package.json'),JSON.stringify({name:'tost-iskelesi',productName:'Tost Iskelesi',version:'7.16.0',main:'main.cjs'}));
  return files;
}
function brand(){
  const source=path.join(output,'electron.exe');
  const exe=NtExecutable.from(fs.readFileSync(source),{ignoreCert:true});
  const res=NtExecutableResource.from(exe);
  const png=fs.readFileSync(path.join(game,'assets','icon-192.png'));
  assert.equal(png.readUInt32BE(16),192);
  const h=Buffer.alloc(22);
  h.writeUInt16LE(1,2);h.writeUInt16LE(1,4);h[6]=h[7]=192;
  h.writeUInt16LE(1,10);h.writeUInt16LE(32,12);h.writeUInt32LE(png.length,14);h.writeUInt32LE(22,18);
  const ico=Buffer.concat([h,png]);
  const icons=Data.IconFile.from(ico).icons.map(icon=>icon.data);
  const groups=Resource.IconGroupEntry.fromEntries(res.entries);
  assert.ok(groups.length);
  for(const entry of groups)Resource.IconGroupEntry.replaceIconsForResource(res.entries,entry.id,entry.lang,icons);
  const versions=Resource.VersionInfo.fromEntries(res.entries);
  assert.ok(versions.length);
  for(const info of versions){
    info.setFileVersion(7,16,0,0,1033);info.setProductVersion(7,16,0,0,1033);
    info.setStringValues({lang:1033,codepage:1200},{
      ProductName:'Tost İskelesi',FileDescription:'Tost İskelesi',InternalName:'TostIskelesi',
      OriginalFilename:'TostIskelesi.exe',CompanyName:'',LegalCopyright:''
    });
    info.outputToResourceEntries(res.entries);
  }
  res.outputResource(exe);
  fs.writeFileSync(path.join(output,'TostIskelesi.exe'),Buffer.from(exe.generate()));
  fs.unlinkSync(source);
}
(async()=>{
  const files=stage();
  brand();
  const dest=path.join(output,'resources','app.asar');
  await createPackage(app,dest);
  const expected=['main.cjs','preload.cjs','files.json','package.json',...files.map(f=>'game/'+f)];
  const actual=listPackage(dest).map(x=>x.replaceAll('\\','/').replace(/^\//,'')).filter(x=>x!=='game'&&x!=='game/assets');
  assert.deepEqual(actual.sort(),expected.sort());
  for(const f of expected)assert.ok(extractFile(dest,path.normalize(f)).equals(fs.readFileSync(path.join(app,f))),f);
  console.log('Verified '+expected.length+' ASAR entries');
})().catch(err=>{console.error(err);process.exitCode=1});
