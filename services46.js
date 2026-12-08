(() => {
 'use strict';
 const root=document.getElementById('экран-05');
 if(!root||!window.Услуги46||!window.Тарифы46)return;
 const prices=new Map(window.Тарифы46.map(p=>[p.id,p]));
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const format=id=>{const p=prices.get(id);return (p.тип==='addon'?'+ от ':p.тип==='from'?'от ':'')+new Intl.NumberFormat('ru-RU').format(p.цена)+' ₽';};
 const fill=s=>s.replace(/\{\{([\w-]+)\}\}/g,(_,id)=>format(id));
 const icon=(kind)=>{
  const paths={clipboard:'M9 4H5v18h14V4h-4M9 2h6v5H9zM8 14l3 3 5-6',document:'M7 3h7l4 4v14H7zM14 3v5h4M10 12h5M10 16h5',search:'M17 17l5 5M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0',phone:'M7 3 3 5c0 9 7 16 16 16l2-4-5-3-2 2c-3-1-5-3-6-6l2-2z',letter:'M3 5h18v14H3zM3 5l9 8 9-8',shield:'m12 2 8 4v6c0 5-8 10-8 10S4 17 4 12V6z',bank:'m2 8 10-6 10 6zM4 11v8M9 11v8M15 11v8M20 11v8M2 22h20',monitor:'M2 3h20v14H2zM12 17v5M7 22h10'};
  return `<svg class="s46-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[kind]||paths.document}"/></svg>`;
 };
 root.querySelector('[data-services-invitation]').innerHTML=window.Услуги46.invitation;
 const invitation=root.querySelector('[data-services-invitation]'),autograph=invitation.firstElementChild;
 autograph.className='s48-autograph';
 autograph.innerHTML='<span>Напишите мне, с чем нужна помощь.</span><span>Это бесплатно. <small class="s49-smile">😊</small></span><svg class="s49-flourish" viewBox="0 0 150 14" fill="none" aria-hidden="true"><path d="M3 10C43 2 101 2 146 6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';
 root.querySelector('.s48-heading-main').append(autograph);
 const card=g=>`<article class="s46-card"><div class="s48-card-heading"><h3>${escape(g.title).replace(/3-НДФЛ/g,'<span class="s47-nowrap">3-НДФЛ</span>')}</h3>${icon(['clipboard','document','phone','letter'][Number(g.id)-1])}</div><p class="s46-description">${escape(g.description)}</p><div class="s47-card-bottom"><dl class="s46-short-prices">${g.short.map(r=>`<div><dt>${escape(r.name)}</dt><dd>${format(r.id)}</dd></div>`).join('')}</dl><button class="s47-more" type="button" data-service-open="${g.id}" aria-label="Подробнее: ${escape(g.title)}" aria-describedby="s47-tooltip-${g.id}"><span>Подробнее</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="m5 9 7 7 7-7"/></svg><span class="s47-tooltip" id="s47-tooltip-${g.id}" role="tooltip">Ещё услуги и цены</span></button></div></article>`;
 root.querySelector('[data-services-grid]').innerHTML=window.Услуги46.groups.slice(0,4).map(card).join('');
 const vip=window.Услуги46.groups[4];
 const vipMinimum=[...prices.values()].filter(p=>p.тип==='addon').reduce((a,b)=>a.цена<=b.цена?a:b).id;
 root.querySelector('[data-services-vip]').innerHTML=`<article class="s46-vip"><div class="s46-vip-copy"><h3>${escape(vip.title)}</h3><p>${escape(vip.description)}</p><button type="button" class="s47-more s48-vip-more" data-service-open="5" aria-label="Подробнее: ВИП — полное сопровождение" aria-describedby="s48-vip-tooltip"><span>Подробнее</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="m5 9 7 7 7-7"/></svg><span class="s47-tooltip" id="s48-vip-tooltip" role="tooltip">Что входит и сколько стоит</span></button></div><div class="s46-vip-price"><span>Полное сопровождение</span><strong>${format(vipMinimum)}</strong><small>Доплата к основной услуге</small></div><div class="s46-vip-private">${icon('monitor')}<div><span>Инкогнито</span><strong>${format('incognito')}</strong><small>Без передачи доступа к ЛК ФНС</small></div></div></article>`;
 const dialogEl=root.querySelector('#services46-dialog'),dialog=new window.SiteDialog(dialogEl),scroller=dialogEl.querySelector('[data-dialog-scroll]');
 // Reopening a tooltip requires a fresh input after the modal takes focus.
 const hoverAvailable = matchMedia('(any-hover: hover)');
 const tooltipButtons = root.querySelectorAll('[data-service-open]');
 let restoredOpener = null;
 let lastMousePosition = null;
 let pointerWasTouch = false;
 const hideTooltip = button => button.removeAttribute('data-tooltip-visible');
 for (const button of tooltipButtons) {
  button.addEventListener('focus', () => {
   if (!dialogEl.open && button !== restoredOpener && !pointerWasTouch &&
       hoverAvailable.matches && button.matches(':focus-visible')) {
    button.setAttribute('data-tooltip-visible', '');
   }
  });
  button.addEventListener('blur', () => hideTooltip(button));
  button.addEventListener('pointerleave', event => {
   if (event.pointerType === 'mouse') hideTooltip(button);
  });
 }
 document.addEventListener('pointerdown', event => {
  pointerWasTouch = event.pointerType === 'touch';
  if (pointerWasTouch) tooltipButtons.forEach(hideTooltip);
  if (event.pointerType === 'mouse') lastMousePosition = [event.clientX, event.clientY];
 }, true);
 document.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse') return;
  const [x, y] = [event.clientX, event.clientY];
  if (lastMousePosition?.[0] === x && lastMousePosition?.[1] === y) return;
  lastMousePosition = [x, y];
  pointerWasTouch = false;
  const button = event.target.closest('#экран-05 [data-service-open]');
  if (button && !dialogEl.open) button.setAttribute('data-tooltip-visible', '');
 }, true);
 document.addEventListener('keydown', event => {
  if (event.key === 'Tab' && !dialogEl.open) {
   restoredOpener = null;
   pointerWasTouch = false;
  }
 }, true);
 root.addEventListener('click',event=>{
  const opener=event.target.closest('[data-service-open]');
  if(!opener)return;
  const g=window.Услуги46.groups.find(x=>x.id===opener.dataset.serviceOpen),content=document.createElement('div');
  content.innerHTML=fill(g.html);
  // SiteDialog includes explicit tabindex controls when trapping focus.
  content.querySelectorAll('summary').forEach(summary=>summary.tabIndex=0);
  content.querySelectorAll('.s46-included summary>span').forEach(span=>{span.innerHTML='<svg class="s46-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 5 2 2 3-3M11 5h10M3 12l2 2 3-3M11 12h10M3 19l2 2 3-3M11 19h10"/></svg>';});
  const kinds={'Письменные консультации':'document','Личные устные консультации':'phone','Письма и обращения в ФНС':'letter','Досудебные налоговые споры':'shield','Отчётность по зарубежным счетам':'bank','Сопровождение деклараций':'document','Сопровождение обращений в ФНС':'letter','Другой формат работы':'monitor'};
  content.querySelectorAll('h4').forEach(h=>{if(kinds[h.textContent]){h.classList.add('s46-group-title');h.insertAdjacentHTML('afterbegin',icon(kinds[h.textContent]));}});
  restoredOpener = opener;
  tooltipButtons.forEach(hideTooltip);
  dialog.open({title:g.title,content,opener});dialogEl.dataset.serviceGroup=g.id;
 });
 dialogEl.addEventListener('click',event=>{
  let button=event.target.closest('.s46-tip-button');
  if(!button&&matchMedia('(max-width:700px)').matches)button=event.target.closest('.s46-row')?.querySelector('.s46-tip-button');
  if(!button)return;
  const row=button.closest('.s46-row'),before=row.getBoundingClientRect().top,wasOpen=button.getAttribute('aria-expanded')==='true';
  dialogEl.querySelectorAll('.s46-tip-button[aria-expanded="true"]').forEach(b=>{b.setAttribute('aria-expanded','false');document.getElementById(b.getAttribute('aria-controls')).hidden=true;});
  if(!wasOpen){button.setAttribute('aria-expanded','true');document.getElementById(button.getAttribute('aria-controls')).hidden=false;}
  // Preserve the selected row when the preceding explanation collapses.
  scroller.scrollTop+=row.getBoundingClientRect().top-before;
  const bounds=scroller.getBoundingClientRect(),rect=row.getBoundingClientRect();
  if(rect.top<bounds.top)scroller.scrollTop-=bounds.top-rect.top+8;
  else if(rect.bottom>bounds.bottom)scroller.scrollTop+=rect.bottom-bounds.bottom+8;
 });
 window.Services46={format,dialog,prices};
})();
