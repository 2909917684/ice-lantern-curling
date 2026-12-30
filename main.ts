// Ice Lantern Curling entrypoint for the make.fun best-curling-game bounty.
// The playable game is the single offline page in game/index.html. This
// program stages that page plus the four screenshots into the output folder
// and asks the vendored make.fun library to build dossier.json from them.
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Caps mirror the bounty gate: at most four screenshots of 256 KiB each and
// a dossier text budget that comfortably holds our one-file game.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function stage(source: string, target: string): void {
  if (!existsSync(source)) return;
  cpSync(source, target, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
stage(join(repoRoot, 'game'), join(outputDir, 'game'));
stage(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'));

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  const shots = readdirSync(join(outputDir, 'screenshots')).length;
  console.log(`dossier.json written (${dossier.length} bytes, ${shots} screenshots)`);
} catch (error) {
  if (error instanceof DossierError) {
    console.error(`dossier refused: ${error.message}`);
    process.exitCode = 1;
  } else {
    throw error;
  }
}
