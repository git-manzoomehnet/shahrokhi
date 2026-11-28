// آیتم‌ها وقتی وارد دید ستون اسکرول شدند fade-up می‌شوند (data-in)؛ نشانگر scroll down بعد از اسکرول محو می‌شود
const list = document.getElementById("list");
const scroller = document.getElementById("list-scroll");
const hint = document.getElementById("scroll-hint");
const mobile = window.matchMedia("(max-width: 767px)");

let firstBatch = true;
const revealObserver = new IntersectionObserver(
  entries => {
    const visible = entries.filter(entry => entry.isIntersecting);
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      // اولین دسته (لود صفحه): تأخیر پله‌ای مثل متن‌های صفحه cat؛ بعدی‌ها (اسکرول) بدون تأخیر
      const delay = firstBatch ? (mobile.matches ? 80 + visible.indexOf(entry) * 60 : 250 + visible.indexOf(entry) * 100) : 0;
      entry.target.style.transitionDelay = `${delay}ms`;
      entry.target.setAttribute("data-in", "");
      // بعد از پایان fade-in، تأخیر برداشته می‌شود تا هاور (باز شدن ردیف) فوری باشد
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

// فیلترها (location / type / view): باز و بسته شدن، فیلتر لیست و حالت نمایش
const projects = document.querySelectorAll("[data-location]");
const empty = document.querySelector("[data-empty]");
const selected = {};

const applyFilters = () => {
  let visible = 0;
  projects.forEach(project => {
    const match = Object.entries(selected).every(([key, value]) => !value || project.dataset[key] === value);
    project.toggleAttribute("data-hidden", !match);
    if (match) visible++;
  });
  empty.hidden = visible > 0;
  scroller.scrollTo({ top: 0 });
};

document.querySelectorAll("[data-filter]").forEach(filter => {
  const key = filter.dataset.filter;
  const toggle = filter.querySelector("[data-filter-toggle]");
  toggle.addEventListener("click", () => {
    const open = filter.toggleAttribute("data-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  const options = filter.querySelectorAll("[data-filter-option], [data-view-option]");
  options.forEach(option => {
    option.addEventListener("click", () => {
      if (option.dataset.viewOption) {
        // view: حالت نمایش (rows / cards)
        list.dataset.view = option.dataset.viewOption;
        options.forEach(o => o.toggleAttribute("data-active", o === option));
        scroller.scrollTo({ top: 0 });
        return;
      }
      // location / type: انتخاب تکی؛ کلیک دوباره = برداشتن فیلتر
      const value = option.dataset.filterOption;
      const clear = selected[key] === value;
      selected[key] = clear ? null : value;
      options.forEach(o => o.toggleAttribute("data-active", !clear && o === option));
      applyFilters();
    });
  });
});

// موبایل: دکمه filter پنل فیلتر را به‌صورت bottom sheet باز/بسته می‌کند (backdrop و Close هم می‌بندند)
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

// موبایل: بعد از اسکرول، پس‌زمینه هدر سفید می‌شود
const siteHeader = document.getElementById("site-header");
window.addEventListener(
  "scroll",
  () => siteHeader.toggleAttribute("data-scrolled", window.scrollY > 10),
  { passive: true }
);
