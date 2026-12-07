// audio.js — all sound, made by code, no files.
// One job: tiny WebAudio blips for clicks, pickups and the win horn.
// The context is created on the first user gesture; silence before that
// is fine, and headless screenshots simply never hear it.

let ctx = null;

function context() {
  if (ctx) return ctx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  } catch {
    return null;
  }
  return ctx;
}

// A short sine blip at a frequency, for a duration in seconds.
export function blip(freq, dur = 0.08, gain = 0.05) {
  const ac = context();
  if (!ac) return;
  try {
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    g.gain.setValueAtTime(gain, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + dur);
  } catch {
    // Sound is garnish; a failure here never breaks the game.
  }
}

export function clickSound() {
  blip(660, 0.06, 0.04);
}

export function pickupSound() {
  blip(520, 0.09, 0.05);
  setTimeout(() => blip(780, 0.12, 0.05), 90);
}

export function unlockSound() {
  blip(392, 0.1, 0.05);
  setTimeout(() => blip(523, 0.14, 0.05), 110);
}

// The win horn: three low notes, like a ship answering the light.
export function winSound() {
  [262, 330, 392].forEach((f, i) => {
    setTimeout(() => blip(f, 0.5, 0.06), i * 220);
  });
}
