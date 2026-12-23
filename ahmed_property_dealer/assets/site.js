'use strict';
const menu=document.querySelector('#menu'), dialog=document.querySelector('#overlay'), closer=document.querySelector('#close');
if(menu&&dialog&&typeof dialog.showModal==='function'){
 document.documentElement.classList.add('js');
 menu.hidden=false;
 const close=()=>{if(dialog.open)dialog.close()};
 menu.addEventListener('click',()=>{dialog.showModal();menu.setAttribute('aria-expanded','true');document.body.classList.add('menu-open');closer.focus()});
 closer.addEventListener('click',close);
 dialog.addEventListener('close',()=>{document.body.classList.remove('menu-open');menu.setAttribute('aria-expanded','false');menu.focus()});
 dialog.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',close));
 const desktop=matchMedia('(min-width:1000px)');desktop.addEventListener('change',e=>{if(e.matches)close()});
}
if('IntersectionObserver' in window){
 const obs=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.add('in-view');obs.unobserve(e.target)}}},{threshold:.22});
 document.querySelectorAll('.chapter').forEach(s=>obs.observe(s));
}
const list=document.querySelector('.checklist'), status=document.querySelector('#check-status');
if(list&&status){const tally=()=>{const all=[...list.querySelectorAll('input')];status.textContent=all.filter(x=>x.checked).length+' of '+all.length+' prompts checked on this device only.'};list.addEventListener('change',tally);tally();}
