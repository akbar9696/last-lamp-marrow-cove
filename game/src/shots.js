// shots.js — fixed game states for screenshots and playtests.
// One job: given a ?shot= name in the URL, put the game into exactly that
// state, with the clock frozen, so a screenshot is the same every run.
// Shot names: start, ready, filled, winbeam, winship.
// The game itself never depends on this file; main.js calls it once at boot.

import { OPENING, WIN_LINE } from './dialogue.js';

// Apply a preset to a fresh state, and return the dialogue line it shows.
export function applyShot(game, name) {
  const { state } = game;
  switch (name) {
    case 'start':
      game.line = OPENING;
      return true;
    case 'ready':
      // Key taken, drawer open, oil can in hand: both inventory objects
      // visible, the lantern still dark, the story one pour from the light.
      state.hasKey = true;
      state.drawerUnlocked = true;
      state.drawerOpen = true;
      state.hasOil = true;
      state.lastDeed = 'took the oil can';
      game.line = {
        speaker: 'bram',
        text: 'Oil in hand, key in pocket. The lantern on the table is waiting.',
      };
      return true;
    case 'filled':
      state.hasKey = true;
      state.drawerUnlocked = true;
      state.drawerOpen = true;
      state.hasOil = true;
      state.lanternFilled = true;
      state.lastDeed = 'filled the lantern';
      game.line = {
        speaker: 'pip',
        text: '“Pour it slow, old man. The lantern drinks — now strike your match!”',
      };
      return true;
    case 'winbeam':
      // The lamp is lit, the beam cuts the storm, the ship still far out.
      state.hasKey = true;
      state.drawerUnlocked = true;
      state.drawerOpen = true;
      state.hasOil = true;
      state.lanternFilled = true;
      state.lanternLit = true;
      state.won = true;
      state.beamAngle = -24;
      state.shipNear = 0.25;
      state.lastDeed = 'lit the lantern';
      game.line = {
        speaker: 'bram',
        text: 'Light the lamp — and there she burns! Marrow Cove shines again.',
      };
      return true;
    case 'winship':
      // The beam is up and the ship has turned for the cove: the win line.
      state.hasKey = true;
      state.drawerUnlocked = true;
      state.drawerOpen = true;
      state.hasOil = true;
      state.lanternFilled = true;
      state.lanternLit = true;
      state.won = true;
      state.beamAngle = -14;
      state.shipNear = 1;
      state.lastDeed = 'lit the lantern';
      game.line = WIN_LINE;
      return true;
    default:
      return false;
  }
}

// True when the URL asks for a frozen shot (no animation clock).
export function shotFromUrl() {
  try {
    const q = new URLSearchParams(window.location.search);
    return q.get('shot');
  } catch {
    return null;
  }
}
