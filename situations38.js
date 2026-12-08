(() => {
 'use strict';
 const section=document.getElementById('экран-02');
 const board=section.querySelector('.h28s02-board'),frame=section.querySelector('.h28s02-frame');
 const keys=[...section.querySelectorAll('.key')],answers=[...section.querySelectorAll('.response')];
 const homes=[...section.querySelectorAll('.h28s02-choice')],desktop=section.querySelector('.h28s02-responses');
 const list=section.querySelector('.choices'),mq=matchMedia('(max-width:899px)');
 let selected=mq.matches?null:2;
 function layout(){
  if(mq.matches){
   answers.forEach((a,i)=>{if(a.parentNode!==homes[i])homes[i].append(a);});
   board.style.transform='none';frame.style.height='auto';
  }else{
   answers.forEach(a=>{if(a.parentNode!==desktop)desktop.append(a);});
   const scale=Math.min(1,frame.clientWidth/1672);
   board.style.transform=`scale(${scale})`;frame.style.height=`${941*scale}px`;
  }
 }
 function render(){
  list.setAttribute('role',mq.matches?'group':'tablist');
  if(mq.matches)list.removeAttribute('aria-orientation');else list.setAttribute('aria-orientation','vertical');
  keys.forEach((key,i)=>{
   const on=i===selected;
   // aria-selected remains a material hook; semantics switch to disclosure buttons on mobile.
   key.setAttribute('aria-selected',String(on));
   if(mq.matches){key.removeAttribute('role');key.removeAttribute('aria-selected');key.setAttribute('aria-expanded',String(on));key.tabIndex=0;}
   else{key.setAttribute('role','tab');key.removeAttribute('aria-expanded');key.tabIndex=on?0:-1;}
   answers[i].setAttribute('role',mq.matches?'region':'tabpanel');answers[i].hidden=!on;
  });
  layout();
 }
 function keepStart(key,previousTop){
  // DOM changes are synchronous. Stop native anchoring/smooth scrolling competing with this correction.
  const header=document.querySelector('.h29-header');
  const ceiling=(header?header.getBoundingClientRect().bottom:0)+12;
  const desired=Math.max(ceiling,Math.min(previousTop,innerHeight-190));
  const delta=key.getBoundingClientRect().top-desired;
  if(Math.abs(delta)>.5)window.scrollTo({top:Math.max(0,scrollY+delta),behavior:'instant'});
 }
 function choose(i,keyboard=false){
  const key=keys[i],top=key.getBoundingClientRect().top;
  selected=mq.matches&&selected===i?null:i;
  render();
  if(keyboard)key.focus({preventScroll:true});
  if(mq.matches)keepStart(key,top);
 }
 keys.forEach((key,i)=>{
  key.addEventListener('click',()=>choose(i));
  key.addEventListener('keydown',e=>{
   let next;
   if(['ArrowRight','ArrowDown'].includes(e.key))next=(i+1)%keys.length;
   if(['ArrowLeft','ArrowUp'].includes(e.key))next=(i+keys.length-1)%keys.length;
   if(e.key==='Home')next=0;if(e.key==='End')next=keys.length-1;
   if(next===undefined)return;
   e.preventDefault();
   if(mq.matches){keys[next].focus({preventScroll:true});keepStart(keys[next],keys[next].getBoundingClientRect().top);}
   else choose(next,true);
  });
 });
 mq.addEventListener('change',()=>{selected=mq.matches?null:(selected??2);render();});
 new ResizeObserver(layout).observe(frame);document.fonts.ready.then(layout);
 render();
})();
