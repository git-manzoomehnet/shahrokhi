// intro text: collapsed on phones, "مشاهده بیشتر / مشاهده کمتر" toggle
const more = document.querySelector('[data-more]');
const moreBtn = more.querySelector('[data-more-toggle]');
const moreLabel = more.querySelector('[data-more-label]');
moreBtn.addEventListener('click', () => {
  const open = more.dataset.open !== 'true';
  more.dataset.open = String(open);
  moreBtn.setAttribute('aria-expanded', String(open));
  moreLabel.textContent = open ? 'مشاهده کمتر' : 'مشاهده بیشتر';
});
