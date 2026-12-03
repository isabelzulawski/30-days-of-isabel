/* Shared portfolio navigation. Shadow DOM keeps each experiment's styling intact. */
(()=>{
 const script=document.currentScript;
 const root=new URL('../',script.src);
 const path=decodeURI(location.pathname).replace(decodeURI(root.pathname),'');
 const projects=window.ISABEL_PROJECTS||[];
 const project=projects.find(p=>p.day>1&&path.startsWith(p.path))||(path.startsWith('sound-lab/')?projects.find(p=>p.day===17):null);
 if(!project)return;
 document.documentElement.dataset.portfolioDay=project.day;
 document.documentElement.style.setProperty('--portfolio-nav-height','48px');
 const host=document.createElement('isabel-project-navigation');
 const shadow=host.attachShadow({mode:'open'});
 const style=document.createElement('style');
 style.textContent=`:host{all:initial;position:fixed;inset:0 0 auto;z-index:2147483000;display:block;background:#f5f2e9;color:#48463f;border-bottom:1px solid #d7d0c2;box-shadow:0 1px 5px #34302108}*{box-sizing:border-box}nav{height:47px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:16px;padding:0 clamp(12px,3vw,32px);font:19px 'Isabel Hand','Bradley Hand',cursive}a{color:inherit;text-decoration:none;display:inline-flex;align-items:center;gap:7px;min-height:42px;width:max-content;max-width:100%;white-space:nowrap;transition:color .15s}a:hover{color:#3d5335;text-decoration:underline;text-underline-offset:5px}a:focus-visible{outline:2px solid #566544;outline-offset:1px}.sequence{display:flex;align-items:center;justify-content:flex-end;gap:20px}.previous-view{display:flex;gap:22px;align-items:center}svg{width:21px;height:16px;flex-shrink:0;fill:none;stroke:currentColor;stroke-width:1.35;stroke-linecap:round;stroke-linejoin:round}.right{transform:rotate(180deg)}.label{font-size:16px;color:#817964}@media(max-width:600px){nav{font-size:17px;gap:10px;grid-template-columns:auto 1fr auto;padding:0 10px}.sequence{gap:14px}.previous-view{gap:10px}.label{display:none}.calendar{justify-self:center}.sequence a{gap:2px}}@media(prefers-reduced-motion:reduce){a{transition:none}}`;
 shadow.append(style);
 const nav=document.createElement('nav');nav.setAttribute('aria-label','Portfolio navigation');
 const arrow=(right=false)=>`<svg class="${right?'right':''}" viewBox="0 0 25 18" aria-hidden="true"><path d="M23 9Q13 8 2 9M9 2L2 9l7 7"/></svg>`;
 const link=(href,text,label)=>{const a=document.createElement('a');a.href=new URL(href,root);a.innerHTML=text;if(label)a.setAttribute('aria-label',label);return a};
 let view='calendar';try{const ref=new URL(document.referrer);if(ref.origin===location.origin&&ref.pathname===root.pathname)view=ref.searchParams.get('view')||view}catch{}
 const previous=document.createElement('div');previous.className='previous-view';
 const subpage=path.startsWith('sound-lab/')||path.endsWith('watch.html');
 previous.append(subpage?link(project.path,arrow()+'project','Back to '+project.title):link('?day='+project.day+'&view='+encodeURIComponent(view),arrow()+'day '+project.day,'Back to day '+project.day+' details'));
 nav.append(previous);
 const cal=link('?view=calendar','calendar','Return to the thirty-day calendar');cal.className='calendar';nav.append(cal);
 const sequence=document.createElement('div');sequence.className='sequence';
 if(project.day>1){const p=projects.find(p=>p.day===project.day-1);sequence.append(link(p.path,arrow()+'<span>previous</span>','Previous day: '+p.day+', '+p.title))}
 if(project.day<30){const p=projects.find(p=>p.day===project.day+1);sequence.append(link(p.path,'<span>next</span>'+arrow(true),'Next day: '+p.day+', '+p.title))}
 nav.append(sequence);shadow.append(nav);document.body.append(host);
})();
