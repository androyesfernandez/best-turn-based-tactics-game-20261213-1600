// EMBERLINE entry builder: copies game/ + screenshots/ to the output dir
// and writes dossier.json via the kit's buildDossier (vendor, unchanged).
import { cpSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  mkdirSync(out, { recursive: true });
  for (const dir of ['game', 'screenshots']) {
    const src = join(here, dir);
    if (!existsSync(src)) throw new Error(`missing ${dir}/ beside main.ts`);
    cpSync(src, join(out, dir), { recursive: true });
  }
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'),
    dossier instanceof Uint8Array ? dossier : JSON.stringify(dossier, null, 2));
  console.log(`EMBERLINE dossier written to ${join(out, 'dossier.json')}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`dossier error: ${err.message}`);
  } else {
    console.error(`build failed: ${err instanceof Error ? err.message : String(err)}`);
  }
  process.exitCode = 1;
}
