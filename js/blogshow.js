// جزئیات بلاگ: هدر سفید بعد از اسکرول، reveal بخش‌های موبایل و carousel های Swiper (فقط موبایل)
const siteHeader = document.getElementById("site-header");
window.addEventListener(
  "scroll",
  () => siteHeader.toggleAttribute("data-scrolled", window.scrollY > 10),
  { passive: true }
);

if (window.Swiper) {
  document.querySelectorAll(".bs-swiper").forEach(el => {
    const pagination = el.querySelector(".rp-pagination");
    const config = {
      slidesPerView: "auto",
      spaceBetween: 8,
      slidesOffsetBefore: 20,
      slidesOffsetAfter: 20,
      observer: true,
      observeParents: true,
    };
    if (pagination) config.pagination = { el: pagination, clickable: true };
    new Swiper(el, config);
  });
}

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.setAttribute("data-in", "");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll("[data-reveal]").forEach(el => revealObserver.observe(el));

// نوار اسکرول کاستوم لیست‌های related: ارتفاع و جای دستگیره از روی اسکرول واقعی لیست محاسبه می‌شود
document.querySelectorAll("[data-rel-shell]").forEach(shell => {
  const scroller = shell.querySelector("[data-rel-scroll]");
  const track = shell.querySelector("[data-rel-track]");
  const thumb = track.querySelector("i");
  const update = () => {
    const viewport = scroller.clientHeight;
    const content = scroller.scrollHeight;
    const overflow = content - viewport;
    track.hidden = overflow < 1;
    if (overflow < 1) return;
    const thumbHeight = Math.max(24, viewport * (viewport / content));
    const top = (viewport - thumbHeight) * (scroller.scrollTop / overflow);
    thumb.style.height = `${thumbHeight}px`;
    thumb.style.transform = `translateY(${top}px)`;
  };
  scroller.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
  window.addEventListener("resize", update, { passive: true });
  window.addEventListener("load", update, { once: true });
  update();
});
