// لیست محصولات: reveal با اسکرول، نشانگر scroll down، هدر موبایل و bottom sheet دسته‌بندی‌ها
const scroller = document.getElementById("list-scroll");
const hint = document.getElementById("scroll-hint");
const siteHeader = document.getElementById("site-header");
const mobile = window.matchMedia("(max-width: 767px)");

// آیتم‌ها fade-up می‌شوند؛ دسته اول (لود صفحه) با تأخیر پله‌ای، بعدی‌ها (اسکرول) بدون تأخیر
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
  { root: mobile.matches ? null : scroller, threshold: 0.15 }
);
document.querySelectorAll("[data-reveal]").forEach(el => revealObserver.observe(el));

scroller.addEventListener(
  "scroll",
  () => hint.toggleAttribute("data-hidden", scroller.scrollTop > 40),
  { passive: true }
);

// موبایل: پس‌زمینه هدر بعد از اسکرول سفید می‌شود
window.addEventListener(
  "scroll",
  () => siteHeader.toggleAttribute("data-scrolled", window.scrollY > 10),
  { passive: true }
);

// موبایل: bottom sheet دسته‌بندی‌ها
const panel = document.getElementById("filter-panel");
const backdrop = document.querySelector("[data-sheet-backdrop]");
document.querySelectorAll("[data-sheet-toggle]").forEach(btn => {
  btn.addEventListener("click", () => {
    const open = !panel.hasAttribute("data-open");
    panel.toggleAttribute("data-open", open);
    backdrop.toggleAttribute("data-open", open);
    document.documentElement.toggleAttribute("data-menu-open", open);
  });
});
