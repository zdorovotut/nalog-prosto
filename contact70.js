(()=>{'use strict';
const toggle=document.querySelector('.contact70-toggle'),menu=document.querySelector('.h29-menu-toggle'),layer=document.querySelector('.h29-drawer-layer');
// Old browsers keep contact access without invoking unsupported APIs/selectors.
if(typeof HTMLElement.prototype.showPopover!=='function'||typeof HTMLElement.prototype.hidePopover!=='function'){
 document.addEventListener('click',e=>{const a=e.target.closest('a[href]');const action=a&&['#экран-09','#экран-контакты'].includes(decodeURIComponent(a.getAttribute('href')))&&!a.closest('nav,.h29-brand')&&(a.hasAttribute('data-topic')||!a.closest('header,.h29-drawer'));
 if(!e.target.closest('.contact70-toggle')&&!action)return;
 e.preventDefault();e.stopImmediatePropagation();
 if(!layer.hidden)document.querySelector('.h29-drawer-close').click();
 const dialog=e.target.closest('dialog[open]');if(dialog){const closeButton=dialog.querySelector('[data-dialog-close]');if(closeButton)closeButton.click();else dialog.close();}
 const target=document.getElementById('экран-09');if(action&&a.dataset.topic)target.dataset.topic=a.dataset.topic;
 location.hash='экран-09';target.scrollIntoView({block:'start'});const heading=target.querySelector('h2');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
 },true);
 return;
}
const panel=document.createElement('div');panel.id='contact70-panel';panel.setAttribute('popover','manual');panel.setAttribute('role','group');panel.setAttribute('aria-label','Выберите мессенджер');
const sources=[...document.querySelectorAll('#экран-1 .h42-messengers a')];let opener=null,topic='';
function isOpen(){return panel.matches(':popover-open')}
function close(focus=false){if(isOpen())panel.hidePopover();if(focus&&opener?.isConnected)opener.focus({preventScroll:true});}
function position(){if(!isOpen())return;const r=opener.getBoundingClientRect(),w=panel.offsetWidth,h=panel.offsetHeight;panel.style.left=Math.max(8,Math.min(innerWidth-w-8,r.right-w))+'px';panel.style.top=Math.max(8,Math.min(innerHeight-h-8,r.bottom+10))+'px';}
function open(el){if(isOpen()&&opener===el){close(true);return;}close();if(!layer.hidden)document.querySelector('.h29-drawer-close').click();(el.closest('dialog[open]')||document.body).append(panel);opener=el;topic=el.dataset.topic||'';panel.dataset.topic=topic;
[...panel.querySelectorAll('a')].forEach((a,i)=>{const u=new URL(sources[i].href);if(topic&&['t.me','wa.me'].includes(u.hostname))u.searchParams.set('text',topic);a.href=u.href;});panel.showPopover();toggle.setAttribute('aria-expanded',String(el===toggle));position();panel.querySelector('a').focus({preventScroll:true});}
sources.forEach(a=>{const c=a.cloneNode(true);c.removeAttribute('id');c.setAttribute('aria-label',a.getAttribute('aria-label')||a.title||({'telegram':'Telegram','whatsapp':'WhatsApp','max':'MAX'}[[...a.classList].find(c=>['telegram','whatsapp','max'].includes(c))])||'Мессенджер');c.addEventListener('click',()=>{if(topic&&new URL(c.href).hostname==='max.ru'&&navigator.clipboard)navigator.clipboard.writeText(topic).catch(()=>{});close();});panel.append(c);});document.body.append(panel);
panel.addEventListener('toggle',()=>{if(!isOpen())toggle.setAttribute('aria-expanded','false');});
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');const action=a&&['#экран-09','#экран-контакты'].includes(decodeURIComponent(a.getAttribute('href')))&&!a.closest('nav,.h29-brand')&&(a.hasAttribute('data-topic')||!a.closest('header,.h29-drawer'));
if(e.target.closest('.contact70-toggle')||action){e.preventDefault();e.stopImmediatePropagation();open(action?a:toggle);}else if(!panel.contains(e.target))close();},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&isOpen()){e.preventDefault();e.stopImmediatePropagation();close(true);}},true);
addEventListener('resize',()=>{if(innerWidth>600&&opener===toggle)close();else position();});addEventListener('scroll',position,{passive:true,capture:true});
})();