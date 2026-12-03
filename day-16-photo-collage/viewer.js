// The only photo configuration is public/quilt.json: [{src: '/photos/example.jpg'}].
// Replace that list to use another collection. Source photographs are never edited.
export function setupViewer(root) {
 const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let photos=[],cells=[],width=0,height=0,frame=0,last=0,sceneTime=0,lift=null,alive=true;
 let pointer={x:-1000,y:-1000,time:0},lastSwap=0,previous={x:0,y:0};
 const closeups=new Map();
 function loadCloseup(photo){
  if(!photo.full||closeups.has(photo.full))return;
  const image=new Image();closeups.set(photo.full,image);image.src=photo.full;
  // Keep decoded close-ups bounded; all small quilt images remain available.
  if(closeups.size>5)closeups.delete(closeups.keys().next().value);
 }
 const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 function layout(){
  width=root.clientWidth;height=root.clientHeight;
  const dpr=Math.min(devicePixelRatio||1,2);canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  if(!photos.length)return;
  // Equal row heights, evenly distributed counts: every photograph appears once.
  const rows=Math.max(1,Math.round(Math.sqrt(photos.length*height/width*1.3)));
  const order=cells.length?cells.map(c=>c.photo):shuffle([...photos]);cells=[];
  let index=0;
  for(let row=0;row<rows;row++){
   const count=Math.floor(photos.length/rows)+(row<photos.length%rows?1:0);
   for(let col=0;col<count;col++)cells.push({photo:order[index++],row,col,count,x:col*width/count,y:row*height/rows,w:width/count,h:height/rows,old:null,start:0});
  }
 }
 // Shared smooth coordinate field keeps the quilt touching at its seams.
 function warp(x,y,now){
  if(reduced)return [x,y];
  const idle=Math.exp(-Math.max(0,now-pointer.time-60)/850);
  const radius=Math.min(width,height)*.38;
  const dx=x-pointer.x,dy=y-pointer.y,fall=Math.exp(-(dx*dx+dy*dy)/(radius*radius));
  const edge=Math.sin(Math.PI*x/width)*Math.sin(Math.PI*y/height);
  return [x+dx*.055*fall*idle*edge,y+dy*.055*fall*idle*edge];
 }
 function cover(image,x,y,w,h,alpha=1){
  if(!image?.complete||!image.naturalWidth)return;
  const scale=Math.max(w/image.naturalWidth,h/image.naturalHeight);
  const sw=w/scale,sh=h/scale;ctx.globalAlpha=alpha;
  ctx.drawImage(image,(image.naturalWidth-sw)/2,(image.naturalHeight-sh)/2,sw,sh,x,y,w,h);ctx.globalAlpha=1;
 }
 // Keep a separate scene clock. All quilting and in-flight swaps freeze during a lift.
 const ease=t=>(1-Math.cos(Math.PI*t))/2;
 const mix=(a,b,t)=>a+(b-a)*t;
 function bounds(c){
  const [x,y]=warp(c.x,c.y,sceneTime),[r,b]=warp(c.x+c.w,c.y+c.h,sceneTime);
  return {x,y,w:r-x,h:b-y};
 }
 function liftedImage(image,box,amount,alpha=1){
  const iw=image.naturalWidth,ih=image.naturalHeight;
  const original=lift.origin;
  const scale=Math.max(original.w/iw,original.h/ih);
  // Reveal the edges of the full photograph as it leaves its cropped quilt cell.
  const sw=mix(original.w/scale,iw,amount),sh=mix(original.h/scale,ih,amount);
  ctx.globalAlpha=alpha;
  ctx.drawImage(image,(iw-sw)/2,(ih-sh)/2,sw,sh,box.x,box.y,box.w,box.h);
  ctx.globalAlpha=1;
 }
 function closeupBounds(){
  const image=lift.cell.photo.image;
  const scale=Math.min(width*.82/image.naturalWidth,height*.82/image.naturalHeight);
  const w=image.naturalWidth*scale,h=image.naturalHeight*scale;
  return {x:(width-w)/2,y:(height-h)/2,w,h};
 }
 function draw(now){
  if(!alive)return;
  const dt=last?Math.min(now-last,64):0;last=now;
  if(!lift)sceneTime+=dt;
  else lift.progress=Math.max(0,Math.min(1,lift.progress+dt/(reduced?140:1300)*lift.direction));
  const amount=lift?ease(lift.progress):0;
  ctx.fillStyle='#9c603e';ctx.fillRect(0,0,width,height);
  for(const c of cells){
   if(lift?.cell===c)continue;
   let {x,y,w,h}=bounds(c);
   if(lift){
    // Zoom the quilt around the selected cell. Its neighbors stay attached.
    const target=closeupBounds();
    const sx=Math.exp(Math.log(target.w/lift.origin.w)*amount),sy=Math.exp(Math.log(target.h/lift.origin.h)*amount);
    const cx=mix(lift.origin.x+lift.origin.w/2,target.x+target.w/2,amount);
    const cy=mix(lift.origin.y+lift.origin.h/2,target.y+target.h/2,amount);
    x=cx+(x-lift.origin.x-lift.origin.w/2)*sx;
    y=cy+(y-lift.origin.y-lift.origin.h/2)*sy;
    w*=sx;h*=sy;
   }
   // Avoid resampling large neighboring photographs that are outside the camera.
   if(x+w<0||y+h<0||x>width||y>height)continue;
   ctx.save();
   cover(c.photo.image,x,y,w+.5,h+.5);
   if(c.old){const t=Math.min(1,(sceneTime-c.start)/1400);cover(c.old.image,x,y,w+.5,h+.5,1-t*t*(3-2*t));if(t===1)c.old=null;}
   ctx.restore();
  }
  if(lift){
   const loaded=closeups.get(lift.cell.photo.full);
   const image=loaded?.complete&&loaded.naturalWidth?loaded:lift.cell.photo.image;
   const target=closeupBounds();
   const w=lift.origin.w*Math.exp(Math.log(target.w/lift.origin.w)*amount);
   const h=lift.origin.h*Math.exp(Math.log(target.h/lift.origin.h)*amount);
   const box={w,h,x:mix(lift.origin.x+lift.origin.w/2,target.x+target.w/2,amount)-w/2,y:mix(lift.origin.y+lift.origin.h/2,target.y+target.h/2,amount)-h/2};
   liftedImage(image,box,amount);
   if(lift.cell.old){const t=Math.min(1,(sceneTime-lift.cell.start)/1400);liftedImage(lift.cell.old.image,box,amount,(1-t*t*(3-2*t))*(1-amount));}
   if(lift.progress===0&&lift.direction===-1){
    lift=null;lastSwap=sceneTime;
    root.querySelector('#status').textContent='Photograph returned. Move to reshape the quilt.';
   }
  }
  frame=requestAnimationFrame(draw);
 }
 function click(e){
  const rect=canvas.getBoundingClientRect();e={clientX:e.clientX-rect.left,clientY:e.clientY-rect.top};
  if(lift){lift.direction=-1;return;}
  const cell=[...cells].reverse().find(c=>{const b=bounds(c);return e.clientX>=b.x&&e.clientX<=b.x+b.w&&e.clientY>=b.y&&e.clientY<=b.y+b.h;});
  if(!cell)return;
  loadCloseup(cell.photo);
  lift={cell,origin:bounds(cell),progress:0,direction:1};
  root.querySelector('#status').textContent='Zoomed into the quilt. Click anywhere or press Escape to return it.';
 }
 function swap(a,b){if(a===b||!a||!b||a.old||b.old)return;a.old=a.photo;b.old=b.photo;[a.photo,b.photo]=[b.photo,a.photo];a.start=b.start=sceneTime;}
 function move(e){
  const rect=canvas.getBoundingClientRect();e={clientX:e.clientX-rect.left,clientY:e.clientY-rect.top};
  if(lift)return;
  const now=sceneTime;pointer={x:e.clientX,y:e.clientY,time:now};
  const distance=Math.hypot(e.clientX-previous.x,e.clientY-previous.y);
  if(!reduced&&now-lastSwap>950&&distance>12){
   const nearest=cells.filter(c=>!c.old).sort((a,b)=>Math.hypot(a.x+a.w/2-e.clientX,a.y+a.h/2-e.clientY)-Math.hypot(b.x+b.w/2-e.clientX,b.y+b.h/2-e.clientY));
   swap(nearest[0],nearest[1]);lastSwap=now;previous={x:e.clientX,y:e.clientY};
  }
 }
 function reshuffle(){
  if(lift)return;
  // A handful of neighbor exchanges, rather than a jarring full-screen jump.
  for(let i=0;i<Math.ceil(cells.length/8);i++){const a=cells[Math.floor(Math.random()*cells.length)];const neighbors=cells.filter(b=>b!==a&&Math.hypot(b.x+b.w/2-a.x-a.w/2,b.y+b.h/2-a.y-a.h/2)<Math.max(a.w,a.h)*1.7);swap(a,neighbors[Math.floor(Math.random()*neighbors.length)]);}
 }
 function key(e){if(e.key==='Escape'&&lift){e.preventDefault();lift.direction=-1;return;}if(e.key==='Enter'&&!lift){click({clientX:canvas.getBoundingClientRect().left+width/2,clientY:canvas.getBoundingClientRect().top+height/2});return;}if(e.code==='Space'||e.key.toLowerCase()==='r'){e.preventDefault();reshuffle();}}
 const resize=()=>{lift=null;layout();};window.addEventListener('resize',resize);canvas.addEventListener('pointermove',move);canvas.addEventListener('click',click);canvas.addEventListener('keydown',key);
 fetch('quilt.json').then(r=>{if(!r.ok)throw Error();return r.json();}).then(async list=>{
  photos=await Promise.all(list.map(p=>new Promise(resolve=>{const image=new Image();image.onload=()=>resolve({...p,image});image.onerror=()=>resolve(null);image.src=p.src;})));
  if(!alive)return;photos=photos.filter(Boolean);layout();root.querySelector('#status').textContent=`${photos.length} photographs. Move to gently reshape the quilt. Click a photograph to zoom in. Press Escape to return. Space reshuffles.`;
 }).catch(()=>{root.querySelector('#status').textContent='The photographs could not load. Please refresh.';});
 layout();frame=requestAnimationFrame(draw);
 return()=>{alive=false;cancelAnimationFrame(frame);window.removeEventListener('resize',resize);canvas.removeEventListener('pointermove',move);canvas.removeEventListener('click',click);canvas.removeEventListener('keydown',key);};
}
