// about us: سکشن در دید، data-index / data-mindex / data-theme را روی #about می‌گذارد (تب‌ها، هدر و متن‌ها با CSS عوض می‌شوند)
const about = document.getElementById("about");
const root = document.documentElement;
const sections = [...about.querySelectorAll("[data-ab]")];

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const { index, mindex, theme } = entry.target.dataset;
      about.dataset.index = index;
      if (mindex !== "") about.dataset.mindex = mindex;
      about.dataset.theme = theme;
    });
  },
  { threshold: 0.6 }
);
sections.forEach(section => observer.observe(section));

// کلیک روی تب‌های پنل: اسلاید عمودی نرم (easeInOut)
const easeInOut = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const scrollToY = (target, duration = 1100) => {
  const start = window.scrollY;
  const startTime = performance.now();
  root.style.scrollSnapType = "none";
  const step = now => {
    const t = Math.min(1, (now - startTime) / duration);
    window.scrollTo(0, start + (target - start) * easeInOut(t));
    if (t < 1) requestAnimationFrame(step);
    else root.style.scrollSnapType = "";
  };
  requestAnimationFrame(step);
};
document.querySelectorAll('a[href^="#sec-"]').forEach(link => {
  link.addEventListener("click", event => {
    const section = document.querySelector(link.getAttribute("href"));
    if (!section) return;
    event.preventDefault();
    // هر اسلاید همیشه از بالای محتوایش نشان داده شود (اسکرول داخلی قبلی ریست می‌شود)
    section.querySelectorAll(".overflow-y-auto").forEach(inner => (inner.scrollTop = 0));
    scrollToY(section.offsetTop);
  });
});

// موبایل: read more متن را باز/بسته می‌کند
document.querySelectorAll("[data-read-more]").forEach(button => {
  button.addEventListener("click", () => {
    const text = button.parentElement.querySelector("[data-clamp]");
    const open = text.toggleAttribute("data-open");
    button.querySelector("[data-more-label]").textContent = open ? "read less" : "read more";
  });
});
