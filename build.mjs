#!/usr/bin/env node
// Copies the built Vite bundle from slides/dist/ into docs/ for GitHub Pages.
// Usage: `node build.mjs` (or `cd slides && npm run build`).

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const DOCS = join(ROOT, 'docs');
const SLIDES_BUILD = join(ROOT, 'slides', 'dist');

if (!existsSync(join(SLIDES_BUILD, 'index.html'))) {
  console.error('erreur : slides/dist/index.html introuvable (lancer `cd slides && npm run build`).');
  process.exit(1);
}

mkdirSync(DOCS, { recursive: true });
for (const entry of readdirSync(DOCS)) {
  rmSync(join(DOCS, entry), { recursive: true, force: true });
}

cpSync(SLIDES_BUILD, DOCS, { recursive: true, filter: (src) => !src.endsWith('.DS_Store') });
writeFileSync(join(DOCS, '.nojekyll'), '');

console.log('docs/ mis à jour depuis slides/dist/ (index.html, assets/, media/, methode.pdf).');
