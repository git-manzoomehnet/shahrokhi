// hero
const dots = document.querySelectorAll('[data-hero-dot]');
const hero = new Swiper('#hero', {
  effect: 'fade',
  fadeEffect: { crossFade: true },
  speed: 2000,
  rewind: true,
  autoplay: { delay: 5000, disableOnInteraction: false },
});
hero.on('slideChange', () => {
  dots.forEach((dot, i) => {
    dot.dataset.active = i === hero.realIndex ? 'true' : 'false';
  });
});
dots.forEach((dot) => {
  dot.addEventListener('click', () => hero.slideTo(Number(dot.dataset.heroDot)));
});

// categories accordion
const catList = document.getElementById('cat-list');
const catItems = [...catList.children];
const setCat = (event) => {
  const closest = event.target.closest('li');
  if (!closest || closest.dataset.active === 'true') return;
  const index = catItems.indexOf(closest);
  const cols = catItems
    .map((item, i) => {
      item.dataset.active = String(i === index);
      return i === index ? '4fr' : '1fr';
    })
    .join(' ');
  catList.style.setProperty('grid-template-columns', cols);
};
const syncCatWidth = () => {
  const w = Math.max(...catItems.map((item) => item.offsetWidth));
  catList.style.setProperty('--article-width', w);
};
catList.addEventListener('focus', setCat, true);
catList.addEventListener('click', setCat);
catList.addEventListener('pointermove', setCat);
window.addEventListener('resize', syncCatWidth);
syncCatWidth();

// projects: hovered column swaps the full-bleed background
const projList = document.getElementById('proj-list');
const projItems = [...projList.children];
const projBgs = document.querySelectorAll('[data-proj-bg]');
const setProj = (event) => {
  const closest = event.target.closest('[data-proj-item]');
  if (!closest) return;
  const index = closest.dataset.projItem;
  projItems.forEach((item) => {
    item.dataset.active = String(item.dataset.projItem === index);
  });
  projBgs.forEach((bg) => {
    bg.dataset.active = String(bg.dataset.projBg === index);
  });
};
projList.addEventListener('focus', setProj, true);
projList.addEventListener('click', setProj);
projList.addEventListener('pointerover', setProj);

// showcase: hotspots + parallax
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

// mobile swipers (categories, services)
const mobileQuery = window.matchMedia('(max-width: 767px)');
const svcDots = document.querySelectorAll('[data-svc-dot]');
let catSwiper = null;
let svcSwiper = null;
const syncMobileSwipers = () => {
  if (mobileQuery.matches) {
    if (!catSwiper) {
      catSwiper = new Swiper('#cat-swiper', {
        slidesPerView: 'auto',
        spaceBetween: 10,
        slidesOffsetBefore: 20,
        slidesOffsetAfter: 20,
      });
    }
    if (!svcSwiper) {
      svcSwiper = new Swiper('#svc-swiper', { slidesPerView: 1, spaceBetween: 12, autoHeight: true });
      svcSwiper.on('slideChange', () => {
        svcDots.forEach((dot, i) => {
          dot.dataset.active = i === svcSwiper.realIndex ? 'true' : 'false';
        });
      });
    }
  } else {
    if (catSwiper) catSwiper.destroy(true, true);
    if (svcSwiper) svcSwiper.destroy(true, true);
    catSwiper = null;
    svcSwiper = null;
  }
};
svcDots.forEach((dot) => {
  dot.addEventListener('click', () => svcSwiper && svcSwiper.slideTo(Number(dot.dataset.svcDot)));
});
mobileQuery.addEventListener('change', syncMobileSwipers);
syncMobileSwipers();
