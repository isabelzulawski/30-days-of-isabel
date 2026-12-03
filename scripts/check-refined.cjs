/* Render the reusable template with empty, selected, and invalid project data. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'..'),script=fs.readFileSync(path.join(root,'refined/refined.js'),'utf8');
class Element{constructor(tag){this.tagName=tag;this.children=[];this.attributes={};this.textContent=''}append(...nodes){this.children.push(...nodes)}setAttribute(k,v){this.attributes[k]=v}}
async function render(data,query,detail=true){const output=new Element('div');const document={title:'',body:{hasAttribute:()=>detail},querySelector:selector=>selector==='#refined-content'?output:null,createElement:t=>new Element(t)};await vm.runInNewContext(script,{document,location:{href:'https://example.test/portfolio/refined/project.html?'+query,origin:'https://example.test',search:'?'+query},URL,URLSearchParams,fetch:async()=>({ok:true,json:async()=>data}),window:{ISABEL_PROJECTS:[{day:15,path:'day-15-shelf-cat/'}]}});return output}
const flatten=node=>[node,...node.children.flatMap(flatten)];
(async()=>{
 const projects=JSON.parse(fs.readFileSync(path.join(root,'refined/projects.json')));
 const empty=projects.map((p,i)=>i===0?{...p,title:null,originalDay:null,description:null,experience:null,media:[],changes:null,source:null}:p);
 let tree=flatten(await render(empty,'project='+empty[0].id));
 assert(tree.some(n=>n.textContent==='Project not yet selected'));assert(!tree.some(n=>n.tagName==='iframe'));
 assert(!tree.some(n=>n.textContent==='original experiment ↗'));assert(tree.some(n=>n.textContent==='next selection →'));
 const fixture={...projects[0],title:'shelf cat',originalDay:15,description:'Fixture description',experience:'day-15-shelf-cat/',embed:true,media:[{type:'image',src:'entries/day-15-shelf-cat.jpeg',alt:'Cat fixture'},{type:'video',src:'day-29-knicks/video.mp4',caption:'Video fixture'}],changes:['Fixture note'],source:'https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-15-shelf-cat'};
 tree=flatten(await render([fixture],'project=selection-01'));
 assert(tree.some(n=>n.tagName==='iframe'&&n.src==='https://example.test/portfolio/day-15-shelf-cat/'));
 assert(tree.some(n=>n.tagName==='img'&&n.alt==='Cat fixture'));assert(tree.some(n=>n.tagName==='video'&&n.controls));
 assert(tree.some(n=>n.textContent==='Fixture note'));assert(tree.some(n=>n.textContent==='original experiment ↗'));assert(tree.some(n=>n.textContent==='source code ↗'));
 tree=flatten(await render([{...fixture,experience:'javascript:alert(1)',source:'javascript:alert(1)',media:[]}],'project=selection-01'));
 assert(!tree.some(n=>n.tagName==='iframe'||n.href?.startsWith('javascript:')));
 tree=flatten(await render(projects,'project=missing'));assert(tree.some(n=>n.textContent==='This project could not be found.'));
 tree=flatten(await render(projects,'',false));assert.equal(tree.filter(n=>n.className==='selection').length,6);
 console.log('PASS: refined listing, placeholders, populated demo/media/notes/original/source links, unsafe URLs, and unknown project.');
})().catch(e=>{console.error(e);process.exitCode=1});
