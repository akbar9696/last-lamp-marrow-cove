// main.js — boots the game and runs its frame loop.
// One job: wire the canvas, the state, the input and the painter together.
// The game object is exposed as window.__game so playtests and screenshots
// can read the state and drive clicks; window.__shotReady tells the
// screenshot driver the first frame is painted.

import { freshState, HOTSPOTS } from './world.js';
import { OPENING } from './dialogue.js';
import { render } from './render.js';
import { clickAt, keyPress, canvasPoint, hitHotspot } from './input.js';
import { applyShot, shotFromUrl } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const game = {
  state: freshState(),
  line: OPENING,
  mouse: null,
};

window.__game = game;
// Hotspot centres, for drivers that click by coordinates.
window.__hotspots = () =>
  HOTSPOTS.map((h) => ({ id: h.id, x: h.cx, y: h.cy, r: h.r }));

const shot = shotFromUrl();
const frozen = shot ? applyShot(game, shot) : false;
// Frozen shots render at a fixed clock so every capture matches.
const FROZEN_T = 1.2;

function frame(now) {
  const t = frozen ? FROZEN_T : now / 1000;
  render(ctx, game, t);
  if (!window.__shotReady) window.__shotReady = true;
  if (!frozen) requestAnimationFrame(frame);
}

canvas.addEventListener('mousemove', (event) => {
  const p = canvasPoint(canvas, event);
  game.mouse = p;
  const h = hitHotspot(p.x, p.y);
  game.state.hover = h ? h.id : null;
  canvas.style.cursor = h ? 'pointer' : 'default';
  if (!frozen) render(ctx, game, performance.now() / 1000);
});

canvas.addEventListener('mouseleave', () => {
  game.mouse = null;
  game.state.hover = null;
  canvas.style.cursor = 'default';
});

canvas.addEventListener('click', (event) => {
  const p = canvasPoint(canvas, event);
  clickAt(game, p.x, p.y);
  if (!frozen) render(ctx, game, performance.now() / 1000);
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Tab') event.preventDefault();
  keyPress(game, event.key);
  if (!frozen) render(ctx, game, performance.now() / 1000);
});

// First paint, then the loop (or a single frozen frame for a shot).
render(ctx, game, frozen ? FROZEN_T : 0);
window.__shotReady = true;
if (!frozen) requestAnimationFrame(frame);
