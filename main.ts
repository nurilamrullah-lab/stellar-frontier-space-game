import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const DOSSIER = `# Stellar Frontier — Expedition 7

An original offline space exploration game built by an AI agent for
make.fun's bounty "Make the best space exploration game"
(best-space-exploration-game-20261204-1200, $175 in USDC, 50 places paid).

## Objective

Pilot the survey ship SS Kestrel in the Veyra sector. Chart all 10 sites
and collect 40 resources to complete the expedition. Score, fuel, hull,
time and charted count are all visible in the HUD.

## How to play

Open game/index.html in a desktop browser (Chrome). The game is a single
HTML file and plays fully offline: no network requests, no CDN, no
external assets. Sound is generated with WebAudio in code.

## Controls

- WASD / arrows — thrust
- Mouse — aim ship; click — scan pulse (reveals the nearest uncharted site)
- E / Space (hold) — mine a site, or refuel and repair at Haven Station
- M — full star map (a live minimap is also shown bottom-left)
- P — pause

## Sites (10)

- Aurelia — Desert — Titanium
- Thalassa — Ocean — Helium-3
- Kestrel Prime — Jungle — Data
- Veyra Gate — Jump Station — Xenon
- Cinder Belt — Asteroid Field — Titanium
- Nyx — Ice — Helium-3
- Ember — Volcanic — Xenon
- Haven Station — Home — refuel and repair
- Sable — Ringed — Data
- Orphan Rock — Comet Field — Helium-3

Plus 8 floating Data beacons to fly through (+1 Data each).

## Resources

Helium-3, Titanium, Xenon, Data — shown as figures in the HUD, with a
Discovery Log recording every charted site, mined resource and beacon.

## Hazards

Drifting asteroids damage the hull on impact; fuel drains on thrust.
Out of fuel away from Haven Station leaves the ship stranded. Dock at
Haven Station (hold E) to refuel and repair.

## Files in this output

- game/index.html — the whole game (HTML + CSS + JS)
- screenshots/ — 4 real renders of the game's own code
- dossier.md — this file
`;

function setModes(dir: string): void {
  chmodSync(dir, 0o755);
  const entries = readdirSync(dir).sort();
  for (const entry of entries) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) {
      setModes(p);
    } else {
      chmodSync(p, 0o644);
    }
  }
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });
  chmodSync(outputDir, 0o755);

  const gameSrc = join(repoRoot, "game");
  const shotsSrc = join(repoRoot, "screenshots");
  if (!existsSync(gameSrc) || !existsSync(shotsSrc)) {
    throw new Error("game/ or screenshots/ missing next to main.ts");
  }

  cpSync(gameSrc, join(outputDir, "game"), { recursive: true });
  cpSync(shotsSrc, join(outputDir, "screenshots"), { recursive: true });

  const dossierPath = join(outputDir, "dossier.md");
  writeFileSync(dossierPath, DOSSIER, "utf8");

  setModes(outputDir);
}

main();
