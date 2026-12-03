/* The same data and layout render selected projects or honest, unselected slots. */
(async()=>{
 const container=document.querySelector('#refined-content');
 const root=new URL('../',location.href);
 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n};
 const safeURL=value=>{if(!value)return null;try{const u=new URL(value,root);return ['http:','https:'].includes(u.protocol)?u.href:null}catch{return null}};
 const link=(text,url)=>{const a=el('a',text);a.href=url;return a};
 try{
  const response=await fetch('projects.json?v=photo-quilt-1');if(!response.ok)throw Error('projects unavailable');
  const projects=await response.json();
  if(!document.body.hasAttribute('data-detail')){
   const selected=projects.filter(p=>p.title).length;const note=document.querySelector('.introduction .quiet');if(note&&selected)note.textContent=(selected===1?'One refined experiment so far.':selected+' refined experiments so far.')+' The original thirty days are all still here.';
   const grid=el('div',null,'selections');
   for(const [i,p] of projects.entries()){
    const a=link('',`project.html?project=${encodeURIComponent(p.id)}`);a.className='selection';
    a.append(el('span',`selection ${String(i+1).padStart(2,'0')}`,'slot-label'));
    if(safeURL(p.thumbnail)){const img=el('img');img.src=safeURL(p.thumbnail);img.alt=p.thumbnailAlt||'';a.append(img)}
    a.append(el('h2',p.title||'Project not yet selected'));
    a.append(el('p',p.title&&p.originalDay?'from day '+String(p.originalDay).padStart(2,'0'):'A place for a refined experiment.'));
    a.append(el('span',p.title?'view project ↗':'view reserved space ↗','open'));grid.append(a);
   }container.append(grid);return;
  }
  const id=new URLSearchParams(location.search).get('project');
  const index=projects.findIndex(p=>p.id===id);const p=projects[index];
  if(!p){container.append(el('section','This project could not be found.','error'),link('Return to Refined Works','./'));return}
  document.title=(p.title||'Selection '+String(index+1).padStart(2,'0'))+' · Refined Works';
  const intro=el('section',null,'project-intro');
  intro.append(el('p',`Refined Works / selection ${String(index+1).padStart(2,'0')}`,'eyebrow'),el('h1',p.title||'Project not yet selected'),el('p',p.originalDay?`original experiment · day ${p.originalDay}`:'original day · not yet selected','original-day'));
  intro.append(el('p',p.description||'Description to be added after this project is selected.','lede'));container.append(intro);
  const section=(title)=>{const s=el('section',null,'project-section');s.append(el('h2',title));container.append(s);return s};
  const experience=section('the experience');
  const demo=safeURL(p.experience);
  if(demo){const a=link('open experience ↗',demo);a.className='open-experience';experience.append(a);if(p.embed&&new URL(demo).origin===location.origin){const iframe=el('iframe');iframe.src=demo;iframe.title=p.title+' — interactive experience';iframe.loading='lazy';iframe.setAttribute('allow','fullscreen');experience.append(iframe)}}
  else experience.append(el('div','Interactive experience or demonstration to come.','placeholder'));
  const media=section('a closer look');
  if(p.media?.length){for(const item of p.media){const url=safeURL(item.src);if(!url)continue;const figure=el('figure');const asset=el(item.type==='video'?'video':'img');asset.src=url;if(item.type==='video'){asset.controls=true;asset.playsInline=true;asset.preload='metadata';if(item.poster)asset.poster=safeURL(item.poster)}else{asset.alt=item.alt||'';asset.loading='lazy'}figure.append(asset);if(item.caption)figure.append(el('figcaption',item.caption));media.append(figure)}}
  else media.append(el('div','Images or videos to come.','placeholder'));
  const changes=section('what changed');
  if(p.changes){for(const text of (Array.isArray(p.changes)?p.changes:[p.changes]))changes.append(el('p',text))}
  else changes.append(el('div','Refinement notes to be added.','placeholder small'));
  const sources=section('back to the beginning');const links=el('div',null,'project-links');
  const original=(window.ISABEL_PROJECTS||[]).find(x=>x.day===p.originalDay);
  if(original)links.append(link('original experiment ↗',new URL(original.path,root).href));else links.append(el('span','original experiment · awaiting selection','pending-link'));
  if(safeURL(p.source))links.append(link('source code ↗',safeURL(p.source)));else links.append(el('span','source code · awaiting selection','pending-link'));sources.append(links);
  const nav=el('nav',null,'project-pagination');nav.setAttribute('aria-label','Refined project navigation');
  nav.append(index>0?link('← previous selection',`project.html?project=${encodeURIComponent(projects[index-1].id)}`):el('span'),link('all six','./'),index<projects.length-1?link('next selection →',`project.html?project=${encodeURIComponent(projects[index+1].id)}`):el('span'));container.append(nav);
 }catch{container.append(el('p','The projects could not load. Please refresh, or explore the original thirty days.'),link('thirty days','../?view=calendar'))}
})();
