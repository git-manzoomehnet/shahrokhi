// صفحه جزئیات محصول: تب‌ها، reveal آیتم‌ها، Swiper، Fancybox، share و هدر موبایل
const pshow = document.getElementById("pshow");
const scroller = document.getElementById("pshow-scroll");
const hint = document.getElementById("scroll-hint");
const siteHeader = document.getElementById("site-header");
const mobile = window.matchMedia("(max-width: 767px)");

// آیتم‌های هر تب (related product / related project) و بخش‌های موبایل fade-up می‌شوند
let firstBatch = true;
const revealObserver = new IntersectionObserver(
  entries => {
    const visible = entries.filter(entry => entry.isIntersecting);
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const delay = firstBatch ? (mobile.matches ? 80 + visible.indexOf(entry) * 60 : 350 + visible.indexOf(entry) * 100) : 0;
      entry.target.style.transitionDelay = `${delay}ms`;
      entry.target.setAttribute("data-in", "");
      setTimeout(() => (entry.target.style.transitionDelay = ""), delay + 950);
      revealObserver.unobserve(entry.target);
    });
    firstBatch = false;
  },
  { root: mobile.matches ? null : scroller, threshold: 0.15 }
);
const revealItems = document.querySelectorAll("[data-reveal]");
revealItems.forEach(el => revealObserver.observe(el));

// تب‌ها: data-tab روی main؛ آیتم‌های تب جدید دوباره با افکت می‌آیند
document.querySelectorAll("[data-tab-button]").forEach(button => {
  button.addEventListener("click", () => {
    pshow.dataset.tab = button.dataset.tabButton;
    scroller.scrollTo({ top: 0 });
    firstBatch = true;
    revealItems.forEach(el => {
      el.removeAttribute("data-in");
      revealObserver.observe(el);
    });
  });
});

scroller.addEventListener(
  "scroll",
  () => hint.toggleAttribute("data-hidden", scroller.scrollTop > 40),
  { passive: true }
);
window.addEventListener(
  "scroll",
  () => siteHeader.toggleAttribute("data-scrolled", window.scrollY > 10),
  { passive: true }
);

// Fancybox: گالری محصول و پنجره share
if (window.Fancybox) {
  Fancybox.bind("[data-fancybox]", {});
}

// Swiper: گالری محصول (همه سایزها) و carousel های موبایل
if (window.Swiper) {
  document.querySelectorAll(".pswiper").forEach(el => {
    const type = el.dataset.pswiper;
    const pagination = el.querySelector(".rp-pagination");
    const config = { observer: true, observeParents: true };
    if (type === "products") {
      Object.assign(config, { slidesPerView: "auto", spaceBetween: 8, slidesOffsetBefore: 20, slidesOffsetAfter: 20 });
    } else {
      Object.assign(config, { slidesPerView: 1, spaceBetween: 12 });
      if (pagination) config.pagination = { el: pagination, clickable: true };
    }
    new Swiper(el, config);
  });
}

// share: لینک شبکه‌ها و کپی آدرس صفحه
const url = encodeURIComponent(location.href);
const title = encodeURIComponent(document.title);
const targets = {
  telegram: `https://t.me/share/url?url=${url}&text=${title}`,
  whatsapp: `https://wa.me/?text=${title}%20${url}`,
  instagram: "https://www.instagram.com/",
};
document.querySelectorAll("[data-share]").forEach(link => link.setAttribute("href", targets[link.dataset.share]));
document.querySelectorAll("[data-share-url]").forEach(el => (el.textContent = location.href));
const copyButton = document.querySelector("[data-share-copy]");
if (copyButton) {
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      copyButton.textContent = "copied";
    } catch {
      copyButton.textContent = "copy failed";
    }
    setTimeout(() => (copyButton.textContent = "copy link"), 1500);
  });
}
