// Search results: three carousels. Phone: one card plus a peek of the next. Desktop: 3 cards per view (projects: 378px cards, the next one peeks in).
const nav = (k) => ({ nextEl: '[data-' + k + '-next]', prevEl: '[data-' + k + '-prev]' });

new Swiper('#sr-prod', {
  slidesPerView: 'auto',
  spaceBetween: 12,
  navigation: nav('srp'),
  breakpoints: { 768: { slidesPerView: 2, spaceBetween: 24 }, 1024: { slidesPerView: 3, spaceBetween: 28 } },
});

new Swiper('#sr-art', {
  slidesPerView: 'auto',
  spaceBetween: 12,
  navigation: nav('sra'),
  breakpoints: { 768: { slidesPerView: 2, spaceBetween: 30 }, 1024: { slidesPerView: 3, spaceBetween: 49 } },
});

new Swiper('#sr-proj', {
  slidesPerView: 'auto',
  spaceBetween: 12,
  navigation: nav('srj'),
  breakpoints: { 768: { spaceBetween: 40 }, 1024: { spaceBetween: 69 } },
});
