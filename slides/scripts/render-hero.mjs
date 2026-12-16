// Pre-renders hero clips with Remotion: MP4 (H.264, 60 fps) + WebM (VP9), the
// final still (lossless PNG, same pixels as the page) and control frames, then
// checks the decoded last frame (see verify-hero.mjs).
// Usage: node scripts/render-hero.mjs H1 H2 [--stills]   (--stills: control frames and still only)
import { mkdirSync, readFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import { headlessShellPath } from './browser.mjs';
import { verifyHero } from './verify-hero.mjs';

const root = resolve(import.meta.dirname, '..');
const HEROES = JSON.parse(readFileSync(resolve(root, 'src/hero/heroes.json'), 'utf8'));
const args = process.argv.slice(2);
const stillsOnly = args.includes('--stills');
const ids = args.filter((a) => !a.startsWith('--'));
if (!ids.length) throw new Error('Usage: node scripts/render-hero.mjs H1 [H2 …] [--stills]');
for (const id of ids) if (!HEROES[id]) throw new Error(`Unknown hero ${id}`);

const media = resolve(root, 'public/media');
const preview = resolve(root, 'preview/heroes');
mkdirSync(media, { recursive: true });
mkdirSync(preview, { recursive: true });

const browserExecutable = headlessShellPath() ?? null;
// publicDir points at remotion/ so the bundle does not copy public/media into itself.
const serveUrl = await bundle({ entryPoint: resolve(root, 'remotion/index.ts'), publicDir: resolve(root, 'remotion') });
let failed = false;
try {
  for (const id of ids) {
    const hero = HEROES[id];
    const composition = await selectComposition({ serveUrl, id, browserExecutable });
    const t0 = Date.now();
    if (!stillsOnly) {
      const common = { serveUrl, composition, browserExecutable, pixelFormat: 'yuv420p', colorSpace: 'bt709', imageFormat: 'png' };
      await renderMedia({ ...common, codec: 'h264', crf: 14, x264Preset: 'slow', outputLocation: resolve(media, `${hero.slug}.mp4`) });
      // VP9 fallback for browsers built without H.264 (Chromium, some Linux builds).
      await renderMedia({ ...common, codec: 'vp9', crf: 18, outputLocation: resolve(media, `${hero.slug}.webm`) });
      console.log(`${id}: mp4 + webm in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
    }
    await renderStill({ serveUrl, composition, browserExecutable, frame: composition.durationInFrames - 1, imageFormat: 'png', output: resolve(media, `${hero.slug}-end.png`) });
    for (const frame of hero.controlFrames) {
      const name = `${id.toLowerCase()}-frame-${String(frame).padStart(3, '0')}.png`;
      await renderStill({ serveUrl, composition, browserExecutable, frame, imageFormat: 'png', output: resolve(preview, name) });
    }
    console.log(`${id}: still + ${hero.controlFrames.length} control frames → preview/heroes/`);
    if (!stillsOnly && !verifyHero(id)) failed = true;
  }
} finally {
  // The webpack bundle lives in the OS temp folder (~45 MB): remove it once rendered.
  rmSync(serveUrl, { recursive: true, force: true });
}
if (failed) process.exit(1);
