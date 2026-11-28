// سکشن در دید، data-index را روی #cat می‌گذارد؛ متن و آیتم فعال پنل با CSS عوض می‌شوند
const cat = document.getElementById("cat");
const root = document.documentElement;
const sections = [...cat.querySelectorAll("[data-cat]")];
const nextLink = document.getElementById("next-cat");

const catObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const index = Number(entry.target.dataset.index);
      cat.dataset.index = index;
      nextLink.setAttribute("href", `#cat-${((index + 1) % sections.length) + 1}`);
    });
  },
  { threshold: 0.6 }
);
sections.forEach(section => catObserver.observe(section));

// پارالاکس: عکس پس‌زمینه کندتر از سکشن حرکت می‌کند (--p بین -1 تا 1)
const updateParallax = () => {
  sections.forEach(section => {
    const p = Math.max(-1, Math.min(1, section.getBoundingClientRect().top / window.innerHeight));
    section.querySelector("img").style.setProperty("--p", p);
  });
};
let ticking = false;
window.addEventListener(
  "scroll",
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateParallax();
      ticking = false;
    });
  },
  { passive: true }
);
window.addEventListener("resize", updateParallax);
updateParallax();

// کلیک روی آیتم پنل: اسلاید عمودی نرم (easeInOut) به‌جای پرش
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
document.querySelectorAll('a[href^="#cat-"]').forEach(link => {
  link.addEventListener("click", event => {
    const section = document.querySelector(link.getAttribute("href"));
    if (!section) return;
    event.preventDefault();
    scrollToY(section.offsetTop);
  });
});
