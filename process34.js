(() => {
 'use strict';
 const section=document.getElementById('экран-04');if(!section)return;
 const media=matchMedia('(max-width:900px)');
 const list=section.querySelector('.h31-tabs');
 const tabs=[...section.querySelectorAll('[data-stage]')];
 const panels=[...section.querySelectorAll('.h31-panel')];
 const cards=[...section.querySelectorAll('[data-result-open]')];
 const contact=section.querySelector('.h34-mobile-contact'),contactLink=contact.querySelector('a');
 const defaultTopic=contactLink.dataset.topic;
 const modal=new SiteDialog(section.querySelector('dialog[data-ui-dialog]'));
 let active=media.matches?null:'request';
 function render(){
  const mobile=media.matches;if(!mobile&&active===null)active='request';
  list.setAttribute('role',mobile?'group':'tablist');
  tabs.forEach(tab=>{
   const on=tab.dataset.stage===active;
   if(mobile){tab.removeAttribute('role');tab.removeAttribute('aria-selected');tab.setAttribute('aria-expanded',String(on));tab.tabIndex=0;}
   else{tab.setAttribute('role','tab');tab.removeAttribute('aria-expanded');tab.setAttribute('aria-selected',String(on));tab.tabIndex=on?0:-1;}
  });
  panels.forEach(panel=>{
   const on=panel.id===`h31-stage-${active}`;panel.hidden=!on;panel.inert=!on;panel.setAttribute('aria-hidden',String(!on));panel.setAttribute('role',mobile?'region':'tabpanel');
  });
  contact.hidden=!mobile;contact.inert=!mobile;
  contactLink.dataset.topic=(active&&section.querySelector(`#h31-stage-${active} .h31-next`)?.dataset.topic)||defaultTopic;
 }
 function activate(name,focus=false,toggle=false){
  const tab=tabs.find(item=>item.dataset.stage===name);if(!tab)return;
  active=media.matches&&toggle&&active===name?null:name;render();
  if(focus)tab.focus({preventScroll:true});
 }
 function openResult(name){
  const card=cards.find(item=>item.dataset.resultOpen===name);if(!card)return;
  const source=document.getElementById(card.dataset.dialogSource);
  cards.forEach(item=>item.classList.toggle('h33-card--chosen',item===card));
  modal.open({title:source.dataset.dialogTitle,content:source.querySelector('[data-dialog-body]'),opener:card});
 }
 tabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>activate(tab.dataset.stage,false,true));
  tab.addEventListener('keydown',event=>{
   let next;if(event.key==='ArrowRight')next=(index+1)%tabs.length;if(event.key==='ArrowLeft')next=(index+tabs.length-1)%tabs.length;
   if(event.key==='Home')next=0;if(event.key==='End')next=tabs.length-1;
   if(media.matches){if(event.key==='ArrowDown')next=(index+2)%tabs.length;if(event.key==='ArrowUp')next=(index+tabs.length-2)%tabs.length;}
   if(next!==undefined){event.preventDefault();if(media.matches)tabs[next].focus({preventScroll:true});else activate(tabs[next].dataset.stage,true);}
  });
 });
 cards.forEach(card=>card.addEventListener('click',()=>openResult(card.dataset.resultOpen)));
 document.querySelectorAll('[data-open-service]').forEach(link=>link.addEventListener('click',event=>{
  const name=link.dataset.openService;if(!cards.some(card=>card.dataset.resultOpen===name))return;
  event.preventDefault();activate('result');
  const previousUrl=location.href;history.replaceState(history.state,'',link.hash);dispatchEvent(new HashChangeEvent('hashchange',{oldURL:previousUrl,newURL:location.href}));
  section.scrollIntoView({behavior:'instant',block:'start'});openResult(name);
 }));
 media.addEventListener('change',render);
 section.classList.add('h31-enhanced','h33-enhanced','h34-enhanced');render();
})();
