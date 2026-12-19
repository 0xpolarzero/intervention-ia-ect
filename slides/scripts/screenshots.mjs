// Captures deck states at 1920 × 1080 from a running server (vite preview) and
// checks each one: no request leaves localhost, no page error, no visible text
// within 40 px of the edges, no two visible text runs overlapping.
// Usage: node scripts/screenshots.mjs [--base URL] [--out DIR] [--slides S01-S10] [--play]
//   --play also enters each clip state by a forward step and checks that the
//   clip plays, then settles on its final still.
import { mkdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { launch } from './browser.mjs';

const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : def;
};
const base = opt('--base', 'http://localhost:4173');
const out = resolve(opt('--out', 'preview/p01'));
const [from, to] = opt('--slides', 'S01-S99').split('-');
const play = args.includes('--play');
const HEROES = JSON.parse(readFileSync(resolve(import.meta.dirname, '../src/hero/heroes.json'), 'utf8'));
mkdirSync(out, { recursive: true });

const browser = await launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
const problems = [];
const external = new Set();
page.on('request', (r) => {
  const u = new URL(r.url());
  if (!['localhost', '127.0.0.1'].includes(u.hostname) && !['data:', 'blob:'].includes(u.protocol)) external.add(r.url());
});
page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
page.on('console', (m) => m.type() === 'error' && problems.push(`console: ${m.text()}`));

await page.goto(`${base}/?deck=1`);
await page.waitForFunction(() => Array.isArray(window.__DECK__));
const deck = await page.evaluate(() => window.__DECK__);
const keyNum = (k) => parseInt(k.slice(1), 10);
const states = deck.filter((s) => keyNum(s.key) >= keyNum(from) && keyNum(s.key) <= keyNum(to));

async function show(hash) {
  await page.evaluate((h) => (location.hash = h), hash);
  await page.waitForFunction((h) => location.hash === '#' + h && document.querySelector('.slide') !== null, hash);
  await page.waitForTimeout(250);
  // Clip stills must be decoded before the capture.
  await page.evaluate(() => Promise.all([...document.images].filter((i) => !i.complete).map((i) => new Promise((r) => (i.onload = i.onerror = r)))));
  await page.waitForTimeout(150);
}

/** Visible text runs (effective opacity > 0.5) with their canvas-space boxes. */
const textRuns = () =>
  page.evaluate(() => {
    const opacity = (el) => {
      let o = 1;
      for (let e = el; e && e !== document.body; e = e.parentElement) {
        const cs = getComputedStyle(e);
        if (cs.visibility === 'hidden' || cs.display === 'none') return 0;
        o *= parseFloat(cs.opacity);
      }
      return o;
    };
    const stage = document.querySelector('.stage').getBoundingClientRect();
    const k = stage.width / 1920;
    const runs = [];
    const walk = document.createTreeWalker(document.querySelector('.slide'), NodeFilter.SHOW_TEXT);
    let n = 0;
    while (walk.nextNode()) {
      const node = walk.currentNode;
      const el = node.parentElement;
      if (!node.data.trim() || getComputedStyle(el).color === 'rgba(0, 0, 0, 0)' || opacity(el) < 0.5) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      n++;
      for (const b of range.getClientRects()) {
        if (b.width < 1) continue;
        runs.push({ id: n, text: node.data.trim().slice(0, 28), x: (b.left - stage.left) / k, y: (b.top - stage.top) / k, r: (b.right - stage.left) / k, b: (b.bottom - stage.top) / k });
      }
    }
    return runs;
  });

function checkLayout(name, runs) {
  for (const t of runs) {
    if (t.x < 40 || t.y < 40 || t.r > 1880 || t.b > 1040) problems.push(`${name}: "${t.text}" near the edge (${t.x | 0},${t.y | 0})–(${t.r | 0},${t.b | 0})`);
  }
  for (let i = 0; i < runs.length; i++) {
    for (let j = i + 1; j < runs.length; j++) {
      const a = runs[i];
      const b = runs[j];
      if (a.id === b.id) continue;
      // Line boxes include leading; shrink them to the glyph band before testing.
      const pad = (t) => (t.b - t.y) * 0.18;
      const ox = Math.min(a.r, b.r) - Math.max(a.x, b.x);
      const oy = Math.min(a.b - pad(a), b.b - pad(b)) - Math.max(a.y + pad(a), b.y + pad(b));
      if (ox > 2 && oy > 2) problems.push(`${name}: "${a.text}" overlaps "${b.text}"`);
    }
  }
}

for (const s of states) {
  const name = `${s.key}-${s.hash}`;
  await show(s.hash);
  checkLayout(name, await textRuns());
  await page.screenshot({ path: `${out}/${name}.png` });
}
console.log(`captured ${states.length} states into ${out}`);

if (play) {
  for (const [id, h] of Object.entries(HEROES)) {
    const i = deck.findIndex((s) => s.id === h.state);
    if (i <= 0 || !states.some((s) => s.id === h.state)) continue;
    const s = deck[i];
    const name = `${s.key}-${s.hash}`;
    await show(deck[i - 1].hash);
    await page.keyboard.press('ArrowRight');
    const ms = (h.frames / h.fps) * 1000;
    await page.waitForTimeout(ms * 0.55);
    const mid = await page.evaluate(() => {
      const v = document.querySelector('.slide video');
      return v ? { visible: getComputedStyle(v).visibility, paused: v.paused, t: v.currentTime, src: v.currentSrc.split('/').pop() } : null;
    });
    await page.screenshot({ path: `${out}/${name}-play-mid.png` });
    await page.waitForTimeout(ms * 0.45 + 900);
    const end = await page.evaluate(() => {
      const img = document.querySelector('.slide img');
      const v = document.querySelector('.slide video');
      return { still: img && getComputedStyle(img).visibility, video: v && getComputedStyle(v).visibility, ended: v?.ended };
    });
    await page.screenshot({ path: `${out}/${name}-play-end.png` });
    const ok = mid && mid.visible === 'visible' && !mid.paused && end.still === 'visible' && end.video === 'hidden';
    console.log(`${id} forward play: mid ${JSON.stringify(mid)} · end ${JSON.stringify(end)} → ${ok ? 'OK' : 'FAILED'}`);
    if (!ok) problems.push(`${id}: forward playback did not play then settle on the still`);
  }
}

await browser.close();
if (external.size) problems.push(`external requests: ${[...external].join(', ')}`);
if (problems.length) {
  console.log('problems:\n' + problems.join('\n'));
  process.exitCode = 1;
} else console.log('layout OK · no external request · no page error');
