// world.js — the scene, the puzzle and the facts the game is built from.
// One job: own the state shape, the hotspot definitions and the story steps.
// Nothing here draws or listens; render.js paints this, input.js acts on it.

// Canvas size the whole game is laid out in.
export const VIEW_W = 1280;
export const VIEW_H = 720;
export const SCENE_H = 540;      // painted scene occupies y 0..540
export const DIALOGUE_Y = 544;   // dialogue bar
export const INVENTORY_Y = 648;  // inventory strip

// The three hotspots. Each one is a real place in the painting, with a
// centre, a hit radius and the name the tooltip shows.
export const HOTSPOTS = [
  {
    id: 'lantern',
    name: 'Oil Lantern',
    hint: 'Bram’s oil lantern — dark until it is filled and lit.',
    cx: 232, cy: 428, r: 78,
  },
  {
    id: 'drawer',
    name: 'Wooden Drawer',
    hint: 'A salt-swollen drawer in the lighthouse wall.',
    cx: 872, cy: 440, r: 60,
  },
  {
    id: 'keyhook',
    name: 'Brass Key',
    hint: 'The drawer key, hung on its hook by the door.',
    cx: 1012, cy: 372, r: 52,
  },
];

// Inventory items. Exactly two slots; the strip always shows both.
export const ITEMS = {
  key: { id: 'key', name: 'Brass Key', blurb: 'Opens the wooden drawer.' },
  oilcan: { id: 'oilcan', name: 'Oil Can', blurb: 'Lamp oil for the lantern.' },
};

// Fresh game state. Every flag the puzzle and the gull remember lives here.
export function freshState() {
  return {
    hasKey: false,
    drawerUnlocked: false,
    drawerOpen: false,
    hasOil: false,
    lanternFilled: false,
    lanternLit: false,
    won: false,
    // What the player is holding in the hand (null, 'key' or 'oilcan').
    selected: null,
    // Which hotspot the keyboard focus sits on (index into HOTSPOTS).
    focusIndex: 0,
    // Hovered hotspot id, or null.
    hover: null,
    // Last action, for the dialogue bar's memory line.
    lastDeed: null,
    // Beam angle of the great lamp once lit (degrees, fixed per state).
    beamAngle: -18,
    // Ship distance from the rocks (0 = far on the horizon, 1 = safe past).
    shipNear: 0,
  };
}

// The story steps, in order. Each step names the hotspot it needs, the
// item it needs (null = bare hands), the flag it sets and the deed it records.
// A puzzle solved from the story, never by combining everything with everything.
export const STEPS = [
  { id: 'take-key', hotspot: 'keyhook', needs: null, sets: 'hasKey', deed: 'took the brass key' },
  { id: 'unlock-drawer', hotspot: 'drawer', needs: 'key', sets: 'drawerUnlocked', deed: 'unlocked the drawer' },
  { id: 'open-drawer', hotspot: 'drawer', needs: null, sets: 'drawerOpen', deed: 'opened the drawer' },
  { id: 'take-oil', hotspot: 'drawer', needs: null, sets: 'hasOil', deed: 'took the oil can' },
  { id: 'fill-lantern', hotspot: 'lantern', needs: 'oilcan', sets: 'lanternFilled', deed: 'filled the lantern' },
  { id: 'light-lantern', hotspot: 'lantern', needs: null, sets: 'lanternLit', deed: 'lit the lantern' },
];

// Which step is next, given the state. Null once the lamp is lit.
export function nextStep(state) {
  for (const step of STEPS) {
    if (!state[step.sets]) return step;
  }
  return null;
}

// True when the player owns the item a step needs.
export function ownsItem(state, itemId) {
  if (itemId === 'key') return state.hasKey;
  if (itemId === 'oilcan') return state.hasOil;
  return true;
}
