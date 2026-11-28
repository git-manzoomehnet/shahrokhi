// gallery: centred slide with neighbours peeking on both sides
const gallery = new Swiper('#pgal-swiper', {
  slidesPerView: 'auto',
  centeredSlides: true,
  initialSlide: 1,
  spaceBetween: 26,
  breakpoints: { 0: { spaceBetween: 10 }, 768: { spaceBetween: 26 } },
  navigation: { nextEl: '[data-pgal-next]', prevEl: '[data-pgal-prev]' },
});

// description: collapsed on mobile
const more = document.querySelector('[data-more]');
const moreBtn = more.querySelector('[data-more-toggle]');
const moreLabel = more.querySelector('[data-more-label]');
moreBtn.addEventListener('click', () => {
  const open = more.dataset.open !== 'true';
  more.dataset.open = String(open);
  moreBtn.setAttribute('aria-expanded', open);
  moreLabel.textContent = open ? 'مشاهده کمتر' : 'مشاهده بیشتر';
});

// related products / projects
new Swiper('#rel-swiper', { slidesPerView: 'auto', spaceBetween: 12 });
new Swiper('#rp-swiper', { slidesPerView: 'auto', spaceBetween: 17 });



if (window.Fancybox) Fancybox.bind('[data-fancybox]', {});

const projectVideo = document.querySelector("#project-video");

if (projectVideo) {
    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                projectVideo.play().catch(() => {});
            } else {
                projectVideo.pause();
            }

        });
    }, {
        threshold: 0.3
    });

    videoObserver.observe(projectVideo);
}
