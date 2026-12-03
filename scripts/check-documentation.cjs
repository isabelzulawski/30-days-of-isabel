/* Check the archival map without claiming missing native files are complete. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const entries=JSON.parse(read('entries/entries.json')),refined=JSON.parse(read('refined/projects.json'));
const required=['What it is','How it works','Try it','Code and assets','Run locally','Requirements, sources and limits'];
const files=['README.md','SUBMISSION.md','docs/README.md','refined/README.md','refined/isabel-fm/README.md','refined/art-class/README.md','refined/photo-quilt/README.md','refined/silicon-as-art/README.md','sound-lab/README.md'];
for(let day=1;day<=30;day++){
 const doc=`docs/days/day-${String(day).padStart(2,'0')}.md`,s=read(doc);files.push(doc);
 assert(s.startsWith(`# Day ${String(day).padStart(2,'0')} — ${entries[day].title}`),`Wrong title/day: ${doc}`);
 for(const heading of required)assert(s.includes('## '+heading),`Missing ${heading}: ${doc}`);
 assert(s.includes('https://isabelzulawski.github.io/30-days-of-isabel/'),'Missing hosting link: '+doc);
 if(day>1){const r=entries[day].link+'README.md';files.push(r);assert(read(r).includes(`../docs/days/day-${String(day).padStart(2,'0')}.md`),'Missing folder documentation link: '+r);}
 assert(read('docs/README.md').includes(`days/day-${String(day).padStart(2,'0')}.md`),'Missing index day '+day);
}
assert.equal(fs.readdirSync(path.join(root,'docs/days')).filter(p=>/^day-\d\d\.md$/.test(p)).length,30);
assert.equal(refined.length,5);assert(refined.every(p=>p.title&&p.changes&&p.source),'Final selection undocumented');
for(const p of refined)assert(read('SUBMISSION.md').includes(p.experience==='index.html'?'assets/portfolio.js':p.experience),'Missing final source '+p.id);
for(const file of new Set(files)){
 const s=read(file);
 assert(!s.includes('dist/index.html'),'Stale dist path: '+file);
 for(const m of s.matchAll(/\]\(([^\n)]+)\)/g)){
  let url=m[1];if(/^(?:https?:|mailto:|#)/.test(url))continue;
  url=url.split(/[?#]/)[0];if(!url)continue;
  const target=path.resolve(root,path.dirname(file),decodeURIComponent(url));
  assert(target.startsWith(root+path.sep)||target===root,'Link escapes repository: '+file);
  assert(fs.existsSync(target),'Broken Markdown link: '+file+' -> '+url);
 }
}
const submission=read('SUBMISSION.md');assert(submission.includes('NDA'));assert(submission.includes('matching latest water-only'));assert(submission.includes('not included'));
console.log(`PASS: all 30 day documents, folder README links, five final selections, archive caveats and ${new Set(files).size} Markdown files checked.`);
