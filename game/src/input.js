// input.js — mouse, touch and keyboard.
// One job: turn a click or a key press into a game action, and answer at
// once — a click on a hotspot never leaves the player waiting or silent.
// Every action returns a line for the dialogue bar.

// Clicking a hotspot runs the next story step when the hotspot and the item
// match, and otherwise answers with a sensible in-story line.
import { HOTSPOTS, nextStep, ownsItem } from './world.js';
import { STEP_LINES, WRONG_LINES, WIN_LINE, idleLine } from './dialogue.js';
import { selectItem, refusalLine } from './inventory.js';
import { clickSound, pickupSound, unlockSound, winSound } from './audio.js';

export function hitHotspot(x, y) {
  for (const h of HOTSPOTS) {
    const dx = x - h.cx;
    const dy = y - h.cy;
    if (dx * dx + dy * dy <= h.r * h.r) return h;
  }
  return null;
}

// The inventory slot boxes, in canvas coordinates (must match render.js).
const SLOT_BOXES = [
  { id: 'key', x: 560, y: 656, w: 150, h: 48 },
  { id: 'oilcan', x: 760, y: 656, w: 150, h: 48 },
];

function hitSlot(x, y) {
  return SLOT_BOXES.find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) || null;
}

// Apply one story step: set its flag, record the deed, play its sound, and
// hand back the line that step speaks.
function applyStep(game, step) {
  const { state } = game;
  state[step.sets] = true;
  state.lastDeed = step.deed;
  state.selected = null;
  if (step.id === 'light-lantern') {
    state.won = true;
    state.beamAngle = -24;
    state.shipNear = 1;
    winSound();
  } else if (step.id === 'unlock-drawer') {
    unlockSound();
  } else {
    pickupSound();
  }
  return STEP_LINES[step.id];
}

// A click on a hotspot.
export function clickHotspot(game, hotspotId) {
  const { state } = game;
  if (state.won) {
    clickSound();
    return WIN_LINE;
  }
  const step = nextStep(state);
  clickSound();

  // The next story step, when this is its hotspot: it always runs when its
  // needs are met, whatever Bram holds in his hand.
  if (step && step.hotspot === hotspotId) {
    if (step.needs && !ownsItem(state, step.needs)) {
      // The step needs an item Bram does not carry yet: say so, in story.
      const missing = step.needs === 'key' ? 'the brass key' : 'the oil can';
      return {
        speaker: 'pip',
        text: `“Not yet — that needs ${missing}, and you haven’t got it. Gulls keep count.”`,
      };
    }
    return applyStep(game, step);
  }

  // An item in hand, used on the wrong place: a polite refusal.
  if (state.selected) {
    const line = refusalLine(state.selected, hotspotId);
    state.selected = null;
    return line;
  }

  // Wrong hotspot for the current step: a sensible answer, never silence.
  const lines = WRONG_LINES[hotspotId] || [];
  for (const entry of lines) {
    if (entry.when(state)) return { speaker: entry.speaker, text: entry.text };
  }
  return idleLine(state);
}

// A click anywhere on the canvas: hotspot, inventory slot, or nowhere.
export function clickAt(game, x, y) {
  const { state } = game;
  const slot = hitSlot(x, y);
  if (slot) {
    const before = state.selected;
    state.selected = selectItem(state, slot.id);
    if (state.selected && state.selected !== before) clickSound();
    return null; // Selecting an item speaks no line; the strip shows it.
  }
  const hotspot = hitHotspot(x, y);
  if (hotspot) {
    const line = clickHotspot(game, hotspot.id);
    game.line = line;
    return line;
  }
  return null;
}

// Keyboard play: Tab / arrows cycle the hotspots, Enter or Space uses the
// focused one, 1-3 jump straight to a hotspot, I clears the hand.
export function keyPress(game, key) {
  const { state } = game;
  if (key === 'Tab' || key === 'ArrowRight' || key === 'ArrowDown') {
    state.focusIndex = (state.focusIndex + 1) % HOTSPOTS.length;
    return null;
  }
  if (key === 'ArrowLeft' || key === 'ArrowUp') {
    state.focusIndex = (state.focusIndex - 1 + HOTSPOTS.length) % HOTSPOTS.length;
    return null;
  }
  if (key === 'Enter' || key === ' ') {
    const h = HOTSPOTS[state.focusIndex];
    const line = clickHotspot(game, h.id);
    game.line = line;
    return line;
  }
  if (key === '1' || key === '2' || key === '3') {
    const h = HOTSPOTS[Number(key) - 1];
    state.focusIndex = Number(key) - 1;
    const line = clickHotspot(game, h.id);
    game.line = line;
    return line;
  }
  if (key === 'i' || key === 'I' || key === 'Escape') {
    state.selected = null;
    return null;
  }
  return null;
}

// Mouse position in canvas coordinates, from a pointer event.
export function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 1280,
    y: ((event.clientY - rect.top) / rect.height) * 720,
  };
}
