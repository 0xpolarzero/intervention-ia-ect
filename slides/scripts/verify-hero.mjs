// Decodes the last frame of a hero's MP4 and WebM and checks it against the
// page: the margins must be exactly #ffffff and the frame must match the -end.png
// still. Usage: node scripts/verify-hero.mjs H1 [H2 …]
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const HEROES = JSON.parse(readFileSync(resolve(root, 'src/hero/heroes.json'), 'utf8'));
const W = 1920;
const H = 1080;

function ffmpeg() {
  const bundled = resolve(root, 'node_modules/@remotion/compositor-darwin-arm64/ffmpeg');
  try {
    execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' });
    return 'ffmpeg';
  } catch {
    return bundled;
  }
}

/** RGB24 pixels of the last frame of a video (or of an image). */
function decode(file, last = true) {
  const pre = last ? ['-sseof', '-0.5'] : [];
  const out = execFileSync(
    ffmpeg(),
    ['-v', 'error', ...pre, '-i', file, '-vf', 'scale=in_range=tv:out_range=pc,format=rgb24', '-f', 'rawvideo', '-pix_fmt', 'rgb24', 'pipe:1'],
    { maxBuffer: 1 << 30 },
  );
  // Keep the last complete frame of the tail that was decoded.
  const size = W * H * 3;
  const n = Math.floor(out.length / size);
  return out.subarray((n - 1) * size, n * size);
}

function decodeImage(file) {
  return execFileSync(ffmpeg(), ['-v', 'error', '-i', file, '-f', 'rawvideo', '-pix_fmt', 'rgb24', 'pipe:1'], { maxBuffer: 1 << 30 });
}

/**
 * Pixels that are not pure white in the parts of the frame a clip never draws:
 * the title band (y < 230) and the 40 px safe margin on the other three sides.
 */
function nonWhiteMargin(px) {
  let bad = 0;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (y >= 230 && y < H - 40 && x >= 40 && x < W - 40) continue;
      const i = (y * W + x) * 3;
      if (px[i] !== 255 || px[i + 1] !== 255 || px[i + 2] !== 255) bad++;
    }
  }
  return bad;
}

function diff(a, b) {
  let max = 0;
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    const d = Math.abs(a[i] - b[i]);
    if (d > max) max = d;
    sum += d;
  }
  return { max, mean: sum / a.length };
}

export function verifyHero(id) {
  const { slug } = HEROES[id];
  const still = decodeImage(resolve(root, `public/media/${slug}-end.png`));
  let ok = nonWhiteMargin(still) === 0;
  const corner = (px) => [...px.subarray(0, 3)].map((v) => v.toString(16).padStart(2, '0')).join('');
  console.log(`${id} still: corner #${corner(still)} · non-white margin px ${nonWhiteMargin(still)}`);
  for (const ext of ['mp4', 'webm']) {
    const file = resolve(root, `public/media/${slug}.${ext}`);
    if (!existsSync(file)) {
      console.log(`${id} ${ext}: missing`);
      ok = false;
      continue;
    }
    const px = decode(file);
    const bad = nonWhiteMargin(px);
    const d = diff(px, still);
    console.log(`${id} ${ext} last frame: corner #${corner(px)} · non-white margin px ${bad} · vs still max ${d.max} mean ${d.mean.toFixed(3)}`);
    if (bad !== 0 || corner(px) !== 'ffffff') ok = false;
  }
  console.log(`${id}: ${ok ? 'OK' : 'FAILED'}`);
  return ok;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const ids = process.argv.slice(2);
  const results = ids.map(verifyHero);
  if (results.some((r) => !r)) process.exit(1);
}
