// نتایج جستجو: carousel های Swiper (محصول / پروژه / بلاگ)، reveal آیتم‌ها و هدر سفید بعد از اسکرول
const siteHeader = document.getElementById("site-header");
const mobile = window.matchMedia("(max-width: 767px)");

window.addEventListener(
  "scroll",
  () => siteHeader.toggleAttribute("data-scrolled", window.scrollY > 10),
  { passive: true }
);

// هر carousel: عرض اسلایدها با CSS تعیین می‌شود (slidesPerView: auto)؛ دسکتاپ فاصله 66px و شروع از x=100، موبایل فاصله 12px و شروع از x=20
if (window.Swiper) {
  document.querySelectorAll(".sr-swiper").forEach(el => {
    const pagination = el.querySelector(".rp-pagination");
    const config = {
      slidesPerView: "auto",
      spaceBetween: 66,
      slidesOffsetBefore: 100,
      slidesOffsetAfter: 100,
      grabCursor: true,
      freeMode: true,
      observer: true,
      observeParents: true,
      breakpoints: {
        0: { spaceBetween: 12, slidesOffsetBefore: 20, slidesOffsetAfter: 20, freeMode: false },
        768: { spaceBetween: 66, slidesOffsetBefore: 100, slidesOffsetAfter: 100, freeMode: true },
      },
    };
    // pagination فقط وقتی المانش وجود دارد (undefined باعث خطای Swiper می‌شود)
    if (pagination) config.pagination = { el: pagination, clickable: true };
    new Swiper(el, config);
  });
}

// آیتم‌ها هنگام وارد شدن به دید (با اسکرول عمودی یا کشیدن carousel) fade-up می‌شوند
let firstBatch = true;
const revealObserver = new IntersectionObserver(
  entries => {
    const visible = entries.filter(entry => entry.isIntersecting);
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const delay = firstBatch ? (mobile.matches ? 80 + visible.indexOf(entry) * 60 : 250 + visible.indexOf(entry) * 100) : 0;
      entry.target.style.transitionDelay = `${delay}ms`;
      entry.target.setAttribute("data-in", "");
      setTimeout(() => (entry.target.style.transitionDelay = ""), delay + 950);
      revealObserver.unobserve(entry.target);
    });
    firstBatch = false;
  },
  { threshold: 0.15 }
);
document.querySelectorAll("[data-reveal]").forEach(el => revealObserver.observe(el));
