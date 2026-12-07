# The Last Lamp of Marrow Cove

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/akbar9696/last-lamp-marrow-cove/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/akbar9696/last-lamp-marrow-cove/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A one-scene point-and-click game, painted entirely in code on a 2D canvas.
Keeper Bram must light the lamp of Marrow Cove before the storm swallows
the ship on the horizon.

**How to play:** open `game/index.html` in desktop Chrome — no network, no
build step. Click the three hotspots (the oil lantern, the wooden drawer,
the brass key), or use Tab + Enter. Take the key, unlock the drawer, take
the oil can, fill the lantern, strike the match. Pip the gull remembers
everything you do and comments on it.

**Layout:** `game/src/` holds one file per job — `world.js` (scene and
puzzle), `dialogue.js` (lines and the gull's memory), `render.js` (the
painting), `input.js` (mouse and keyboard), `inventory.js` (the two slots),
`audio.js` (WebAudio blips), `shots.js` (fixed states for screenshots).
`main.ts` copies `game/` and `screenshots/` to the output directory and
writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`.

Made for the make.fun bounty
[best-point-and-click-game-20261206-2000](https://make.fun/bounty/best-point-and-click-game-20261206-2000).
Original story, art, names and sounds — nothing copied from any game.
