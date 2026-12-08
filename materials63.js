(() => {
 'use strict';
 const section=document.getElementById('экран-07'),data=window.NALOG_MATERIALS61;
 if(!section||!data)return;
 const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;};
 const safeUrl=s=>{try{return new URL(s).protocol==='https:';}catch{return false;}};
 function link(url,cls,label){const a=el('a',cls,label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;}
 function picture(src,cls,title){const fig=el('figure',cls+' фото');if(src){const img=el('img');img.loading='lazy';img.src=src;img.alt=title;img.width=640;img.height=360;img.decoding='async';fig.append(img);img.addEventListener('error',()=>{img.replaceWith(el('span','m61-fallback-label',title));fig.classList.add('m61-fallback');});}else{fig.classList.add('m61-fallback');fig.textContent=title;}return fig;}
 const products=section.querySelector('[data-m61-products]');
 (data.products||[]).forEach(item=>{if(!safeUrl(item.url))return;const card=el('article','m61-product');card.append(picture(item.image,'m61-cover',item.title));const body=el('div');body.append(el('h3','',item.title),el('p','',item.description),link(item.url,'m61-action',item.button));card.append(body);products.append(card);});
 const names={youtube:'Смотреть на YouTube',rutube:'Смотреть на RuTube',vk:'Смотреть в ВК Видео',dzen:'Смотреть в Дзене'};
 const icons={youtube:'<rect x="1" y="4" width="22" height="16" rx="5"/><path d="m10 8 7 4-7 4z" fill="var(--цвет-фон)"/>',rutube:'<path d="M3 4h11a6 6 0 0 1 1 12l6 5h-7l-6-6v6H3zm5 5v3h6a1.5 1.5 0 0 0 0-3z"/><circle cx="21" cy="3" r="2"/>',vk:'<path d="M2 5h4c.3 6 2 9 4 10V5h4v6c2-1 4-4 5-6h4c-1 4-3 6-5 8 3 2 5 5 6 7h-5c-1-2-3-5-5-5v5h-2C5 20 2 14 2 5z"/>',dzen:'<path d="M12 0c-.5 8-3 10.5-12 12 9 1.5 11.5 4 12 12 .5-8 3-10.5 12-12C15 10.5 12.5 8 12 0z"/>'};
 const list=section.querySelector('[data-m61-videos]'),nav=section.querySelector('.m61-nav'),dots=section.querySelector('[data-m61-dots]'),status=section.querySelector('[data-m61-status]');
 const cards=[];
 (data.videos||[]).forEach((item,i)=>{const card=el('article','m61-video');card.setAttribute('aria-label',item.title);const fig=picture(item.image,'m61-thumbnail',item.title);fig.append(el('span','m61-duration',item.duration));card.append(fig,el('h4','',item.displayTitle||item.title));const platforms=el('div','m61-platforms');for(const [platform,url] of ['youtube','vk','rutube','dzen'].map(key=>[key,(item.links||{})[key]])){if(!names[platform]||!safeUrl(url))continue;const a=link(url,'m61-platform');a.dataset.platform=platform;a.setAttribute('aria-label',names[platform]+' — '+item.title);const logo=el('img');logo.src='img/materials63/'+(platform==='youtube'?'youtube.svg':platform+'.png');logo.alt='';logo.width=25;logo.height=25;a.append(logo);const tip=el('span','m61-tooltip',names[platform]);tip.setAttribute('aria-hidden','true');a.append(tip);platforms.append(a);}card.append(platforms);list.append(card);cards.push(card);});
 section.querySelectorAll('.m61-platform').forEach(a=>{for(const event of ['pointerenter','pointerleave','focus','blur'])a.addEventListener(event,()=>{a.classList.remove('m61-dismissed');const tip=a.querySelector('.m61-tooltip');tip.style.marginLeft='0px';const r=tip.getBoundingClientRect();const delta=r.left<8?8-r.left:r.right>innerWidth-8?innerWidth-8-r.right:0;tip.style.marginLeft=delta+'px';});});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')section.querySelectorAll('.m61-platform').forEach(a=>a.classList.add('m61-dismissed'));});
 let current=0,size=0,pages=0;
 const count=()=>matchMedia('(min-width:1100px)').matches?3:matchMedia('(min-width:700px)').matches?2:1;
 function show(index,announce=true){current=(index+pages)%pages||0;cards.forEach((card,i)=>{card.hidden=Math.floor(i/size)!==current;});[...dots.children].forEach((d,i)=>d.setAttribute('aria-current',String(i===current)));if(announce)status.textContent='Подборка '+(current+1)+' из '+pages;}
 function layout(){const buttons=[...section.querySelectorAll('.m61-action')];buttons.forEach(b=>b.style.minHeight='44px');if(innerWidth>=700){const buttonHeight=Math.max(44,...buttons.map(b=>b.getBoundingClientRect().height));buttons.forEach(b=>b.style.minHeight=buttonHeight+'px');}const next=count();if(next!==size){const first=current*(size||next);size=next;pages=Math.ceil(cards.length/size);current=Math.min(Math.floor(first/size),Math.max(0,pages-1));dots.replaceChildren();for(let i=0;i<pages;i++){const dot=el('button','m61-dot');dot.type='button';dot.dataset.m61Dot=i;dot.setAttribute('aria-label','Показать подборку '+(i+1));dot.addEventListener('click',()=>show(i));dots.append(dot);}}
 nav.hidden=pages<=1;section.querySelector('.m61-videos-head').hidden=!cards.length;
 // Measure all cards at their real grid width, reserving only the tallest card.
 cards.forEach(c=>c.hidden=false);const titles=cards.map(c=>c.querySelector('h4'));titles.forEach(t=>t.style.minHeight='');const titleHeight=Math.max(0,...titles.map(t=>t.getBoundingClientRect().height));titles.forEach(t=>t.style.minHeight=titleHeight+'px');list.style.minHeight='';const max=Math.max(0,...cards.map(c=>c.getBoundingClientRect().height));list.style.minHeight=max+'px';show(current,false);}
 section.querySelector('[data-m61-next]').addEventListener('click',()=>show(current+1));
 section.querySelector('[data-m61-prev]').addEventListener('click',()=>show(current-1));
 nav.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(current+(e.key==='ArrowRight'?1:-1));}if(e.key==='Home'||e.key==='End'){e.preventDefault();show(e.key==='Home'?0:pages-1);}});
 let frame;const schedule=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(layout);};
 addEventListener('resize',schedule);document.fonts.ready.then(schedule);section.querySelectorAll('img').forEach(i=>i.addEventListener('load',schedule));layout();
})();

