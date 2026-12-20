const menu = document.querySelector('#menu');
const menuTrigger = document.querySelector('#open');
const close = document.querySelector('#close');
const desktop = matchMedia('(min-width: 80rem)');
menuTrigger.addEventListener('click', () => {
  menu.showModal();
  menuTrigger.setAttribute('aria-expanded', 'true');
});
close.addEventListener('click', () => menu.close());
menu.addEventListener('close', () => {
  menuTrigger.setAttribute('aria-expanded', 'false');
  if (!desktop.matches) menuTrigger.focus();
});
desktop.addEventListener('change', ({matches}) => {
  if (matches && menu.open) {
    menu.close();
    document.querySelector('.site-header nav a[aria-current]')?.focus();
  }
});

const notes=[...document.querySelectorAll(".chapter")], links=[...document.querySelectorAll(".chapter-nav a")], progress=document.querySelector("#reading-progress");
let pending=0;
function drawState(){
 let current=-1;
 notes.forEach((s,i)=>{if(s.getBoundingClientRect().top<=Math.max(150,innerHeight*.36))current=i});
 links.forEach((a,i)=>{if(i===current)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")});
 if(current>=0)notes[current].classList.add("is-active");
 const max=document.documentElement.scrollHeight-innerHeight;
 progress.style.setProperty("--read",max>0?Math.min(1,Math.max(0,scrollY/max)):0);
 pending=0;
}
const requestState=()=>{if(!pending)pending=requestAnimationFrame(drawState)};
addEventListener("scroll",requestState,{passive:true});addEventListener("resize",requestState);requestState();
document.querySelectorAll(".bookmark").forEach(button=>{
 const key="aoe:note:"+document.querySelector("#cover-title").textContent+":"+button.closest(".chapter").id;
 const show=on=>{button.setAttribute("aria-pressed",String(on));button.textContent=on?"Note saved on this device":"Save note on this device"};
 try{
  show(localStorage.getItem(key)==="1");button.hidden=false;
  button.addEventListener("click",()=>{const on=button.getAttribute("aria-pressed")!=="true";try{if(on)localStorage.setItem(key,"1");else localStorage.removeItem(key);show(on)}catch{button.textContent="Local storage unavailable";button.disabled=true}});
 }catch{}
});