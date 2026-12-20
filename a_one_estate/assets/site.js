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
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('arrived');
      observer.unobserve(entry.target);
    }
  }), {threshold: .15});
  document.querySelectorAll('.stage').forEach(stage => observer.observe(stage));
}
