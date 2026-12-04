(function () {
  'use strict';

  const nav = document.querySelector('nav');
  const toggle = nav && nav.querySelector('[data-menu-toggle]');
  if (!nav || !toggle) return;

  function setOpen(open) {
    nav.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    toggle.querySelector('.nav-toggle-icon').textContent = open ? '×' : '☰';
  }

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  nav.addEventListener('click', function (event) {
    const link = event.target.closest('a');
    if (link && !link.hasAttribute('data-noop')) setOpen(false);
  });

  document.addEventListener('click', function (event) {
    if (nav.classList.contains('nav-open') && !nav.contains(event.target)) setOpen(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape' || !nav.classList.contains('nav-open')) return;
    setOpen(false);
    toggle.focus();
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) setOpen(false);
  });
})();
