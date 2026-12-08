(() => {
 'use strict';
 const s02=document.querySelector('#экран-02');
 const process=document.querySelector('#экран-04'),tabs=process?[...process.querySelectorAll('[role=tab][data-service]')]:[],panels=process?[...process.querySelectorAll('[role=tabpanel]')]:[];
 function service(name,focus=false){const active=tabs.find(t=>t.dataset.service===name);if(!active)return;tabs.forEach(t=>{const on=t===active;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;});panels.forEach(p=>p.hidden=p.id!==active.getAttribute('aria-controls'));if(focus)active.focus({preventScroll:true});}
 tabs.forEach((t,i)=>{t.addEventListener('click',()=>service(t.dataset.service));t.addEventListener('keydown',e=>{let n;if(['ArrowRight','ArrowDown'].includes(e.key))n=(i+1)%tabs.length;if(['ArrowLeft','ArrowUp'].includes(e.key))n=(i+tabs.length-1)%tabs.length;if(e.key==='Home')n=0;if(e.key==='End')n=tabs.length-1;if(n!==undefined){e.preventDefault();service(tabs[n].dataset.service,true);}});});
 if(tabs.length)service('declaration');
 document.querySelectorAll('[data-open-service]').forEach(a=>a.addEventListener('click',()=>service(a.dataset.openService)));
 const entry=document.querySelector('#экран-1 .выбор-ситуации');if(entry){entry.addEventListener('click',e=>{e.preventDefault();location.hash='экран-02';const heading=s02.querySelector('h2');heading.tabIndex=-1;heading.focus({preventScroll:true});});entry.removeAttribute('aria-disabled');entry.removeAttribute('title');}
 document.querySelectorAll('[data-copy-phone]').forEach(button=>button.addEventListener('click',async()=>{const number='+7 961 126-35-77',status=document.querySelector('[data-copy-status]');try{if(navigator.clipboard&&isSecureContext)await navigator.clipboard.writeText(number);else{const t=document.createElement('textarea');t.value=number;t.style.position='fixed';t.style.opacity='0';document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();if(!ok)throw Error('copy');}if(status)status.textContent='Номер скопирован';}catch{if(status)status.textContent='Выделите и скопируйте номер: '+number;}}));
})();
