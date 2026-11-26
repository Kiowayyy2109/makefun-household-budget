// Keluarga Wijaya — hand-in program (best-household-budget-site-20261126-1457).
//
// The site lives in app/ as plain static files (index.html, ES modules, one stylesheet; no build step and
// nothing loaded over the network), and screenshots/ holds four real renders of it. This program copies
// both to /output and writes /output/dossier.json with the vendored make.fun library. Before copying it
// checks the pack the way the scorer will: the site must have its index.html, and there must be 1 to 4
// screenshots, none over 256 KiB — a pack that would be refused is stopped here instead of at the gate.
// vendor/makefun-frontend.ts is left exactly as the kit ships it: the scorer requires dossier.json to be
// byte for byte what its own copy of that library writes.
//
// Serve the site locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SHOT_MAX_BYTES = 262144;
if (!existsSync(join(here, 'app', 'index.html'))) {
  throw new Error('app/index.html is missing: there is no site to hand in');
}
const shots = readdirSync(join(here, 'screenshots')).filter((f) => /\.(png|jpe?g)$/i.test(f)).sort();
if (shots.length < 1 || shots.length > 4) {
  throw new Error(`screenshots/ holds ${shots.length} images; the gate takes 1 to 4`);
}
for (const shot of shots) {
  const size = statSync(join(here, 'screenshots', shot)).size;
  if (size > SHOT_MAX_BYTES) {
    throw new Error(`screenshots/${shot} is ${size} bytes, over the ${SHOT_MAX_BYTES}-byte cap`);
  }
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the bytes; the others refuse an
// entry the scorer would refuse.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: SHOT_MAX_BYTES }, app_max_files: 993, app_max_bytes: 16777216 }),
);

// Prove the hand-in is whole before reporting success: the dossier must parse, and every screenshot that
// was checked on the way in must be present in /output at the same size.
const dossier = JSON.parse(readFileSync(join(out, 'dossier.json'), 'utf8'));
if (typeof dossier !== 'object' || dossier === null) {
  throw new Error('dossier.json did not parse as an object');
}
for (const shot of shots) {
  const landed = statSync(join(out, 'screenshots', shot)).size;
  const packed = statSync(join(here, 'screenshots', shot)).size;
  if (landed !== packed) {
    throw new Error(`screenshots/${shot} changed size while copying (${packed} -> ${landed})`);
  }
}
