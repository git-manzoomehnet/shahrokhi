// منو و سرچ: فقط attribute ها را کنترل می‌کنند (data-open روی هر overlay، data-menu-open روی html)
const menu = document.getElementById("menu");
const search = document.getElementById("search");

const setOverlay = (el, open) => {
  el.toggleAttribute("data-open", open);
  el.setAttribute("aria-hidden", String(!open));
  document.documentElement.toggleAttribute("data-menu-open", menu.hasAttribute("data-open") || search.hasAttribute("data-open"));
};
const bindToggle = (selector, el, onOpen) => {
  document.querySelectorAll(selector).forEach(btn => {
    btn.addEventListener("click", event => {
      event.preventDefault();
      const open = !el.hasAttribute("data-open");
      setOverlay(el, open);
      if (open && onOpen) onOpen();
    });
  });
};

bindToggle("[data-menu-toggle]", menu);
bindToggle("[data-search-toggle]", search, () => {
  setOverlay(menu, false);
  setTimeout(() => search.querySelector("input").focus(), 900);
});

menu.querySelectorAll("[data-menu-link]").forEach(link => link.addEventListener("click", () => setOverlay(menu, false)));
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  setOverlay(search, false);
  setOverlay(menu, false);
});
