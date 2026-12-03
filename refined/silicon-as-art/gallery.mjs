import {paletteFromImage,createPaletteCache} from './palette.mjs';
const $=s=>document.querySelector(s),gallery=$('#gallery'),viewer=$('#viewer'),palette=$('#palette'),message=$('#palette-message'),copyStatus=$('#copy-status'),fallback=$('#copy-fallback');
let items=[],current=0,generation=0,copyTimer;
const number=i=>String(i+1).padStart(3,'0');
const getPalette=createPaletteCache(src=>new Promise((resolve,reject)=>{
 const image=new Image();image.onload=()=>requestAnimationFrame(()=>{try{resolve(paletteFromImage(image));}catch(e){reject(e);}});image.onerror=()=>reject(Error('Image unavailable'));image.src=src;
}));
async function copyColor(color,button,ticket){
 try{
  if(!navigator.clipboard?.writeText)throw Error('Clipboard unavailable');
  await navigator.clipboard.writeText(color);
  if(ticket!==generation||!viewer.open)return;
  copyStatus.textContent='COPIED '+color;
 }catch{
  if(ticket!==generation||!viewer.open)return;
  fallback.hidden=false;fallback.value=color;fallback.focus();fallback.select();
  copyStatus.textContent='SELECTED HEX — COPY MANUALLY';
 }
 clearTimeout(copyTimer);copyTimer=setTimeout(()=>{if(ticket===generation)copyStatus.textContent='SELECT A SWATCH TO COPY';},2200);
}
async function show(i){
 if(!items.length)return;
 current=(i+items.length)%items.length;const x=items[current],ticket=++generation;
 clearTimeout(copyTimer);palette.replaceChildren();fallback.hidden=true;message.textContent='Extracting colors…';copyStatus.textContent='SELECT A SWATCH TO COPY';
 $('#large').src=x.image;$('#large').alt=x.title+' integrated circuit die';
 $('#label').textContent=number(current)+' / '+x.title;$('#source').href=x.source;
 if(!viewer.open)viewer.showModal();document.body.style.overflow='hidden';
 try{
  const colors=await getPalette(x.image);
  if(ticket!==generation||!viewer.open)return;
  message.textContent=colors.length?'':'No visible colors could be extracted.';
  for(const color of colors){
   const button=document.createElement('button');button.type='button';button.className='swatch';button.setAttribute('aria-label','Copy '+color);
   const swatch=document.createElement('span');swatch.className='swatch-color';swatch.style.backgroundColor=color;swatch.setAttribute('aria-hidden','true');
   const code=document.createElement('code');code.textContent=color;button.append(swatch,code);button.onclick=()=>copyColor(color,button,ticket);palette.append(button);
  }
 }catch{if(ticket===generation&&viewer.open)message.textContent='Palette unavailable. You can still explore the photograph and its source.';}
}
viewer.addEventListener('close',()=>{generation++;clearTimeout(copyTimer);document.body.style.overflow='';});
$('.close').onclick=()=>viewer.close();$('.prev').onclick=()=>show(current-1);$('.next').onclick=()=>show(current+1);
viewer.addEventListener('keydown',e=>{if(e.target===fallback)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(current+(e.key==='ArrowRight'?1:-1));}});
for(const [id,dense] of [['galleryMode',false],['indexMode',true]])$('#'+id).onclick=()=>{gallery.classList.toggle('dense',dense);for(const x of ['galleryMode','indexMode']){$('#'+x).classList.toggle('active',x===id);$('#'+x).setAttribute('aria-pressed',String(x===id));}};
async function initialize(){
 try{
  const manifest=new URL('../../day-25-art-of-engineering/images.json',import.meta.url),r=await fetch(manifest);if(!r.ok)throw Error('Manifest unavailable');
  items=(await r.json()).map(x=>({...x,image:new URL(x.image,manifest).href}));
  $('#total').textContent=items.length+' WORKS';
  items.forEach((x,i)=>{
   const b=document.createElement('button');b.className='piece';b.setAttribute('aria-label','Enlarge '+x.title);
   const f=document.createElement('span');f.className='frame';const img=document.createElement('img');img.src=x.image;img.alt=x.title+' integrated circuit die';img.loading=i<6?'eager':'lazy';f.append(img);
   const cap=document.createElement('span');cap.className='caption';const n=document.createElement('span');n.textContent=number(i);const name=document.createElement('span');name.textContent=x.title;cap.append(n,name);b.append(f,cap);b.onclick=()=>show(i);gallery.append(b);
  });
 }catch{const p=document.createElement('p');p.className='gallery-error';p.textContent='The photographs could not load. Please refresh to try again.';gallery.append(p);}
}
initialize();
