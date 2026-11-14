// generic accordion: [data-accordion] > li > button[aria-controls] + panel; one open at a time
document.querySelectorAll('[data-accordion]').forEach((list) => {
  const buttons = [...list.querySelectorAll('button[aria-controls]')];
  buttons.forEach((btn) =>
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      buttons.forEach((b) => {
        const on = b === btn && open;
        b.setAttribute('aria-expanded', String(on));
        document.getElementById(b.getAttribute('aria-controls')).dataset.open = String(on);
        const icon = b.querySelector('[data-acc-icon]');
        if (icon) icon.textContent = on ? '×' : '+';
      });
    })
  );
});

if (window.Fancybox) Fancybox.bind('[data-fancybox]', {});
