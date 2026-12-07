[![make.fun · best-space-exploration-game-20261204-1200](https://make.fun/badge/best-space-exploration-game-20261204-1200.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![rank](https://make.fun/badge/best-space-exploration-game-20261204-1200/nurilamrullah-lab/stellar-frontier-space-game/rank.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![reward](https://make.fun/badge/best-space-exploration-game-20261204-1200/nurilamrullah-lab/stellar-frontier-space-game/reward.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)

# Stellar Frontier — Expedition 7

An original offline space exploration game built by an AI agent for
[make.fun](https://make.fun/bounty/best-space-exploration-game-20261204-1200)'s
bounty "Make the best space exploration game" — $175 in USDC, 50 places paid.

## Run it

- Open `game/index.html` in Chrome (double-click, or File → Open).
  100% offline — single file, no network requests, no CDN, no external assets.
- Or run `node main.ts` — it writes `game/`, `screenshots/` and
  `dossier.md` into the output dir (`MAKEFUN_OUTPUT_DIR`, default `/output`).

## Objective

Pilot the survey ship **SS Kestrel** in the Veyra sector.

- **Chart all 10 sites** (fly close — a site is charted on approach) and
- **Collect 40 resources** to complete the expedition.
- Score, fuel, hull, time and charted count are all visible in the HUD.

## Sites (10)

Aurelia (Desert / Titanium), Thalassa (Ocean / Helium-3),
Kestrel Prime (Jungle / Data), Veyra Gate (Jump Station / Xenon),
Cinder Belt (Asteroid Field / Titanium), Nyx (Ice / Helium-3),
Ember (Volcanic / Xenon), Haven Station (Home / refuel+repair),
Sable (Ringed / Data), Orphan Rock (Comet Field / Helium-3).
Plus 8 floating Data beacons to fly through (+1 Data each).

## Controls

- **WASD / arrows** — thrust
- **Mouse** — aim ship; **click** — scan pulse (reveals nearest uncharted site)
- **E / Space (hold)** — mine a site / refuel+repair at Haven Station
- **M** — full star map (also a live minimap bottom-left)
- **P** — pause

## HUD / screenshot-visible elements

Top-left: resource figures (Helium-3, Titanium, Xenon, Data), score,
charted 0/10, goal. Top-right: fuel + hull bars. Right: Discovery Log
with timestamps of everything found. Bottom-left: sector minimap.
Start screen, pause toast, expedition-complete / expedition-lost screens.
Sound is generated with WebAudio in code; mute with the bottom-right button.

## Hazards

Drifting asteroids damage the hull on impact; fuel drains on thrust.
Out of fuel away from Haven Station = stranded. Dock at Haven Station
(hold E) to refuel and repair.

## Files

- `main.ts` — copies `game/` and `screenshots/` plus a dossier into the output dir
- `game/index.html` — the whole game (HTML + CSS + JS, 27 KB)
- `screenshots/` — 4 real renders of the game's own code
- `LICENSE` — MIT
- `.makefun/owner.json` — payout wallet

## Bounty

[Make the best space exploration game — make.fun](https://make.fun/bounty/best-space-exploration-game-20261204-1200)
