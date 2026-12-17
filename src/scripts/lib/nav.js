import { applyLang } from './i18n.js';

export function initNav() {
  const btn = document.getElementById('nav-menu-btn');
  const panel = document.getElementById('mc-mobile-nav');
  if (!btn || !panel) return;

  const label = btn.querySelector('[data-i18n="navMenuLabel"]');

  function setOpen(open) {
    btn.setAttribute('aria-expanded', String(open));
    panel.classList.toggle('is-open', open);
    panel.setAttribute('aria-hidden', String(!open));
  }

  function syncLabel() {
    if (label) btn.setAttribute('aria-label', label.textContent.trim());
  }

  syncLabel();
  if (label && typeof MutationObserver !== 'undefined') {
    new MutationObserver(syncLabel).observe(label, {
      childList: true,
      characterData: true,
      subtree: true,
    });
  }

  btn.addEventListener('click', () => {
    setOpen(btn.getAttribute('aria-expanded') !== 'true');
  });

  panel.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => setOpen(false));
  });

  panel.querySelectorAll('[data-lang]').forEach(pill => {
    pill.addEventListener('click', () => applyLang(pill.dataset.lang));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      btn.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (btn.getAttribute('aria-expanded') !== 'true') return;
    if (btn.contains(e.target) || panel.contains(e.target)) return;
    setOpen(false);
  });
}
