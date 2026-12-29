const trigger=document.querySelector("#open"), dialog=document.querySelector("#navigation");
trigger.addEventListener("click",()=>{dialog.showModal();trigger.setAttribute("aria-expanded","true")});
document.querySelector("#close").addEventListener("click",()=>dialog.close());
const desktop=matchMedia("(min-width:80rem)");
dialog.addEventListener("close",()=>{trigger.setAttribute("aria-expanded","false");if(!desktop.matches)trigger.focus()});
desktop.addEventListener("change",e=>{if(e.matches&&dialog.open){dialog.close();document.querySelector(".top nav [aria-current]").focus()}});
const jump=[...document.querySelectorAll(".jumps a")];
if("IntersectionObserver" in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add("seen");jump.forEach(a=>a.getAttribute("href")==="#"+e.target.id?a.setAttribute("aria-current","location"):a.removeAttribute("aria-current"));}),{rootMargin:"-29% 0px -57% 0px"});document.querySelectorAll(".essay").forEach(x=>io.observe(x));}
const list=document.querySelector("#items");
if(list){
 const items=[...list.children], key="visit-sequence-v1", status=document.querySelector("#status");
 function update(){[...list.children].forEach((x,i)=>x.querySelectorAll("[data-move]").forEach((b,j)=>b.setAttribute("aria-disabled",String(j===0?i===0:i===items.length-1))));}
 function save(){try{localStorage.setItem(key,JSON.stringify([...list.children].map(x=>[x.dataset.key,x.querySelector("input").checked])));}catch{status.textContent+=" Local storage unavailable.";}}
 try{const saved=JSON.parse(localStorage.getItem(key));if(Array.isArray(saved)&&saved.length===items.length&&saved.every(x=>Array.isArray(x)&&items.some(el=>el.dataset.key===x[0]))&&new Set(saved.map(x=>x[0])).size===items.length)saved.forEach(([id,checked])=>{const el=items.find(x=>x.dataset.key===id);el.querySelector("input").checked=checked===true;list.append(el);});}catch{}
 list.querySelectorAll(".moves").forEach(x=>x.hidden=false);
 document.querySelector(".commands").hidden=false;
 list.addEventListener("click",e=>{const b=e.target.closest("[data-move]");if(!b||b.getAttribute("aria-disabled")==="true")return;const x=b.closest("li");if(b.dataset.move==="-1")list.insertBefore(x,x.previousElementSibling);else list.insertBefore(x.nextElementSibling,x);b.focus();update();status.textContent="Order updated.";save();});
 list.addEventListener("change",()=>{status.textContent="Checklist updated.";save()});
 document.querySelector("#print").addEventListener("click",()=>window.print());
 document.querySelector("#reset").addEventListener("click",()=>{items.forEach(x=>{x.querySelector("input").checked=false;list.append(x)});try{localStorage.removeItem(key)}catch{}update();status.textContent="Checklist reset.";});
 update();
}