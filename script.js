const video = document.getElementById("featureVideo");
const soundButton = document.getElementById("soundToggle");
const playButton = document.getElementById("playToggle");

soundButton.addEventListener("click", async () => {
  video.muted = !video.muted;
  soundButton.textContent = video.muted ? "SOUND: OFF" : "SOUND: ON";
  if (!video.paused) return;
  try { await video.play(); } catch (e) {}
});

playButton.addEventListener("click", async () => {
  if (video.paused) {
    try { await video.play(); } catch (e) {}
    playButton.textContent = "PAUSE VIDEO";
  } else {
    video.pause();
    playButton.textContent = "PLAY VIDEO";
  }
});

// REVENGE TEASER SOUND CONTROL
document.addEventListener("DOMContentLoaded", () => {
  const video = document.getElementById("revengeVideo");
  const button = document.getElementById("revengeSound");

  if (!video || !button || button.dataset.ready) return;
  button.dataset.ready = "true";

  button.addEventListener("click", async () => {
    video.muted = !video.muted;
    button.textContent = video.muted ? "SOUND: OFF" : "SOUND: ON";

    if (!video.muted) {
      try {
        await video.play();
      } catch (error) {
        video.muted = true;
        button.textContent = "SOUND: OFF";
      }
    }
  });
});
