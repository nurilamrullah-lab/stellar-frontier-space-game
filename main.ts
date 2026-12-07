// Stellar Frontier — Expedition 7: hand-in program (Node 22, standard library only).
//
// What it does: copies the playable static game (game/) and the screenshots
// (screenshots/) from this repository into the grader's output directory and
// writes dossier.json there with the make.fun library (vendor/makefun-game.ts).
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The dossier is byte for byte what buildDossier writes from the copied files,
// so the two grader runs of this program always produce identical output.

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

// Repo root: the directory this file lives in. Output: the grader's /output,
// or MAKEFUN_OUTPUT_DIR when set (local runs).
const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps, from the bounty: only text_max_bytes shapes the
// dossier's bytes; the rest refuse an entry the scorer would refuse.
const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function abort(message: string): never {
  console.error(`hand-in failed: ${message}`);
  process.exit(1);
}

// Copy a whole directory tree, then force plain readable modes (0755 for
// directories, 0644 for files) so the grader can read everything it is given.
function copyTree(source: string, target: string): void {
  cpSync(source, target, { recursive: true });
  const fixModes = (dir: string): void => {
    chmodSync(dir, 0o755);
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) fixModes(path);
      else if (entry.isFile()) chmodSync(path, 0o644);
    }
  };
  fixModes(target);
}

function main(): void {
  const gameDir = join(repoRoot, 'game');
  const shotsDir = join(repoRoot, 'screenshots');
  if (!existsSync(join(gameDir, 'index.html'))) {
    abort('game/index.html is missing — the game is a static page at game/\'s root');
  }
  if (!existsSync(shotsDir)) abort('screenshots/ is missing — it holds 3 or 4 renders of the game');

  mkdirSync(outDir, { recursive: true });
  copyTree(gameDir, join(outDir, 'game'));
  copyTree(shotsDir, join(outDir, 'screenshots'));

  let dossier: string;
  try {
    dossier = buildDossier(outDir, dossierCaps);
  } catch (err) {
    abort(err instanceof Error ? err.message : String(err));
  }
  const dossierPath = join(outDir, 'dossier.json');
  writeFileSync(dossierPath, dossier);
  chmodSync(dossierPath, 0o644);
  console.log(`hand-in complete: ${dossierPath} (${Buffer.byteLength(dossier)} bytes)`);
}

main();
