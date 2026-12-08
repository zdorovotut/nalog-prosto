/* Reusable, content-agnostic modal. Public API: new SiteDialog(dialog).open({title,content,opener}); close(). */
(() => {
 'use strict';
 class SiteDialog {
  constructor(dialog){
   this.dialog=dialog;this.title=dialog.querySelector('[data-dialog-title]');this.body=dialog.querySelector('[data-dialog-content]');this.scrollArea=dialog.querySelector('[data-dialog-scroll]')||this.body;this.closeButton=dialog.querySelector('[data-dialog-close]');
   this.closeButton.addEventListener('click',()=>this.close());
   dialog.addEventListener('keydown',event=>{
    if(event.key!=='Tab'||event.altKey||event.ctrlKey||event.metaKey)return;
    const items=[...dialog.querySelectorAll('a[href],button,input,select,textarea,[tabindex]')].filter(element=>!element.matches(':disabled')&&element.tabIndex>=0&&element.getClientRects().length&&!element.closest('[inert]'));
    const first=items[0],last=items[items.length-1];
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
   });
   dialog.addEventListener('cancel',event=>{event.preventDefault();this.close();});
   dialog.addEventListener('close',()=>{if(!dialog.open)this.restore();});
  }
  open({title,content,opener=document.activeElement}){
   if(!this.dialog.open){
    this.position={x:scrollX,y:scrollY};this.bodyStyle=document.body.getAttribute('style');this.rootStyle=document.documentElement.getAttribute('style');
    const width=document.documentElement.clientWidth;
    document.body.style.position='fixed';document.body.style.top=`-${this.position.y}px`;document.body.style.left=`-${this.position.x}px`;document.body.style.width=`${width}px`;
    document.documentElement.style.overflow='hidden';
   }
   this.opener=opener;this.title.textContent=title;this.body.replaceChildren(...[...content.childNodes].map(node=>node.cloneNode(true)));
   if(!this.dialog.open)this.dialog.showModal();
   this.scrollArea.scrollTop=0;this.closeButton.focus({preventScroll:true});
  }
  close(){if(this.dialog.open){this.dialog.close();this.restore();}}
  restore(){
   if(!this.position)return;
   for(const [element,value] of [[document.body,this.bodyStyle],[document.documentElement,this.rootStyle]]){
    if(value===null)element.removeAttribute('style');else element.setAttribute('style',value);
   }
   const position=this.position;this.position=null;
   scrollTo({left:position.x,top:position.y,behavior:'instant'});
   if(this.opener?.isConnected)this.opener.focus({preventScroll:true});
  }
 }
 window.SiteDialog=SiteDialog;
})();
