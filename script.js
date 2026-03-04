// UI logic for positioning princess UNDER the slider
const slider = document.getElementById('slider');
const princess = document.getElementById('princess');
const moodStrip = document.getElementById('moodStrip');
const stage = document.getElementById('stage');

function positionPrincess(level) {
  // Horizontal position: align to one of 7 stops based on moodStrip width
  const stripRect = moodStrip.getBoundingClientRect();
  const step = stripRect.width / 6; // 6 gaps for 7 positions
  const x = (level - 1) * step;
  princess.style.left = (x + 0.5 * step) + 'px';

  // Vertical position: place BELOW the slider
  const sliderRect = slider.getBoundingClientRect();
  const stageRect = stage.getBoundingClientRect();
  const offset = 16; // pixels gap between slider and princess
  const top = (sliderRect.bottom - stageRect.top) + offset;
  princess.style.top = top + 'px';
}

function setLevel(level, {broadcast=true} = {}) {
  level = Math.max(1, Math.min(7, parseInt(level, 10)));
  slider.value = level;
  positionPrincess(level);
  if (broadcast) sendRealtime({ type: 'mood-change', level });
}

slider.addEventListener('input', () => setLevel(slider.value));

// Reposition on load/resize (responsive)
window.addEventListener('load', () => setLevel(slider.value, {broadcast:false}));
window.addEventListener('resize', () => setLevel(slider.value, {broadcast:false}));

// Listen to realtime messages (wired in realtime.js)
subscribeRealtime((msg) => {
  if (msg && msg.type === 'mood-change' && Number.isFinite(msg.level)) {
    setLevel(msg.level, {broadcast:false});
  }
});
