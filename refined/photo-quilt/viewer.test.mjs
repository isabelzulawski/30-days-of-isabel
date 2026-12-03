import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

test('actual viewer handlers preserve a touched photo across frames, cancellation and rapid navigation',async()=>{
 const originals=new Map();
 const replace=(key,value)=>{originals.set(key,globalThis[key]);globalThis[key]=value;};
 class Element{
  constructor(){this.events={};this.style={};this.value='1';this.clientWidth=1000;this.clientHeight=600;this.classList={add(){},remove(){}};}
  addEventListener(type,fn){(this.events[type]??=[]).push(fn);}
  fire(type,e={}){for(const fn of this.events[type]||[])fn({preventDefault(){},...e});}
  setAttribute(){}focus(){}setPointerCapture(id){this.capture=id;}hasPointerCapture(id){return this.capture===id;}releasePointerCapture(){this.capture=null;}
  getBoundingClientRect(){return{left:0,top:0};}
  showModal(){this.open=true;}close(){this.open=false;this.fire('close');}
 }
 const ids=['quilt','status','loading','photo-view','large-photo','play','speed','rate','counter','photo-name','photo-loading','close','previous','next'];
 const elements=Object.fromEntries(ids.map(id=>[id,new Element()]));
 const canvas=new Element();let rendered=[],frame;
 const ctx={setTransform(){},fillRect(){},save(){},restore(){},strokeRect(){},drawImage(image){rendered.push(image.src);}};
 canvas.getContext=()=>ctx;elements.quilt.querySelector=()=>canvas;
 const doc=new Element();doc.querySelector=s=>elements[s.slice(1)];
 const manifest=JSON.parse(await readFile(new URL('../../day-16-photo-collage/quilt.json',import.meta.url)));
 class Photo{constructor(){this.complete=true;this.naturalWidth=1000;this.naturalHeight=700;}set src(value){this._src=value;if(value)queueMicrotask(()=>this.onload?.());}get src(){return this._src;}}
 try{
  replace('document',doc);replace('window',new Element());replace('matchMedia',()=>({matches:false,addEventListener(){}}));replace('devicePixelRatio',1);
  replace('Image',Photo);replace('ResizeObserver',class{observe(){}});replace('requestAnimationFrame',fn=>{frame=fn;return 1;});
  replace('fetch',async()=>({ok:true,json:async()=>manifest}));
  await import('./viewer.mjs?integration');await new Promise(resolve=>setImmediate(resolve));
  rendered=[];frame(0);assert.equal(rendered.length,58);const expected=rendered[0];
  const pointer={pointerId:7,isPrimary:true,button:0,pointerType:'touch',clientX:10,clientY:10};
  canvas.fire('pointerdown',pointer);
  for(let t=60;t<4000;t+=60)frame(t);
  canvas.fire('pointerup',pointer);
  assert.equal(elements['photo-view'].open,true);
  assert.equal(elements['large-photo'].src,expected,'touch opens the photo visible at press, despite elapsed animation frames');
  const chosen=elements.counter.textContent;
  elements.next.fire('click');elements.next.fire('click');elements.previous.fire('click');await new Promise(resolve=>setImmediate(resolve));
  const n=Number(chosen.split(' / ')[0]);assert.equal(elements.counter.textContent,`${n===58?1:n+1} / 58`);
  elements.close.fire('click');assert.equal(elements['photo-view'].open,false);
  // A cancelled touch and a drag must not select anything.
  canvas.fire('pointerdown',pointer);canvas.fire('pointercancel',pointer);canvas.fire('pointerup',pointer);assert.equal(elements['photo-view'].open,false);
  canvas.fire('pointerdown',pointer);canvas.fire('pointerup',{...pointer,clientX:70});assert.equal(elements['photo-view'].open,false);
  // Pointer identity prevents a second finger from releasing the primary selection.
  canvas.fire('pointerdown',pointer);canvas.fire('pointerup',{...pointer,pointerId:8});assert.equal(elements['photo-view'].open,false);
  canvas.fire('pointerup',pointer);assert.equal(elements['photo-view'].open,true);
  elements.close.fire('click');elements.play.fire('click');assert.equal(elements.play.textContent,'Play');elements.play.fire('click');assert.equal(elements.play.textContent,'Pause');
 }finally{for(const [key,value] of originals){if(value===undefined)delete globalThis[key];else globalThis[key]=value;}}
});
