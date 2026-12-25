const video = document.querySelector('video');
const playButton = document.querySelector('.player button');
const fallback = document.querySelector('#fallback');

function showControls() {
  video.controls = true;
  playButton.hidden = true;
}

function showFallback() {
  showControls();
  fallback.hidden = false;
  document.querySelector('time').hidden = true;
}

video.addEventListener('error', showFallback);
video.addEventListener('play', showControls);
playButton.addEventListener('click', () => {
  showControls();
  video.focus({ preventScroll: true });
  video.play().catch(showFallback);
});

if (video.error) {
  showFallback();
} else if (video.paused && !video.currentTime) {
  video.controls = false;
  playButton.hidden = false;
}
