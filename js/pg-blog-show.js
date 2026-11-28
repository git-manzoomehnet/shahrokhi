// submitted comments carousel (RTL: "next" moves left)
new Swiper('#cm-swiper', {
  slidesPerView: 1,
  spaceBetween: 20,
  navigation: { nextEl: '[data-cm-next]', prevEl: '[data-cm-prev]' },
});

// video: poster + play button, native controls appear after first play
document.querySelectorAll('[data-video]').forEach((box) => {
  const video = box.querySelector('[data-video-el]');
  const btn = box.querySelector('[data-video-play]');
  btn.addEventListener('click', () => {
    video.controls = true;
    btn.hidden = true;
    video.play();
  });
  video.addEventListener('ended', () => {
    btn.hidden = false;
    video.controls = false;
  });
});

// related carousels (phone only): products 288px cards, blog 353px cards
new Swiper('#mrp-sw', { slidesPerView: 'auto', spaceBetween: 5, navigation: { nextEl: '[data-mrp-next]', prevEl: '[data-mrp-prev]' } });
new Swiper('#mrb-sw', { slidesPerView: 'auto', spaceBetween: 12, navigation: { nextEl: '[data-mrb-next]', prevEl: '[data-mrb-prev]' } });

// share popup
const shareDialog = document.getElementById('share-dialog');
const shareUrl = shareDialog.querySelector('[data-share-url]');
const shareStatus = shareDialog.querySelector('[data-share-status]');
const shareLinks = {
  telegram: (u, t) => 'https://t.me/share/url?url=' + u + '&text=' + t,
  whatsapp: (u, t) => 'https://wa.me/?text=' + t + '%20' + u,
  linkedin: (u) => 'https://www.linkedin.com/sharing/share-offsite/?url=' + u,
};
document.querySelectorAll('[data-share]').forEach((btn) =>
  btn.addEventListener('click', () => {
    const u = encodeURIComponent(location.href);
    const t = encodeURIComponent(document.title);
    shareUrl.value = location.href;
    shareStatus.hidden = true;
    shareDialog.querySelectorAll('[data-share-link]').forEach((a) => {
      a.href = shareLinks[a.dataset.shareLink](u, t);
    });
    shareDialog.showModal();
  })
);
shareDialog.querySelector('[data-share-close]').addEventListener('click', () => shareDialog.close());
shareDialog.addEventListener('click', (e) => {
  if (e.target === shareDialog) shareDialog.close(); // click on the backdrop
});
shareDialog.querySelector('[data-share-copy]').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(shareUrl.value);
  } catch (err) {
    shareUrl.select();
    document.execCommand('copy');
  }
  shareStatus.hidden = false;
});

// captcha: reload the image (the real endpoint returns a fresh code)
const captchaImg = document.getElementById('cm-captcha-img');
document.querySelector('[data-captcha-refresh]').addEventListener('click', () => {
  captchaImg.src = captchaImg.getAttribute('src').split('?')[0] + '?t=' + Date.now();
});
