// accordions
document.querySelectorAll('[data-acc]').forEach((acc) => {
  const btn = acc.querySelector('[data-acc-toggle]');
  btn.addEventListener('click', () => {
    const open = acc.dataset.open !== 'true';
    acc.dataset.open = String(open);
    btn.setAttribute('aria-expanded', open);
  });
});

// gallery
const galDots = document.querySelectorAll('[data-gal-dot]');
const gallery = new Swiper('#gal-swiper', {
  slidesPerView: 'auto',
  spaceBetween: 10,
});
gallery.on('slideChange', () => {
  galDots.forEach((dot, i) => {
    dot.dataset.active = i === gallery.activeIndex ? 'true' : 'false';
  });
});
galDots.forEach((dot) => {
  dot.addEventListener('click', () => gallery.slideTo(Number(dot.dataset.galDot)));
});

// colour palette
const palette = new Swiper('#sw-swiper', {
  slidesPerView: 'auto',
  spaceBetween: 17,
  slidesOffsetBefore: 0,
  breakpoints: { 0: { spaceBetween: 10, slidesOffsetBefore: 20, slidesOffsetAfter: 20 }, 1024: { spaceBetween: 17, slidesOffsetBefore: 0, slidesOffsetAfter: 0 } },
  navigation: { nextEl: '[data-sw-next]', prevEl: '[data-sw-prev]' },
});

// related products / projects
new Swiper('#rel-swiper', { slidesPerView: 'auto', spaceBetween: 12 });
new Swiper('#rp-swiper', { slidesPerView: 'auto', spaceBetween: 17 });

// showcase hotspots + parallax
const showcase = document.getElementById('showcase');
const hotspots = showcase.querySelectorAll('[data-hotspot]');
hotspots.forEach((spot) => {
  const btn = spot.querySelector('[data-hotspot-toggle]');
  btn.addEventListener('click', () => {
    const open = spot.dataset.open !== 'true';
    hotspots.forEach((other) => {
      other.dataset.open = 'false';
      other.querySelector('[data-hotspot-toggle]').setAttribute('aria-expanded', 'false');
    });
    spot.dataset.open = String(open);
    btn.setAttribute('aria-expanded', open);
  });
});
const parallaxImg = showcase.querySelector('[data-parallax]');
let parallaxTick = false;
const updateParallax = () => {
  parallaxTick = false;
  const rect = showcase.getBoundingClientRect();
  const progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
  parallaxImg.style.setProperty('--py', Math.max(-95, Math.min(95, -progress * 90)).toFixed(1));
};
window.addEventListener(
  'scroll',
  () => {
    if (!parallaxTick) {
      parallaxTick = true;
      requestAnimationFrame(updateParallax);
    }
  },
  { passive: true }
);
updateParallax();

// share dialog
const shareDialog = document.getElementById('share-dialog');
const shareUrl = shareDialog.querySelector('[data-share-url]');
const shareStatus = shareDialog.querySelector('[data-share-status]');
const shareLinks = {
  telegram: (u, t) => 'https://t.me/share/url?url=' + u + '&text=' + t,
  whatsapp: (u, t) => 'https://wa.me/?text=' + t + '%20' + u,
  linkedin: (u) => 'https://www.linkedin.com/sharing/share-offsite/?url=' + u,
};
document.querySelector('[data-share]').addEventListener('click', () => {
  const u = encodeURIComponent(location.href);
  const t = encodeURIComponent(document.title);
  shareUrl.value = location.href;
  shareStatus.hidden = true;
  shareDialog.querySelectorAll('[data-share-link]').forEach((a) => {
    a.href = shareLinks[a.dataset.shareLink](u, t);
  });
  shareDialog.showModal();
});
shareDialog.querySelector('[data-share-close]').addEventListener('click', () => shareDialog.close());
shareDialog.addEventListener('click', (e) => {
  if (e.target === shareDialog) shareDialog.close();
});
shareDialog.querySelector('[data-share-copy]').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(shareUrl.value);
  } catch (err) {
    shareUrl.select();
    document.execCommand('copy');
  }
  shareStatus.hidden = false;
});

if (window.Fancybox) Fancybox.bind('[data-fancybox]', {});
