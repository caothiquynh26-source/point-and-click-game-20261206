# The Kite Mender

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/caothiquynh26-source/point-and-click-game-20261206/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/caothiquynh26-source/point-and-click-game-20261206/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

make.fun bounty: https://make.fun/bounty/best-point-and-click-game-20261206-2000

A small, complete point and click game you play in a desktop browser with no
install and no network. You are the apprentice on Master Bram's rooftop at
golden hour. The festival kite tore in the morning wind, and dusk is coming.

## The story

Mend the kite, then let her fly. The spool of thread is on the bench, the
glue is already in your satchel, and the brass key opens the roof door —
but only once the kite is whole. Bram remembers what you did: ask him
anything and he answers for where you are in the story, not where you
started.

## How to play

1. **Click** the torn kite, the spool, the door or Bram himself to look
   and listen.
2. **Click an item** in the satchel strip (brass key, glue tin, spool of
   thread), then **click a hotspot** to use it there.
3. Stitch the tear with thread, seal the seam with glue, unlock the roof
   door with the brass key — and watch the kite fly.

## Running it

Open `game/index.html` in desktop Chrome (or serve `game/` from any
static server). No network, no build step: the whole scene is painted
in code. `main.ts` (Node 22) hands the game in — it copies `game/` and
`screenshots/` to `/output` and writes `dossier.json` with the kit's
`buildDossier`.

## Screenshots

Four real renders of the game's own code: the opening scene, the thread
picked up, the kite mended, and the kite flying at the end.
