// Prints the rendered width of strings in the deck font: node scripts/measure.mjs 44 "Texte" "Autre"…
import { launch } from './browser.mjs';

const [size = '44', ...strings] = process.argv.slice(2);
const browser = await launch();
const page = await browser.newPage();
await page.setContent('<body style="font-family:\'Avenir Next\',\'Helvetica Neue\',sans-serif;font-weight:500;font-variant-numeric:lining-nums tabular-nums"></body>');
const out = await page.evaluate(
  ({ size, strings }) =>
    strings.map((s) => {
      const el = document.createElement('span');
      el.style.cssText = `font-size:${size}px;letter-spacing:-0.012em;white-space:nowrap`;
      el.textContent = s;
      document.body.appendChild(el);
      const w = el.getBoundingClientRect().width;
      el.remove();
      return `${Math.round(w)}\t${s}`;
    }),
  { size: Number(size), strings },
);
console.log(out.join('\n'));
await browser.close();
