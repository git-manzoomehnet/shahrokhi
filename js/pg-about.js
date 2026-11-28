// About page: vision/mission tabs + three carousels (partners, gallery, certificates) + lightbox.
document.querySelectorAll('[data-tabs]').forEach((root) => {
  const tabs = [...root.querySelectorAll('[data-tab]')];
  tabs.forEach((tab) =>
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        document.getElementById(t.getAttribute('aria-controls')).dataset.open = String(on);
      });
    })
  );
});

// partner logos: continuous slow marquee
new Swiper('#about-partners', {
  slidesPerView: 'auto',
  spaceBetween: 24,
  loop: true,
  speed: 4500,
  allowTouchMove: true,
  autoplay: { delay: 0, disableOnInteraction: false, pauseOnMouseEnter: true },
});

// carousels with 3 real items (shown twice so the loop always has neighbours on both sides); dots are static buttons
const bindDots = (swiper, key, total) => {
  const dots = [...document.querySelectorAll('[data-' + key + '-dot]')];
  const sync = () => dots.forEach((d, i) => (d.dataset.active = String(i === swiper.realIndex % total)));
  swiper.on('slideChange', sync);
  dots.forEach((d, i) => d.addEventListener('click', () => swiper.slideToLoop(i)));
  sync();
};

// gallery: centred image with dimmed neighbours (one full image on phones)
const gallery = new Swiper('#about-gallery', {
  slidesPerView: 1,
  loop: true,
  navigation: { nextEl: '[data-gal-next]', prevEl: '[data-gal-prev]' },
  breakpoints: { 768: { slidesPerView: 'auto', centeredSlides: true, spaceBetween: 12 } },
});
bindDots(gallery, 'gal', 3);

// certificates: active one in the centre and larger
// certificates: same setup as the reference demo (3 per view, centred, loop; the centred slide is scaled up). loopAdditionalSlides must stay below the slide count, otherwise Swiper disables the loop
const certs = new Swiper('#about-certs', {
  spaceBetween: 1,
  slidesPerView: 1,
  breakpoints: { 768: { slidesPerView: 3 } },
  centeredSlides: true,
  roundLengths: true,
  loop: true,
  loopAdditionalSlides: 3,
  speed: 500,
  autoplay: { delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true },
});
bindDots(certs, 'cert', 3);

if (window.Fancybox) Fancybox.bind('[data-fancybox]', {});
