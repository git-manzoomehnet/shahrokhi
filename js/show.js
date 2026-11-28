// صفحه جزئیات پروژه: تب‌ها (gallery / plans)، نوع نمایش (grid / list)، Fancybox و share
const show = document.getElementById("show");
const scroller = document.getElementById("show-scroll");
let galleryView = "grid";

// data-mode: gallery-grid | gallery-list | plans  (فقط attribute؛ نمایش پنل‌ها با CSS)
const render = () => {
  const tab = show.dataset.tab;
  show.dataset.view = tab === "plans" ? "list" : galleryView;
  show.dataset.mode = tab === "plans" ? "plans" : `gallery-${galleryView}`;
  scroller.scrollTo({ top: 0 });
};

document.querySelectorAll("[data-tab-button]").forEach(button => {
  button.addEventListener("click", () => {
    show.dataset.tab = button.dataset.tabButton;
    render();
  });
});

document.querySelectorAll("[data-view-button]").forEach(button => {
  button.addEventListener("click", () => {
    galleryView = button.dataset.viewButton;
    show.dataset.tab = "gallery";
    render();
  });
});

// Fancybox روی همه لینک‌های data-fancybox (گالری، پلن‌ها، ویدئو، پنجره share)
if (window.Fancybox) {
  Fancybox.bind("[data-fancybox]", {});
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
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    copyButton.textContent = "copied";
  } catch {
    copyButton.textContent = "copy failed";
  }
  setTimeout(() => (copyButton.textContent = "copy link"), 1500);
});

// موبایل: carousel ها با Swiper
if (window.Swiper) {
  new Swiper(".rp-swiper", {
    slidesPerView: 1,
    spaceBetween: 12,
    observer: true,
    observeParents: true,
    pagination: { el: ".rp-pagination", clickable: true },
  });
  new Swiper(".rprod-swiper", {
    slidesPerView: "auto",
    spaceBetween: 8,
    slidesOffsetBefore: 20,
    slidesOffsetAfter: 20,
    observer: true,
    observeParents: true,
  });
}

// موبایل: بعد از اسکرول، پس‌زمینه هدر سفید می‌شود
const siteHeader = document.getElementById("site-header");
window.addEventListener(
  "scroll",
  () => siteHeader.toggleAttribute("data-scrolled", window.scrollY > 10),
  { passive: true }
);

// بخش‌های موبایل (related) وقتی وارد دید شدند fade-up می‌شوند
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
