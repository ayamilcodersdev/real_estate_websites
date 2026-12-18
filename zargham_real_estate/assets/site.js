(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.2 });
  document.querySelectorAll('.band').forEach(card => observer.observe(card));
})();

// Local checklist status
(() => {
 const out=document.querySelector('.progress');
 const boxes=Array.from(document.querySelectorAll('.checkpoint input'));
 if (!out||!boxes.length) return;
 const update=()=>{out.hidden=false;out.textContent=boxes.filter(box=>box.checked).length+' of '+boxes.length+' checkpoints checked';};
 boxes.forEach(box=>box.addEventListener('change', update));
 update();
})();
