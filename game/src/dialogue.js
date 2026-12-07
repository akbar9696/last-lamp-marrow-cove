// dialogue.js — every line anyone says, and what the gull remembers.
// One job: given the state, return the line the dialogue bar shows.
// Pip the gull is the NPC who remembers: his line changes after each deed,
// and he quotes back what Bram has already done.

// Speaker colours, used by the dialogue bar.
export const SPEAKERS = {
  bram: { name: 'Bram, Keeper of Marrow Cove', color: '#e8c97a' },
  pip: { name: 'Pip the Gull', color: '#9fd8e8' },
  narrator: { name: '', color: '#cfd6e4' },
};

// The opening line, before anything is done.
export const OPENING = {
  speaker: 'bram',
  text: 'Storm’s coming off the black water, and the great lamp is dark. The lantern needs oil, the drawer needs its key — and the key hangs by the door.',
};

// One line per puzzle step, spoken the moment the step lands.
export const STEP_LINES = {
  'take-key': {
    speaker: 'pip',
    text: '“Key! Key! You took the key, Bram — now that drawer of yours will finally open!”',
  },
  'unlock-drawer': {
    speaker: 'bram',
    text: 'The key turns — first time in three winters. Salt had it seized solid.',
  },
  'open-drawer': {
    speaker: 'pip',
    text: '“There it is! The oil can, right where you left it. Told you the drawer remembers!”',
  },
  'take-oil': {
    speaker: 'bram',
    text: 'Oil can in hand. Heavy — good. A full can means a full night of light.',
  },
  'fill-lantern': {
    speaker: 'pip',
    text: '“Pour it slow, old man. The lantern drinks — now strike your match!”',
  },
  'light-lantern': {
    speaker: 'bram',
    text: 'Light the lamp — and there she burns! Marrow Cove shines again.',
  },
};

// The win line, once the beam is up and the ship is safe.
export const WIN_LINE = {
  speaker: 'pip',
  text: '“The ship sees us! She’s turning for the cove — you did it, Bram. The light is lit, and every sailor out there is coming home.”',
};

// Wrong-click answers: sensible, in-story, never silent. Keyed by hotspot,
// then by what is missing. input.js picks the first matching entry.
export const WRONG_LINES = {
  lantern: [
    {
      when: (s) => !s.hasOil,
      speaker: 'bram',
      text: 'The lantern is empty as a drunk’s promise. It needs oil — the can is in the drawer.',
    },
    {
      when: (s) => s.hasOil && !s.lanternFilled,
      speaker: 'pip',
      text: '“You’ve got the can, Bram! Pour it in — don’t just stand there admiring it.”',
    },
    {
      when: (s) => s.lanternFilled && !s.lanternLit,
      speaker: 'bram',
      text: 'Filled to the brim. One match and she’ll burn all night.',
    },
  ],
  drawer: [
    {
      when: (s) => !s.hasKey,
      speaker: 'bram',
      text: 'Locked tight, and the key hangs by the door where I left it. Three winters I’ve meant to oil that lock.',
    },
    {
      when: (s) => s.hasKey && !s.drawerUnlocked,
      speaker: 'pip',
      text: '“Use the key, Bram! The key you’re holding! Gulls remember — keepers forget.”',
    },
    {
      when: (s) => s.drawerOpen && !s.hasOil,
      speaker: 'bram',
      text: 'The drawer stands open. The oil can is right there — take it.',
    },
    {
      when: (s) => s.hasOil,
      speaker: 'pip',
      text: '“Drawer’s done its job. The lantern’s the thing now — fill it!”',
    },
  ],
  keyhook: [
    {
      when: (s) => s.hasKey,
      speaker: 'pip',
      text: '“The hook’s empty — the key’s in your pocket, where it belongs. On with it!”',
    },
  ],
};

// The line the bar shows right now: the win line, the latest step line, or
// the opening line. input.js stores the current line on the game object;
// this helper builds the fallback (idle) line per state so the bar is never
// empty and the gull's memory is always visible.
export function idleLine(state) {
  if (state.won) return WIN_LINE;
  if (state.lanternFilled) {
    return {
      speaker: 'pip',
      text: '“Lantern’s full, drawer’s open, key did its work — strike the match, Bram!”',
    };
  }
  if (state.hasOil) {
    return {
      speaker: 'bram',
      text: 'Oil in hand, key in pocket. The lantern on the table is waiting.',
    };
  }
  if (state.drawerOpen) {
    return {
      speaker: 'pip',
      text: '“The can’s in the open drawer — I can see it from up here! Take it!”',
    };
  }
  if (state.drawerUnlocked) {
    return {
      speaker: 'bram',
      text: 'Drawer unlocked. Pull it open and see what the winters hid.',
    };
  }
  if (state.hasKey) {
    return {
      speaker: 'pip',
      text: '“Key in hand! The drawer’s next — you remember where the drawer is, don’t you?”',
    };
  }
  return OPENING;
}
