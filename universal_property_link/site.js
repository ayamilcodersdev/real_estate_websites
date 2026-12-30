const menu=document.querySelector("#menu"),openMenu=document.querySelector("#open"),desktop=matchMedia("(min-width:80rem)");
openMenu.addEventListener("click",()=>{menu.showModal();openMenu.setAttribute("aria-expanded","true")});
document.querySelector("#close").addEventListener("click",()=>menu.close());
menu.addEventListener("close",()=>{openMenu.setAttribute("aria-expanded","false");if(!desktop.matches)openMenu.focus()});
desktop.addEventListener("change",e=>{if(e.matches&&menu.open){menu.close();document.querySelector("header [aria-current]").focus()}});
const scenes=[...document.querySelectorAll(".narrative")],jumps=[...document.querySelectorAll(".chapter a")];let frame=0;
function updateScroll(){let active=-1;scenes.forEach((e,i)=>{if(e.getBoundingClientRect().top<innerHeight*.5)active=i});jumps.forEach((a,i)=>i===active?a.setAttribute("aria-current","location"):a.removeAttribute("aria-current"));if(active>=0)scenes[active].classList.add("onstage");const extent=document.documentElement.scrollHeight-innerHeight;document.querySelector("#progress").style.setProperty("--read",extent>0?Math.min(1,Math.max(0,scrollY/extent)):0);frame=0;}
const tick=()=>{if(!frame)frame=requestAnimationFrame(updateScroll)};addEventListener("scroll",tick,{passive:true});addEventListener("resize",tick);tick();
const panel=document.querySelector("#instrument");
if(panel){const key="upl-compass-v1",sliders=[...panel.querySelectorAll("input[type=range]")],items=[...panel.querySelectorAll("#rank li")],rank=panel.querySelector("#rank"),status=panel.querySelector("#storage-note");
 let saved;try{saved=JSON.parse(localStorage.getItem(key));if(!Array.isArray(saved)||saved.length!==4||!saved.every(x=>Number.isInteger(x)&&x>=1&&x<=5))saved=null;}catch{}
 sliders.forEach((s,i)=>{s.disabled=false;if(saved)s.value=saved[i]});
 function render(save){const vals=sliders.map(s=>Number(s.value));vals.forEach((v,i)=>document.querySelector("#o"+i).value=v);const d=vals.map(v=>16*v);document.querySelector("#shape").setAttribute("points",[[125,125-d[0]],[125+d[1],125],[125,125+d[2]],[125-d[3],125]].map(x=>x.join(",")).join(" "));
 const ordered=items.slice().sort((a,b)=>vals[Number(b.dataset.k)]-vals[Number(a.dataset.k)]||Number(a.dataset.k)-Number(b.dataset.k));let prev=-1,n=0;ordered.forEach((x,i)=>{const val=vals[Number(x.dataset.k)];if(val!==prev)n=i+1;prev=val;x.value=n;x.querySelector("b").textContent=["Access","Light","Movement","Questions"][Number(x.dataset.k)]+" · "+val+"/5";rank.append(x)});
 if(save)try{localStorage.setItem(key,JSON.stringify(vals));status.textContent="Priorities saved on this device only."}catch{status.textContent="Storage unavailable; changes remain on this page."}}
 sliders.forEach(s=>s.addEventListener("input",()=>render(true)));
 panel.querySelector(".actions").hidden=false;
 panel.querySelector("#reset").addEventListener("click",()=>{sliders.forEach(s=>s.value=3);try{localStorage.removeItem(key)}catch{}render(false);status.textContent="Priorities reset."});
 panel.querySelector("#print").addEventListener("click",()=>window.print());
 render(false);
}