const video = document.querySelector(".player__video");
const toggle = document.querySelector(".toggle");
const progress = document.querySelector(".progress");
const progressFilled = document.querySelector(".progress__filled");
const volume = document.querySelector('input[name="volume"]');
const playbackSpeed = document.querySelector('input[name="playbackSpeed"]');
const skipButtons = document.querySelectorAll("[data-skip]");
const errorBox = document.querySelector(".player__error");

function togglePlay() {
  if (video.paused) {
    video.play().catch(showError);
  } else {
    video.pause();
  }
}

function updateButton() {
  toggle.textContent = video.paused ? "►" : "❚ ❚";
}

function handleProgress() {
  const percent = video.duration
    ? (video.currentTime / video.duration) * 100
    : 0;
  progressFilled.style.width = `${percent}%`;
}

function scrub(e) {
  if (!video.duration) return;
  video.currentTime = (e.offsetX / progress.offsetWidth) * video.duration;
  handleProgress();
}

function skip() {
  video.currentTime += parseFloat(this.dataset.skip);
  handleProgress();
}

function showError() {
  errorBox.textContent = "Error: the video failed to load.";
  errorBox.hidden = false;
  errorBox.style.display = "block";
}

// Progress bar: update on every event that can change time or duration
["timeupdate", "loadedmetadata", "seeked", "play", "pause", "ended"].forEach(
  (evt) => video.addEventListener(evt, handleProgress)
);

video.addEventListener("click", togglePlay);
video.addEventListener("play", updateButton);
video.addEventListener("pause", updateButton);
video.addEventListener("error", showError);

toggle.addEventListener("click", togglePlay);
skipButtons.forEach((btn) => btn.addEventListener("click", skip));

volume.addEventListener("input", () => {
  video.volume = volume.value;
});

playbackSpeed.addEventListener("input", () => {
  video.playbackRate = playbackSpeed.value;
});

let mousedown = false;
progress.addEventListener("click", scrub);
progress.addEventListener("mousemove", (e) => mousedown && scrub(e));
progress.addEventListener("mousedown", () => (mousedown = true));
progress.addEventListener("mouseup", () => (mousedown = false));
progress.addEventListener("mouseleave", () => (mousedown = false));

// Initial state on page load
handleProgress();
updateButton();
if (video.error) showError(); // error happened before the script attached
