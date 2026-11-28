// category filter: همه / مقاله / رویداد. Markup is static; JS only toggles the hidden attribute and aria-pressed.
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const items = [...document.querySelectorAll('[data-type]')];
const emptyMsg = document.querySelector('[data-empty]');

const firstFeatured = document.querySelector('[data-featured]');

const applyFilter = (kind) => {
  let visible = 0;
  items.forEach((el) => {
    let show = kind === 'all' || el.dataset.type === kind;
    // in "all" only the first featured post is shown; each category shows its own featured post
    if (kind === 'all' && el.hasAttribute('data-featured') && el !== firstFeatured) show = false;
    el.hidden = !show;
    if (show) visible += 1;
  });
  filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === kind)));
  emptyMsg.hidden = visible > 0;
};

filterButtons.forEach((b) => b.addEventListener('click', () => applyFilter(b.dataset.filter)));
