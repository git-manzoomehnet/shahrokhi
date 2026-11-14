// Filter drawer on the product list. Markup lives in the HTML; JS only toggles data-open / aria-* attributes.
(() => {
const root = document.getElementById('filter-root');
const panel = document.getElementById('filter-panel');
const form = root.querySelector('[data-filter-form]');
const openers = document.querySelectorAll('[data-filter-open]');
let lastFocus = null;

const setOpen = (open) => {
  root.dataset.open = String(open);
  panel.setAttribute('aria-hidden', String(!open));
  openers.forEach((b) => b.setAttribute('aria-expanded', String(open)));
  document.body.classList.toggle('overflow-hidden', open);
  if (open) {
    lastFocus = document.activeElement;
    setTimeout(() => panel.querySelector('[data-filter-close]').focus({ preventScroll: true }), 50);
  } else if (lastFocus) {
    lastFocus.focus({ preventScroll: true });
  }
};

form.addEventListener('submit', (e) => e.preventDefault());
openers.forEach((b) => b.addEventListener('click', () => setOpen(true)));
root.querySelector('[data-filter-close]').addEventListener('click', () => setOpen(false));
root.querySelector('[data-filter-overlay]').addEventListener('click', () => setOpen(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && root.dataset.open === 'true') setOpen(false);
});

// groups: each one opens and closes independently
root.querySelectorAll('[data-filter-group]').forEach((btn) =>
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    document.getElementById(btn.getAttribute('aria-controls')).dataset.open = String(open);
  })
);

// apply: close the drawer and show how many filters are active on the opener button
const count = () => form.querySelectorAll('input[type=checkbox]:checked').length;
const updateBadge = () => {
  openers.forEach((b) => {
    let badge = b.querySelector('[data-filter-count]');
    if (!badge) return;
    badge.textContent = count();
    badge.hidden = count() === 0;
  });
};
root.querySelector('[data-filter-apply]').addEventListener('click', () => {
  updateBadge();
  setOpen(false);
});
form.addEventListener('reset', () => setTimeout(updateBadge, 0));

// keep Tab inside the open drawer
panel.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const items = [...panel.querySelectorAll('button, input, a[href]')].filter((el) => el.offsetParent !== null);
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
});
})();
