# STASIUN KECIL: DUA PAGI

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Tkebun47/best-spot-the-difference-game-20261216-0400-entry/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Tkebun47/best-spot-the-difference-game-20261216-0400-entry/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

A spot-the-difference game painted entirely in procedural canvas — no image
files, no audio files, no network requests. Two near-identical panels sit side
by side; click a difference on either panel and a golden ring marks it on
both, with a pentatonic chime that climbs as your combo grows.

Three rounds, each a small Indonesian scene at a different hour:

1. **Stasiun Pagi** — a little station at dawn: locomotive, coffee cart,
   platform clock, a cat on the bench. 7 differences.
2. **Bengkel Sepeda** — a bicycle workshop in late morning: pegboard tools,
   tyre stack, poster, hanging bulb. 9 differences.
3. **Perpustakaan Malam** — a lamplit library at night: moonlit window,
   bookshelves, globe, candles. 11 differences.

Wrong clicks shake the panel and cost five seconds; hints are limited and
pulse cyan on both panels; the clock can run out into a relaxed overtime
mode that still lets you finish, just with fewer stars. Keyboard: **H**
hint, **P**/**Esc** pause, **R** restart round, **M** mute, **Enter** to
advance.

## Play

Serve the `game/` folder with any static HTTP server and open it in desktop
Chrome, for example:

```sh
cd game && python3 -m http.server 8080
# then open http://localhost:8080
```

## Layout

- `game/index.html` + `game/style.css` — page shell
- `game/src/main.js` — game state, HUD, input, screens
- `game/src/levels.js` — the three rounds and their difference coordinates
- `game/src/scene-station.js`, `scene-workshop.js`, `scene-library.js` —
  one procedural painter per scene
- `game/src/draw-helpers.js` — shared canvas painting helpers
- `game/src/audio.js` — procedural WebAudio chimes
- `main.ts` — hand-in program: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` via `vendor/makefun-game.ts`
- `screenshots/` — four real renders, all mid-game

Entered in the make.fun bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).
Play it here: https://make.fun/r/85mwn9zn

<sub>Entered on [make.fun](https://make.fun/?ref=85mwn9zn&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>

MIT licensed.
