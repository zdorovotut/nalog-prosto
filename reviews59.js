(() => {
 'use strict';
 const root=document.getElementById('экран-06'),data=window.Reviews55Data;
 if(!root||!data||!window.SiteDialog)return;
 const reviews=new Map(data.reviews.map(r=>[r.id,r]));
 const el=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls||'';if(text!==undefined)e.textContent=text;return e;};
 const lens='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6M10 7v6M7 10h6"/></svg>';
 const modal=root.querySelector('dialog'),dialog=new window.SiteDialog(modal),cards=root.querySelector('[data-review-cards]');
 let current=0,lastPosition=null;
 const hideHints=()=>cards.querySelectorAll('[data-tooltip-visible]').forEach(b=>b.removeAttribute('data-tooltip-visible'));
 function createCard(id,interactive=true){
   const r=reviews.get(id),b=el('button','r55-card');b.type='button';b.dataset.reviewOpen=id;b.setAttribute('aria-label','Открыть отзыв: '+r.title);b.setAttribute('aria-haspopup','dialog');
   b.append(el('span','r55-tag',r.tag),el('span','r55-title',r.title));
   if(r.card_context)b.append(el('span','r55-context',r.card_context));
   if(r.card_result)b.append(el('span','r55-result',r.card_result));
   b.append(el('span','r55-quote','«'+r.quote+'»'));
   const l=el('span','r55-lens');l.innerHTML=lens;l.setAttribute('aria-hidden','true');
   const hint=el('span','r55-hint','Открыть отзыв');hint.setAttribute('aria-hidden','true');b.append(l,hint);
   if(interactive)b.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||!matchMedia('(hover:hover) and (pointer:fine)').matches||modal.open)return;
    if(lastPosition&&lastPosition[0]===e.clientX&&lastPosition[1]===e.clientY)return;
    lastPosition=[e.clientX,e.clientY];b.setAttribute('data-tooltip-visible','');
   });
   if(interactive){b.addEventListener('pointerleave',hideHints);b.addEventListener('blur',hideHints);}else{b.removeAttribute('data-review-open');b.tabIndex=-1;}
   return b;
 }
 function render(){
  const group=data.collections[current];
  root.querySelector('[data-review-theme]').textContent=group.title;
  root.querySelector('[data-review-count]').textContent=`${current+1} / ${data.collections.length}`;
  root.querySelector('[data-review-prev]').disabled=false;
  root.querySelector('[data-review-next]').disabled=false;
  cards.replaceChildren();
  for(const id of group.reviews)cards.append(createCard(id));
  root.querySelector('[data-review-dots]').replaceChildren(...data.collections.map((g,i)=>{
   const b=el('button','r55-dot');b.type='button';b.setAttribute('aria-label',`Подборка ${i+1}: ${g.title}`);b.setAttribute('aria-current',String(i===current));b.addEventListener('click',()=>select(i));return b;
  }));
 }
 function select(index){
  const active=document.activeElement,wasDot=active?.classList.contains('r55-dot');
  current=((index%data.collections.length)+data.collections.length)%data.collections.length;render();
  if(wasDot)root.querySelectorAll('.r55-dot')[current].focus({preventScroll:true});
  else if(active?.disabled)root.querySelector(current===0?'[data-review-next]':'[data-review-prev]').focus({preventScroll:true});
 }
 root.querySelector('[data-review-prev]').addEventListener('click',()=>select(current-1));
 root.querySelector('[data-review-next]').addEventListener('click',()=>select(current+1));
 root.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')hideHints();},true);
 cards.addEventListener('click',e=>{
  const opener=e.target.closest('[data-review-open]');if(!opener)return;
  hideHints();
  const r=reviews.get(opener.dataset.reviewOpen),content=el('div');
  content.append(el('p','r55-modal-tag',r.tag));
  const quote=el('blockquote','r55-full',r.full);content.append(quote);
  const description=[r.card_context,r.card_result,r.note].filter((s,i,a)=>s&&a.indexOf(s)===i).join('\n');
  if(description){const context=el('aside','r55-situation');context.append(el('p','r55-situation-label','Ситуация'),el('p','',description));content.append(context);}
  if(r.image){
   const figure=el('figure','фото r55-archive');
   if(r.imageCaption)figure.append(el('figcaption','',r.imageCaption));
   const button=el('button','r55-image');button.type='button';button.setAttribute('aria-label','Увеличить изображение');button.setAttribute('aria-expanded','false');
   const img=el('img');img.src=r.image;img.alt=r.imageAlt;img.width=r.imageWidth;img.height=r.imageHeight;img.decoding='async';
   button.append(img,el('span','r55-zoom-label','Увеличить'));figure.append(button);content.append(figure);
  }
  dialog.open({title:r.title,content,opener});
 });
 function shrink(button){button.classList.remove('r55-expanded');button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','Увеличить изображение');button.querySelector('span').textContent='Увеличить';}
 modal.addEventListener('click',e=>{
  const b=e.target.closest('.r55-image');if(!b)return;
  if(b.getAttribute('aria-expanded')==='true'){shrink(b);b.scrollIntoView({block:'nearest'});}
  else{b.classList.add('r55-expanded');b.setAttribute('aria-expanded','true');b.setAttribute('aria-label','Уменьшить изображение');b.querySelector('span').textContent='Уменьшить';b.scrollIntoView({block:'start'});}
 });
 modal.addEventListener('cancel',e=>{
  const expanded=modal.querySelector('.r55-expanded');
  if(expanded){e.preventDefault();e.stopImmediatePropagation();shrink(expanded);expanded.scrollIntoView({block:'nearest'});}
 },true);
 modal.addEventListener('close',hideHints);
 render();

 // Measure the natural height of every collection at this exact width.
 // This container is inert, invisible, without IDs or interactive listeners.
 const stage=root.querySelector('.r56-stage'),measure=el('div','r55-cards r56-measure');
 measure.setAttribute('aria-hidden','true');measure.inert=true;stage.append(measure);
 const theme=root.querySelector('[data-review-theme]'),themeMeasure=el('p','r55-theme');
 themeMeasure.setAttribute('aria-hidden','true');themeMeasure.inert=true;
 Object.assign(themeMeasure.style,{position:'absolute',visibility:'hidden',pointerEvents:'none',minHeight:'0px',top:'0',left:'0'});
 root.querySelector('.r55-header').append(themeMeasure);
 let frame=0,lastWidth=-1;
 function fitHeight(){
  frame=0;let max=0,maxTheme=0;
  themeMeasure.style.width=theme.getBoundingClientRect().width+'px';
  for(const collection of data.collections){themeMeasure.textContent=collection.title;maxTheme=Math.max(maxTheme,themeMeasure.getBoundingClientRect().height);}
  themeMeasure.textContent='';theme.style.minHeight=Math.ceil(maxTheme)+'px';
  for(const collection of data.collections){
   measure.replaceChildren(...collection.reviews.map(id=>createCard(id,false)));
   max=Math.max(max,measure.getBoundingClientRect().height);
  }
  measure.replaceChildren();stage.style.setProperty('--reviews56-height',Math.ceil(max)+'px');
 }
 function scheduleFit(){if(!frame)frame=requestAnimationFrame(fitHeight);}
 const observer=new ResizeObserver(entries=>{
  const width=entries[0].contentRect.width;if(Math.abs(width-lastWidth)>.5){lastWidth=width;scheduleFit();}
 });
 observer.observe(stage);scheduleFit();
 document.fonts.ready.then(scheduleFit);
 document.fonts.addEventListener('loadingdone',scheduleFit);
})();
