const menu=document.querySelector('#menu');
document.querySelector('#open').addEventListener('click',()=>menu.showModal());
document.querySelector('#close').addEventListener('click',()=>menu.close());
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver'in window){const o=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('arrived');o.unobserve(x.target)}}),{threshold:.15});document.querySelectorAll('.stage').forEach(x=>o.observe(x));}
