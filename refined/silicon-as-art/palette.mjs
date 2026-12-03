// Deterministic weighted quantization. Swatches are actual sampled pixel colors,
// not hand-picked colors, cluster averages, or measurements of circuit materials.
export const hex=rgb=>'#'+rgb.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();
const distance=(a,b)=>a.reduce((n,v,i)=>n+(v-b[i])**2,0);
export function extractPalette(rgba,count=6){
 if(!Number.isInteger(count)||count<1||count>12)throw new RangeError('Palette size must be 1–12.');
 const bins=new Map();
 for(let i=0;i+3<rgba.length;i+=4){
  if(rgba[i+3]<128)continue;
  const rgb=[rgba[i],rgba[i+1],rgba[i+2]],key=(rgb[0]>>3)*1024+(rgb[1]>>3)*32+(rgb[2]>>3);
  const bin=bins.get(key);if(bin)bin.weight++;else bins.set(key,{rgb,weight:1});
 }
 const points=[...bins.values()];if(!points.length)return [];
 const spread=box=>[0,1,2].map(c=>Math.max(...box.map(p=>p.rgb[c]))-Math.min(...box.map(p=>p.rgb[c])));
 const boxes=[points];
 while(boxes.length<Math.min(count,points.length)){
  let index=-1,score=-1,channel=0;
  boxes.forEach((box,i)=>{if(box.length<2)return;const ranges=spread(box),range=Math.max(...ranges),s=range*Math.sqrt(box.reduce((n,p)=>n+p.weight,0));if(s>score){score=s;index=i;channel=ranges.indexOf(range);}});
  if(index<0)break;
  const box=boxes[index].slice().sort((a,b)=>a.rgb[channel]-b.rgb[channel]);
  const half=box.reduce((n,p)=>n+p.weight,0)/2;let weight=0,cut=1;
  for(let i=0;i<box.length-1;i++){weight+=box[i].weight;cut=i+1;if(weight>=half)break;}
  boxes.splice(index,1,box.slice(0,cut),box.slice(cut));
 }
 const mean=box=>{const w=box.reduce((n,p)=>n+p.weight,0);return [0,1,2].map(c=>box.reduce((n,p)=>n+p.rgb[c]*p.weight,0)/w);};
 let centers=boxes.map(mean);
 // A few refinements prevent the median-cut boundaries from dictating the palette.
 for(let pass=0;pass<6;pass++){
  const groups=centers.map(()=>[]);
  for(const p of points){let best=0,d=Infinity;centers.forEach((c,i)=>{const x=distance(p.rgb,c);if(x<d){d=x;best=i;}});groups[best].push(p);}
  centers=groups.map((g,i)=>g.length?mean(g):centers[i]);
 }
 const used=new Set(),colors=[];
 for(const center of centers){let best=null,d=Infinity;for(const p of points){const code=hex(p.rgb);if(used.has(code))continue;const x=distance(p.rgb,center);if(x<d){d=x;best=p.rgb;}}if(best){used.add(hex(best));colors.push(best);}}
 return colors.sort((a,b)=>(a[0]*.2126+a[1]*.7152+a[2]*.0722)-(b[0]*.2126+b[1]*.7152+b[2]*.0722)).map(hex);
}
export function paletteFromImage(image,count=6){
 const canvas=document.createElement('canvas');const scale=Math.min(1,192/Math.max(image.naturalWidth,image.naturalHeight));
 canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
 const ctx=canvas.getContext('2d',{willReadFrequently:true});if(!ctx)throw Error('Canvas unavailable');
 ctx.drawImage(image,0,0,canvas.width,canvas.height);
 return extractPalette(ctx.getImageData(0,0,canvas.width,canvas.height).data,count);
}
export function createPaletteCache(load){const cache=new Map();return src=>{if(!cache.has(src)){const pending=Promise.resolve().then(()=>load(src)).catch(e=>{cache.delete(src);throw e;});cache.set(src,pending);}return cache.get(src);};}
