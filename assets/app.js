/* FinStack site: the theme and the soft entrance of the case study. The bar, the contact card and the theme switch come from
   frame.js; the moving list of sections from soft.js. */
(() => {
  'use strict';
  const root = document.documentElement;
  const KEY = 'sameer-portfolio-theme';
  const saved = () => { try { return window.localStorage.getItem(KEY); } catch (_) { return null; } };
  const known = (theme) => theme === 'light' || theme === 'dark';

  function initTheme() {
    // The colour of the browser's own bar follows the page, whoever changes the theme
    const meta = document.querySelector('meta[name="theme-color"]');
    const paint = () => { if (meta && root.dataset.look !== 'neon') meta.content = root.dataset.theme === 'light' ? '#e7e5e1' : '#1b1c21'; };
    new MutationObserver(paint).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    if (known(saved()) && root.dataset.look !== 'neon') root.dataset.theme = saved();
    paint();

    // No saved choice: keep following the device. A choice made in another tab counts here too
    window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (event) => {
      if (!known(saved()) && root.dataset.look !== 'neon') root.dataset.theme = event.matches ? 'light' : 'dark';
    });
    window.addEventListener('storage', (event) => {
      if (event.key === KEY && known(event.newValue) && root.dataset.look !== 'neon') root.dataset.theme = event.newValue;
    });
  }

  function initReveal() {
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches || !('IntersectionObserver' in window)) return;
    const targets = [...document.querySelectorAll('.case-facts, .case-section, .next-project')];
    if (!targets.length) return;

    targets.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.setProperty('--reveal-delay', `${(i % 4) * 70}ms`);
    });
    // The classes are only needed while the part fades in
    function settle(el) {
      el.classList.remove('reveal', 'is-visible');
      el.style.removeProperty('--reveal-delay');
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        target.classList.add('is-visible');
        window.setTimeout(() => settle(target), 1200);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    targets.forEach((el) => observer.observe(el));
    // Safety net: if the observer never fires, nothing stays hidden
    window.setTimeout(() => targets.forEach((el) => { observer.unobserve(el); settle(el); }), 4000);
  }

  function init() {
    initTheme();
    initReveal();
    root.classList.add('enhanced');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
