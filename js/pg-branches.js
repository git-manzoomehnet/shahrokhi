// Branches: list <-> map. Markup is static; JS only sets data-active / data-hover / aria-expanded on existing tags.
const buttons = [...document.querySelectorAll('button[data-province]')];
const regions = [...document.querySelectorAll('.iran-map [data-branch]')];
const regionOf = (id) => document.querySelector('.iran-map [data-province="' + id + '"]');

const syncMap = () => {
  regions.forEach((r) => (r.dataset.active = 'false'));
  const openBtn = buttons.find((b) => b.getAttribute('aria-expanded') === 'true');
  if (openBtn) regionOf(openBtn.dataset.province).dataset.active = 'true';
};

// list -> map (pg-common.js has already toggled aria-expanded when this runs)
buttons.forEach((b) => {
  b.addEventListener('click', syncMap);
  b.addEventListener('mouseenter', () => (regionOf(b.dataset.province).dataset.hover = 'true'));
  b.addEventListener('mouseleave', () => (regionOf(b.dataset.province).dataset.hover = 'false'));
});

// map -> list
regions.forEach((r) => {
  const open = () => {
    const btn = buttons.find((b) => b.dataset.province === r.dataset.province);
    if (btn.getAttribute('aria-expanded') !== 'true') btn.click();
    btn.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  r.addEventListener('click', open);
  r.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      open();
    }
  });
});
