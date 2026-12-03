import {QuiltClock,tileTime,protect,release,visiblePhoto,exchange,neighbor} from './model.mjs';
const root=document.querySelector('#quilt'),canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d');
const status=document.querySelector('#status'),loading=document.querySelector('#loading');
const dialog=document.querySelector('#photo-view'),large=document.querySelector('#large-photo');
const play=document.querySelector('#play'),speed=document.querySelector('#speed'),rate=document.querySelector('#rate');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const clock=new QuiltClock(reduced.matches);
let photos=[],cells=[],width=0,height=0,hover=null,pressed=null,selected=0,keyboardCell=null,lastSwap=0,loadVersion=0,pendingFull=null;
let pointer={x:-1000,y:-1000,time:0},previous={x:0,y:0};
function playback(){play.textContent=clock.playing?'Pause':'Play';play.setAttribute('aria-pressed',String(!clock.playing));}
playback();
function layout(){
 width=root.clientWidth;height=root.clientHeight;
 const dpr=Math.min(devicePixelRatio||1,2);canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
 if(!photos.length)return;
 const rows=Math.max(1,Math.round(Math.sqrt(photos.length*height/width*1.3)));
 let index=0;
 for(let row=0;row<rows;row++){
  const count=Math.floor(photos.length/rows)+(row<photos.length%rows?1:0);
  for(let col=0;col<count;col++)Object.assign(cells[index++],{x:col*width/count,y:row*height/rows,w:width/count,h:height/rows});
 }
}
function warp(x,y){
 if(reduced.matches)return [x,y];
 const idle=Math.exp(-Math.max(0,clock.time-pointer.time-60)/850),radius=Math.min(width,height)*.38;
 const dx=x-pointer.x,dy=y-pointer.y,fall=Math.exp(-(dx*dx+dy*dy)/(radius*radius));
 const edge=Math.sin(Math.PI*x/width)*Math.sin(Math.PI*y/height);
 return [x+dx*.055*fall*idle*edge,y+dy*.055*fall*idle*edge];
}
function bounds(c){const [x,y]=warp(c.x,c.y),[r,b]=warp(c.x+c.w,c.y+c.h);return{x,y,w:r-x,h:b-y};}
function hit(x,y){return [...cells].reverse().find(c=>{const b=bounds(c);return x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h;});}
function point(e){const r=canvas.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};}
function setHover(cell){if(cell===hover)return;release(hover,clock.time);hover=cell;protect(hover,clock.time);}
function cover(image,b,alpha=1){if(!image?.complete||!image.naturalWidth)return;const s=Math.max(b.w/image.naturalWidth,b.h/image.naturalHeight),sw=b.w/s,sh=b.h/s;ctx.globalAlpha=alpha;ctx.drawImage(image,(image.naturalWidth-sw)/2,(image.naturalHeight-sh)/2,sw,sh,b.x,b.y,b.w+.5,b.h+.5);ctx.globalAlpha=1;}
function reshuffle(){
 if(!clock.playing||clock.open||pressed)return;
 const candidates=cells.filter(c=>c.frozenAt==null&&!c.old);
 if(candidates.length<2)return;
 const a=candidates[Math.floor(Math.random()*candidates.length)];
 const neighbors=candidates.filter(b=>b!==a&&Math.hypot(b.x-a.x,b.y-a.y)<Math.max(a.w,a.h)*1.7);
 exchange(a,neighbors[Math.floor(Math.random()*neighbors.length)],clock.time);
}
function draw(now){
 clock.tick(now);
 if(clock.playing&&!clock.open&&!pressed&&clock.time-lastSwap>1800){reshuffle();lastSwap=clock.time;}
 ctx.fillStyle='#9c603e';ctx.fillRect(0,0,width,height);
 for(const c of cells){
  const b=bounds(c);cover(c.photo.image,b);
  if(c.old){const t=Math.max(0,Math.min(1,(tileTime(c,clock.time)-c.start)/1400));cover(c.old.image,b,1-t*t*(3-2*t));if(t===1)c.old=null;}
 }
 const active=pressed?.cell||hover||keyboardCell;
 if(active&&!clock.open){const b=bounds(active);ctx.save();ctx.strokeStyle='#fff5dd';ctx.lineWidth=2;ctx.strokeRect(b.x+3,b.y+3,Math.max(0,b.w-6),Math.max(0,b.h-6));ctx.restore();}
 requestAnimationFrame(draw);
}
function announce(text){status.textContent=text;}
function showPhoto(index){
 if(pendingFull)pendingFull.src="";
 selected=neighbor(index,0,photos.length);const photo=photos[selected],version=++loadVersion;
 document.querySelector('#counter').textContent=`${selected+1} / ${photos.length}`;
 document.querySelector('#photo-name').textContent=photo.name;
 large.classList.remove('failed');large.src=photo.src;large.alt=`Photograph ${selected+1} of ${photos.length}: ${photo.name}`;
 const label=document.querySelector('#photo-loading');label.textContent='Loading full photograph…';
 // A separate image prevents a slow previous load from replacing the current selection.
 const full=new Image();pendingFull=full;full.onload=()=>{if(version!==loadVersion)return;large.src=photo.full;label.textContent='';};
 full.onerror=()=>{if(version===loadVersion)label.textContent='Showing preview; full photograph unavailable.';};full.src=photo.full;
 announce(`Photograph ${selected+1} of ${photos.length}`);
}
function openPhoto(photo){
 if(!photo||clock.open)return;
 clock.open=true;showPhoto(photos.indexOf(photo));dialog.showModal();document.querySelector('#close').focus();
}
function closePhoto(){if(dialog.open)dialog.close();}
dialog.addEventListener('close',()=>{loadVersion++;if(pendingFull)pendingFull.src='';clock.open=false;pressed=null;setHover(null);canvas.focus({preventScroll:true});announce('Returned to the same quilt arrangement.');});
document.querySelector('#close').addEventListener('click',closePhoto);
document.querySelector('#previous').addEventListener('click',()=>showPhoto(neighbor(selected,-1,photos.length)));
document.querySelector('#next').addEventListener('click',()=>showPhoto(neighbor(selected,1,photos.length)));
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();showPhoto(neighbor(selected,e.key==='ArrowLeft'?-1:1,photos.length));}});
canvas.addEventListener('pointermove',e=>{
 if(clock.open||pressed||e.pointerType==='touch')return;
 const p=point(e);setHover(hit(p.x,p.y));
 if(!clock.playing)return;
 pointer={...p,time:clock.time};
 if(clock.time-lastSwap>950&&Math.hypot(p.x-previous.x,p.y-previous.y)>12){
  const nearest=cells.filter(c=>c.frozenAt==null&&!c.old).sort((a,b)=>Math.hypot(a.x+a.w/2-p.x,a.y+a.h/2-p.y)-Math.hypot(b.x+b.w/2-p.x,b.y+b.h/2-p.y));
  if(exchange(nearest[0],nearest[1],clock.time))lastSwap=clock.time;previous=p;
 }
});
canvas.addEventListener('pointerleave',()=>{if(!pressed)setHover(null);});
canvas.addEventListener('pointerdown',e=>{
 if(clock.open||pressed||!e.isPrimary||e.button!==0)return;
 const p=point(e),cell=hit(p.x,p.y);if(!cell)return;
 // Latch identity on press, before any later pointer movement or animation frame.
 setHover(cell);pressed={id:e.pointerId,cell,photo:visiblePhoto(cell,clock.time),x:p.x,y:p.y};
 canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointerup',e=>{
 if(pressed?.id!==e.pointerId)return;
 const selection=pressed,p=point(e);pressed=null;
 if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);
 if(Math.hypot(p.x-selection.x,p.y-selection.y)<14)openPhoto(selection.photo);
 if(e.pointerType==='touch')setHover(null);
});
function cancelPress(e){if(pressed?.id===e.pointerId){pressed=null;setHover(null);}}
canvas.addEventListener('pointercancel',cancelPress);canvas.addEventListener('lostpointercapture',cancelPress);
// Native keyboard/screen-reader click has no pointerdown; pointer clicks already opened on release.
canvas.addEventListener('click',e=>{if(e.detail===0&&!clock.open){const c=keyboardCell||cells[Math.floor(cells.length/2)];if(c)openPhoto(visiblePhoto(c,clock.time));}});
canvas.addEventListener('keydown',e=>{
 if(!cells.length)return;
 if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
  e.preventDefault();const i=Math.max(0,cells.indexOf(keyboardCell));const delta=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:e.key==='ArrowUp'?-Math.max(1,Math.round(width/(cells[i]?.w||width))):Math.max(1,Math.round(width/(cells[i]?.w||width)));
  keyboardCell=cells[neighbor(i,delta,cells.length)];setHover(keyboardCell);announce(`Selected ${visiblePhoto(keyboardCell,clock.time).name}. Press Enter to open.`);
 }else if(e.key==='Enter'){e.preventDefault();const c=keyboardCell||cells[Math.floor(cells.length/2)];if(c)openPhoto(visiblePhoto(c,clock.time));}
 else if(e.code==='Space'){e.preventDefault();clock.playing=!clock.playing;playback();}
});
play.addEventListener('click',()=>{clock.playing=!clock.playing;playback();announce(clock.playing?'Quilt playing.':'Quilt paused.');});
speed.addEventListener('input',()=>{clock.speed=Number(speed.value);rate.textContent=`${clock.speed}×`;speed.setAttribute('aria-valuetext',`${clock.speed} times`);});
reduced.addEventListener('change',()=>{if(reduced.matches){clock.playing=false;playback();}});
window.addEventListener('blur',()=>{pressed=null;setHover(null);clock.last=null;});
document.addEventListener('visibilitychange',()=>{clock.last=null;});
new ResizeObserver(layout).observe(root);
async function load(){
 try{
  const manifest=new URL('../../day-16-photo-collage/quilt.json',import.meta.url);
  const response=await fetch(manifest);if(!response.ok)throw Error('manifest');const list=await response.json();
  photos=await Promise.all(list.map(p=>new Promise((resolve,reject)=>{const photo={...p,src:new URL(p.src,manifest).href,full:new URL(p.full,manifest).href},image=new Image();image.onload=()=>resolve({...photo,image});image.onerror=()=>reject(Error(p.name));image.src=photo.src;})));
  const order=[...photos];for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
  cells=order.map(photo=>({photo,old:null,start:0,frozenAt:null}));layout();loading.hidden=true;play.disabled=false;announce(`${photos.length} photographs ready. Select one to look closer.`);
 }catch{loading.textContent='The photographs could not load. Please refresh to try again.';}
}
layout();load();requestAnimationFrame(draw);
