(() => {
  const toggle = document.querySelector('.menu-toggle');
  const overlay = document.getElementById('mobile-menu');
  if (toggle && overlay) {
    const close = overlay.querySelector('.menu-close');
    const allFocus = () => [...overlay.querySelectorAll('a,button')].filter(el => !el.hidden);
    let previousFocus = null;
    function openMenu() {
      previousFocus = document.activeElement;
      overlay.hidden = false;
      document.body.classList.add('menu-open');
      toggle.setAttribute('aria-expanded', 'true');
      close.focus();
    }
    function closeMenu() {
      overlay.hidden = true;
      document.body.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false');
      (previousFocus && previousFocus.isConnected ? previousFocus : toggle).focus();
    }
    toggle.addEventListener('click', () => overlay.hidden ? openMenu() : closeMenu());
    close.addEventListener('click', closeMenu);
    overlay.addEventListener('click', event => {
      if (event.target === overlay || event.target.classList.contains('menu-scrim')) closeMenu();
      if (event.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', event => {
      if (overlay.hidden) return;
      if (event.key === 'Escape') { event.preventDefault(); closeMenu(); }
      if (event.key !== 'Tab') return;
      const focusable = allFocus();
      const first = focusable[0], last = focusable[focusable.length-1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    });
    matchMedia('(min-width: 1051px)').addEventListener('change', e => {
      if (e.matches && !overlay.hidden) closeMenu();
    });
  }

  const bands = document.querySelectorAll('.band');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    }, {threshold: .12, rootMargin: '0px 0px -7% 0px'});
    bands.forEach(band => observer.observe(band));
  }

  const out = document.querySelector('.progress');
  const boxes = [...document.querySelectorAll('.checkpoint input')];
  if (out && boxes.length) {
    const update = () => {
      out.hidden = false;
      out.textContent = boxes.filter(box => box.checked).length + ' of ' + boxes.length + ' checkpoints checked';
    };
    boxes.forEach(box => box.addEventListener('change', update));
    update();
  }
})();