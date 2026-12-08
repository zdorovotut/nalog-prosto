(() => {
 'use strict';
 const button=document.getElementById('h42-copy-phone'),status=document.getElementById('h42-copy-status');
 if(!button||!status)return;
 let busy=false,timer;
 function fallback(text,container=document.body){
  const selection=getSelection(),ranges=selection?[...Array(selection.rangeCount)].map((_,i)=>selection.getRangeAt(i).cloneRange()):[],active=document.activeElement,area=document.createElement('textarea');
  area.value=text;area.readOnly=true;Object.assign(area.style,{position:'fixed',left:'0',top:'0',opacity:'0',fontSize:'16px',pointerEvents:'none'});container.append(area);area.select();area.setSelectionRange(0,text.length);
  let ok=false;try{ok=document.execCommand('copy');}finally{area.remove();if(active&&active.focus)active.focus({preventScroll:true});if(selection){selection.removeAllRanges();ranges.forEach(r=>selection.addRange(r));}}return ok;
 }
 window.NalogCopyPhone=async(button,status)=>{
  if(busy)return;busy=true;let ok=false;
  try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(button.dataset.number);ok=true;}}catch{}
  if(!ok){try{ok=fallback(button.dataset.number,button.closest('dialog')||document.body);}catch{}}
  clearTimeout(timer);status.textContent=ok?'Номер скопирован':'Выделите и скопируйте номер: '+button.dataset.number;timer=setTimeout(()=>status.textContent='',3200);busy=false;
 };
 button.addEventListener('click',()=>window.NalogCopyPhone(button,status));
})();
