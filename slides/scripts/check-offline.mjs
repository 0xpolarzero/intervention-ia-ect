// Fails if the built deck references anything outside dist/ (fonts, media, scripts).
// SVG/XML namespace URIs are identifiers, not network requests, and are ignored,
// as are the documentation links that libraries print in console warnings.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';

const dist = resolve(import.meta.dirname, '../dist');
const TEXT = new Set(['.html', '.js', '.css', '.json', '.svg', '.mjs']);
const NAMESPACES = [/^https?:\/\/www\.w3\.org\//, /^https?:\/\/react\.dev\/errors/, /^https:\/\/motion\.dev\/troubleshooting\//];
const found = [];
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else files.push(p);
  }
})(dist);
for (const p of files) {
  if (!TEXT.has(extname(p))) continue;
  const src = readFileSync(p, 'utf8');
  for (const m of src.matchAll(/(?:https?:)?\/\/[a-z0-9.-]+\.[a-z]{2,}[^\s"'`)]*/gi)) {
    const url = m[0];
    if (!/^https?:/i.test(url) && !/^\/\/[a-z]/i.test(url)) continue;
    if (NAMESPACES.some((re) => re.test(url))) continue;
    found.push(`${p.slice(dist.length + 1)}: ${url.slice(0, 120)}`);
  }
}
const fonts = files.filter((p) => p.endsWith('.woff2')).length;
const media = files.filter((p) => /\.(mp4|webm|png)$/.test(p)).map((p) => p.slice(dist.length + 1));
console.log(`${files.length} files · ${fonts} bundled woff2 · media: ${media.join(', ')}`);
if (found.length) {
  console.log('External references:\n' + [...new Set(found)].join('\n'));
  process.exit(1);
}
console.log('offline: no external reference');
