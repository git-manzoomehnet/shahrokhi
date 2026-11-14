const video = document.getElementById('loading-video');
const home = 'index.html';

video.addEventListener('ended', () => {
  window.location.href = home;
});
