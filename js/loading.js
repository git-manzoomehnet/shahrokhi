const video = document.getElementById('loading-video');
const home = '/index';

video.addEventListener('ended', () => {
  window.location.href = home;
});
