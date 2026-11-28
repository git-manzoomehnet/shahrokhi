const hero = document.getElementById("hero");
let leaveTimer;
const mobile = window.matchMedia("(max-width: 767px)");

// data-active روی hero: رنگ تکه، عنوان و عکس پشت از روی آن عوض می‌شود
const on = name => {
  if (mobile.matches) return;
  clearTimeout(leaveTimer);
  hero.setAttribute("data-active", name);
};
// تأخیر کوتاه تا ماوس بتواند از تکه لوگو به عنوان (لینک) برسد
const off = () => {
  if (mobile.matches) return;
  leaveTimer = setTimeout(() => hero.removeAttribute("data-active"), 200);
};

hero.querySelectorAll("[data-piece]").forEach(piece => {
  const name = piece.dataset.piece;
  const path = piece.querySelector("path");

  // hit-test فقط روی خود شکل مورب، نه کل باکس
  piece.style.pointerEvents = "none";
  path.style.pointerEvents = "auto";

  path.addEventListener("mouseenter", () => on(name));
  path.addEventListener("mouseleave", off);
  piece.addEventListener("focus", () => on(name));
  piece.addEventListener("blur", off);
});

// ویدئوی دسکتاپ/موبایل
const video = document.getElementById("hero-video");
const mq = mobile;
function loadVideo() {
  const src = mq.matches ? video.dataset.srcMobile : video.dataset.srcDesktop;
  if (video.getAttribute("src") === src) return;
  video.src = src;
  video.play().catch(() => {});
}
loadVideo();
mq.addEventListener("change", loadVideo);

// موبایل: سکشن در دید، پس‌زمینه (data-active) و نام/نویگیشن (data-index) را روی hero تعیین می‌کند
const sections = document.querySelectorAll("[data-section]");
const nextLink = document.getElementById("next-section");
const sectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const { section, index } = entry.target.dataset;
      hero.dataset.index = index;
      nextLink.setAttribute("href", `#section-${(Number(index) + 1) % sections.length + 1}`);
      // سکشن ویدئو (اول): بدون پس‌زمینه عکس و بدون عنوان
      if (section === "video") hero.removeAttribute("data-active");
      else hero.setAttribute("data-active", section);
    });
  },
  { threshold: 0.6 }
);
sections.forEach(section => sectionObserver.observe(section));
