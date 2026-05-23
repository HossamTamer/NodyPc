var audio   = null;
var muted   = false;
var started = false;

fetch('/api/music')
  .then(function(r){ return r.json(); })
  .then(function(data) {
    if (!data.active) return;
    audio = new Audio('/music/' + data.active);
    audio.loop   = true;
    audio.volume = 0.7;

    audio.play().then(function() {
      started = true;
    }).catch(function() {
      document.addEventListener('click',     unlock);
      document.addEventListener('touchstart', unlock);
    });
  });

function unlock() {
  if (started || !audio) return;
  started = true;
  audio.play().catch(function(){});
  document.removeEventListener('click',     unlock);
  document.removeEventListener('touchstart', unlock);
}

function toggleMute() {
  if (!audio) return;
  muted = !muted;
  audio.muted = muted;
  var btn  = document.getElementById('mute-btn');
  var icon = document.getElementById('mute-icon');
  if (muted) {
    btn.classList.add('is-muted');
    icon.innerHTML = '<path d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25A6.97 6.97 0 0 1 12 19a6.99 6.99 0 0 1-2.73-.54L7.72 19.9A9.005 9.005 0 0 0 12 21a8.99 8.99 0 0 0 4.72-1.34l1.54 1.54L19.73 20 4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>';
  } else {
    btn.classList.remove('is-muted');
    icon.innerHTML = '<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>';
  }
}
