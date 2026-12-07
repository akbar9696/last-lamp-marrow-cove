// inventory.js — the two-slot inventory strip.
// One job: know what Bram carries, which item is in hand, and whether an
// item answers a hotspot. Drawing lives in render.js.

// The strip always shows exactly two slots, in this order.
export const SLOTS = ['key', 'oilcan'];

// The items Bram carries right now, in slot order.
export function carriedItems(state) {
  const out = [];
  if (state.hasKey) out.push('key');
  if (state.hasOil) out.push('oilcan');
  return out;
}

// True when the strip holds both objects (the state every screenshot shows).
export function stripIsFull(state) {
  return state.hasKey && state.hasOil;
}

// Select an item in hand (click again to put it back). Returns the new
// selection, or null when the item is not carried.
export function selectItem(state, itemId) {
  if (itemId === 'key' && !state.hasKey) return state.selected;
  if (itemId === 'oilcan' && !state.hasOil) return state.selected;
  return state.selected === itemId ? null : itemId;
}

// Does the item in hand answer this hotspot? Key answers the drawer,
// oil answers the lantern; anything else is a polite refusal, never silence.
export function itemAnswersHotspot(itemId, hotspotId) {
  if (itemId === 'key' && hotspotId === 'drawer') return true;
  if (itemId === 'oilcan' && hotspotId === 'lantern') return true;
  return false;
}

// The refusal line when an item is used on the wrong hotspot.
export function refusalLine(itemId, hotspotId) {
  const item = itemId === 'key' ? 'brass key' : 'oil can';
  const place =
    hotspotId === 'lantern' ? 'the lantern' : hotspotId === 'drawer' ? 'the drawer' : 'the key hook';
  return {
    speaker: 'pip',
    text: `“A ${item} won’t help with ${place}, Bram. Gulls know these things.”`,
  };
}
