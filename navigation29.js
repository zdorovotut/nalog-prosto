(() => {
 'use strict';
 const layer=document.querySelector('.h29-drawer-layer'),drawer=layer.querySelector('.h29-drawer');
 const toggle=document.querySelector('.h29-menu-toggle'),close=layer.querySelector('.h29-drawer-close');let previousOverflow='';
 function closeMenu(returnFocus=true){if(layer.hidden)return;layer.hidden=true;toggle.setAttribute('aria-expanded','false');document.body.style.overflow=previousOverflow;if(returnFocus)toggle.focus({preventScroll:true});}
 function openMenu(){previousOverflow=document.body.style.overflow;layer.hidden=false;toggle.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';close.focus({preventScroll:true});}
 toggle.addEventListener('click',()=>layer.hidden?openMenu():closeMenu());
 close.addEventListener('click',()=>closeMenu());layer.querySelector('.h29-drawer-scrim').addEventListener('click',()=>closeMenu());
 drawer.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeMenu();}if(e.key==='Tab'){const items=[...drawer.querySelectorAll('button,a[href]')],first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
 drawer.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>closeMenu(false)));
 function active(){const id=decodeURIComponent(location.hash.slice(1)||'экран-1');document.querySelectorAll('.h29-nav a,.h29-drawer nav a').forEach(a=>{if(decodeURIComponent(a.hash.slice(1))===id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}
 addEventListener('hashchange',active);active();
 matchMedia('(min-width:1280px)').addEventListener('change',e=>{if(e.matches)closeMenu(false);});
})();
