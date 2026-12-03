/* Static, dependency-free integrity checks. Run: node scripts/check-portfolio.cjs */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const context={window:{}};
vm.runInNewContext(read('entries.js'),context);
vm.runInNewContext(read('assets/projects.js'),context);
const entries=context.window.ISABEL_ENTRIES,projects=context.window.ISABEL_PROJECTS;
assert.equal(Object.keys(entries).length,30);
assert.equal(projects.length,30);
assert.deepEqual(JSON.parse(read('entries/entries.json')),JSON.parse(JSON.stringify(entries)));
const resolve=(from,url)=>{
 if(!url||/^(https?:|data:|blob:|mailto:|#|%23)/.test(url)||url.includes('${'))return null;
 const clean=url.split(/[?#]/)[0];if(!clean)return null;
 assert(!clean.startsWith('/'),'Root-absolute link is not portable: '+from+' '+clean);
 const target=path.resolve(root,path.dirname(from),decodeURIComponent(clean));
 assert(target.startsWith(root+path.sep)||target===root,'Link escapes portfolio: '+from+' '+clean);
 assert(fs.existsSync(target),'Missing asset: '+from+' '+clean);return target;
};
for(let i=1;i<=30;i++){
 const e=entries[i],p=projects[i-1];assert.equal(p.day,i);assert.equal(p.title,e.title);assert(e.title);
 assert(/^entries\/day-\d+[a-z-]*\.(png|jpe?g|webp|gif)$/.test(e.imagePath),'Day '+i+' preview');resolve('index.html',e.imagePath);
 if(i>1){assert.equal(e.link,p.path);const page=read(p.path+'index.html');assert(page.includes('project-navigation.js'),'Missing navigation for '+i);resolve('index.html',p.path+'index.html')}
}
const walk=dir=>fs.readdirSync(path.join(root,dir),{withFileTypes:true}).flatMap(x=>x.name==='.git'?[]:x.isDirectory()?walk(path.join(dir,x.name)):[path.join(dir,x.name)]);
let documents=0;
for(const p of walk('')){
 if(p.endsWith('.html')){
  const s=read(p);documents++;
  for(const m of s.matchAll(/\b(?:href|src|poster)=["']([^"']+)["']/g))resolve(p,m[1]);
  for(const m of s.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g))if(m[2].trim()&&!m[1].includes('module'))new vm.Script(m[2],{filename:p});
 }
 if(p.endsWith('.css'))for(const m of read(p).matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)/g))resolve(p,m[1]);
}
for(const p of ['assets/portfolio.js','assets/project-navigation.js','assets/projects.js','refined/refined.js'])new vm.Script(read(p),{filename:p});
const main=read('assets/portfolio.js');assert(!/localStorage|indexedDB|storePhoto|openDay\(i,edit|#editor|#export|#backup/.test(main),'Portfolio must not depend on browser-saved content');
const html=read('index.html');assert(!/id="(?:edit|editor|import|export|backup|about)"/.test(html));assert(html.includes('refined/'));
const refined=JSON.parse(read('refined/projects.json'));assert.equal(refined.length,5);assert.equal(new Set(refined.map(p=>p.id)).size,5);
for(const p of refined){assert(p.id);assert(p.originalDay===null||(Number.isInteger(p.originalDay)&&p.originalDay>=1&&p.originalDay<=30));for(const field of ['title','description','experience','changes','source'])assert(field in p);assert(Array.isArray(p.media));}
const photos=JSON.parse(read('day-16-photo-collage/quilt.json'));assert.equal(photos.length,58);for(const p of photos){resolve('day-16-photo-collage/index.html',p.src);resolve('day-16-photo-collage/index.html',p.full)}
assert(fs.existsSync(path.join(root,'.nojekyll')));
console.log(`PASS: 30 entries, 30 previews, local day routes, ${documents} HTML documents and their assets, five refined slots, 58 local photos, JavaScript syntax, and no portfolio storage dependency.`);
