// Renders a publication-grade, two-page recto-verso A4 PDF directly from src/data/method.ts
// into public/methode.pdf using Playwright headless Chromium.
//   Page 1 (Recto): 01 Avant d'ouvrir le chat + 02 Poser la demande
//   Page 2 (Verso): 03 Relire et contrôler + 04 Quand la réponse est ratée + Limite
// Usage: node scripts/render-method-pdf.mjs [--preview-dir /path/to/dir]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { chromium } from 'playwright-core';
import { headlessShellPath } from './browser.mjs';
import { METHOD_CONTENT } from '../src/data/method.ts';

const ROOT = resolve(import.meta.dirname, '..');
const OUT_PDF = resolve(ROOT, 'public/methode.pdf');

const args = process.argv.slice(2);
const previewIdx = args.indexOf('--preview-dir');
const previewDir = previewIdx >= 0 ? resolve(args[previewIdx + 1]) : null;

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const { step1, step2, step3, step4 } = METHOD_CONTENT;

const html = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>${esc(METHOD_CONTENT.title)} — Travailler avec l’IA</title>
<style>
  @page {
    size: A4 portrait;
    margin: 0;
  }

  :root {
    --paper: #ffffff;
    --ink: #111111;
    --body-muted: #464646;
    --mute: #6b6b6b;
    --hair: #e2e2e2;
    --rule: #c2c2c2;
    --accent: #b4470f;
    --pale: #faf4ef;
    --pale-border: #e7d6c8;
    --font: "Avenir Next", "Helvetica Neue", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body {
    width: 210mm;
    background: var(--paper);
    color: var(--ink);
    font-family: var(--font);
    font-size: 9.2pt;
    line-height: 1.48;
    font-variant-numeric: lining-nums tabular-nums;
    -webkit-font-smoothing: antialiased;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .page {
    width: 210mm;
    height: 297mm;
    padding: 15mm 16mm 13mm;
    display: flex;
    flex-direction: column;
    break-after: page;
    page-break-after: always;
  }

  .page-2 {
    padding: 11.5mm 16mm 10.5mm;
  }

  .page:last-child {
    break-after: auto;
    page-break-after: auto;
  }

  /* Page 1 Header */
  .head {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 10mm;
    padding-bottom: 7mm;
  }

  .head h1 {
    font-size: 22pt;
    line-height: 1.08;
    font-weight: 500;
    letter-spacing: -0.03em;
    color: var(--ink);
  }

  .head-intro {
    margin-top: 2.2mm;
    max-width: 118mm;
    font-size: 9.3pt;
    line-height: 1.45;
    color: var(--mute);
  }

  .head-meta {
    text-align: right;
    font-size: 7.9pt;
    line-height: 1.5;
    color: var(--mute);
    white-space: nowrap;
    flex: none;
  }

  .head-meta strong {
    color: var(--ink);
    font-weight: 600;
  }

  /* Page 2 running header */
  .running-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    padding-bottom: 4.5mm;
    font-size: 8pt;
    color: var(--mute);
  }

  .running-head strong {
    color: var(--ink);
    font-weight: 600;
  }

  /* Body & footer */
  .page-body {
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .page-foot {
    margin-top: auto;
    padding-top: 3mm;
    display: flex;
    justify-content: flex-end;
    align-items: baseline;
    font-size: 7.6pt;
    color: var(--mute);
  }

  /* Two-column editorial grid matching the site */
  .step {
    display: grid;
    grid-template-columns: 38mm 1fr;
    gap: 7mm;
    border-top: 0.75pt solid var(--rule);
    padding: 5.5mm 0 7mm;
  }

  .page-2 .step {
    padding: 2.9mm 0 3.5mm;
  }

  .page-2 .step:last-child {
    padding-bottom: 0;
  }

  .step-title {
    font-size: 9.8pt;
    line-height: 1.32;
    font-weight: 600;
    letter-spacing: -0.01em;
    color: var(--ink);
    display: flex;
    align-items: baseline;
    gap: 2.2mm;
  }

  .step-num {
    color: var(--accent);
    font-size: 9.1pt;
    font-weight: 600;
    flex: none;
  }

  .step-body {
    min-width: 0;
  }

  .lead {
    margin-bottom: 3.4mm;
    color: var(--ink);
  }

  .page-2 .lead {
    font-size: 8.75pt;
    line-height: 1.43;
    margin-bottom: 2.2mm;
  }

  /* 01 — Split decision */
  .split {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4.2mm;
  }

  .branch {
    border: 0.6pt solid var(--hair);
    border-top: 1.5pt solid var(--ink);
    padding: 3.6mm 4mm;
    background: var(--paper);
  }

  .branch.is-warn {
    border-color: var(--pale-border);
    border-top-color: var(--accent);
    background: var(--pale);
  }

  .branch-label {
    font-size: 9pt;
    font-weight: 600;
    color: var(--ink);
    margin-bottom: 1.5mm;
  }

  .branch.is-warn .branch-label {
    color: var(--accent);
  }

  .branch-body {
    font-size: 8.7pt;
    line-height: 1.46;
    color: var(--ink);
  }

  /* 02 — Numbered moves + contrast box */
  .moves {
    padding-left: 5mm;
    display: flex;
    flex-direction: column;
    gap: 3.8mm;
  }

  .moves > li {
    padding-left: 0.8mm;
  }

  .moves > li::marker {
    color: var(--accent);
    font-weight: 600;
  }

  .moves strong {
    font-weight: 600;
    color: var(--ink);
  }

  .example {
    margin-top: 2.6mm;
    border: 0.6pt solid var(--hair);
    border-left: 1.6pt solid var(--rule);
    background: #fafafa;
    padding: 2.6mm 3.4mm;
    display: flex;
    flex-direction: column;
    gap: 1.7mm;
  }

  .example-row {
    display: grid;
    grid-template-columns: 15mm 1fr;
    gap: 2.8mm;
    align-items: baseline;
    font-size: 8.55pt;
    line-height: 1.44;
  }

  .example-tag {
    font-size: 7pt;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.045em;
    white-space: nowrap;
  }

  .example-tag.is-avoid {
    color: var(--mute);
  }

  .example-tag.is-better {
    color: var(--accent);
  }

  .example-text.is-avoid {
    color: var(--body-muted);
  }

  /* 03 & 04 — Action tables (compact enough to sit cleanly on Page 2) */
  .tbl-head {
    display: grid;
    grid-template-columns: 40fr 60fr;
    gap: 5mm;
    padding: 0 0 1.6mm;
    border-bottom: 0.75pt solid var(--rule);
    font-size: 7pt;
    font-weight: 600;
    letter-spacing: 0.045em;
    text-transform: uppercase;
    color: var(--mute);
  }

  .tbl-row {
    display: grid;
    grid-template-columns: 40fr 60fr;
    gap: 5mm;
    padding: 1.75mm 0;
    border-bottom: 0.5pt solid var(--hair);
    align-items: baseline;
    font-size: 8.45pt;
    line-height: 1.38;
  }

  .tbl-cue {
    font-weight: 600;
    color: var(--ink);
  }

  .tbl-note {
    display: block;
    margin-top: 0.5mm;
    font-size: 7.5pt;
    font-weight: 400;
    color: var(--mute);
  }

  .subnote {
    margin-top: 2.4mm;
    font-size: 8.3pt;
    line-height: 1.4;
    color: var(--body-muted);
  }

  .reset {
    margin-top: 2.8mm;
    border-left: 1.6pt solid var(--accent);
    background: var(--pale);
    padding: 2.4mm 3.4mm;
    font-size: 8.5pt;
    line-height: 1.42;
  }

  .reset p + p {
    margin-top: 1.5mm;
  }

  .reset strong {
    font-weight: 600;
    color: var(--ink);
  }

  /* Limit */
  .limit-title {
    color: var(--mute);
    font-weight: 500;
  }

  .limit-body {
    font-size: 8.45pt;
    line-height: 1.42;
    color: var(--body-muted);
  }
</style>
</head>
<body>
  <!-- PAGE 1 : RECTO (01 + 02) -->
  <section class="page page-1">
    <header class="head">
      <div>
        <h1>${esc(METHOD_CONTENT.title)}</h1>
        <p class="head-intro">${esc(METHOD_CONTENT.intro)}</p>
      </div>
      <div class="head-meta">
        <div><strong>Travailler avec l’IA</strong> · CPGE ECT</div>
        <div>17 décembre 2026 · antton@amontlabs.com</div>
      </div>
    </header>

    <main class="page-body">
      <section class="step">
        <h2 class="step-title">
          <span class="step-num">${esc(step1.num)}</span>
          <span>${esc(step1.title)}</span>
        </h2>
        <div class="step-body">
          <p class="lead">${esc(step1.lead)}</p>
          <div class="split">
            ${step1.branches
              .map(
                (b, idx) => `<div class="branch${idx === 1 ? ' is-warn' : ''}">
              <p class="branch-label">${esc(b.label)}</p>
              <p class="branch-body">${esc(b.body)}</p>
            </div>`,
              )
              .join('')}
          </div>
        </div>
      </section>

      <section class="step">
        <h2 class="step-title">
          <span class="step-num">${esc(step2.num)}</span>
          <span>${esc(step2.title)}</span>
        </h2>
        <div class="step-body">
          <ol class="moves">
            ${step2.moves
              .map(
                (m) => `<li><strong>${esc(m.lead)}</strong> ${esc(m.body)}${
                  m.example
                    ? `<div class="example">
                  <div class="example-row">
                    <span class="example-tag is-avoid">À éviter</span>
                    <span class="example-text is-avoid">${esc(m.example.avoid)}</span>
                  </div>
                  <div class="example-row">
                    <span class="example-tag is-better">Mieux</span>
                    <span class="example-text">${esc(m.example.better)}</span>
                  </div>
                </div>`
                    : ''
                }</li>`,
              )
              .join('')}
          </ol>
        </div>
      </section>
    </main>

    <footer class="page-foot">
      <span>1 / 2</span>
    </footer>
  </section>

  <!-- PAGE 2 : VERSO (03 + 04 + Limite) -->
  <section class="page page-2">
    <header class="running-head">
      <span><strong>${esc(METHOD_CONTENT.title)}</strong> · Travailler avec l’IA</span>
      <span>CPGE ECT · 17 décembre 2026</span>
    </header>

    <main class="page-body">
      <section class="step">
        <h2 class="step-title">
          <span class="step-num">${esc(step3.num)}</span>
          <span>${esc(step3.title)}</span>
        </h2>
        <div class="step-body">
          <div class="tbl">
            <div class="tbl-head">
              <span>${esc(step3.colLeft)}</span>
              <span>${esc(step3.colRight)}</span>
            </div>
            ${step3.rows
              .map(
                (r) => `<div class="tbl-row">
              <div class="tbl-cue">${esc(r.cue)}</div>
              <div>${esc(r.action)}</div>
            </div>`,
              )
              .join('')}
          </div>
          <p class="subnote">${esc(step3.aiJudge)}</p>
        </div>
      </section>

      <section class="step">
        <h2 class="step-title">
          <span class="step-num">${esc(step4.num)}</span>
          <span>${esc(step4.title)}</span>
        </h2>
        <div class="step-body">
          <p class="lead">${esc(step4.lead)}</p>
          <div class="tbl">
            <div class="tbl-head">
              <span>${esc(step4.colLeft)}</span>
              <span>${esc(step4.colRight)}</span>
            </div>
            ${step4.rows
              .map(
                (r) => `<div class="tbl-row">
              <div class="tbl-cue">${esc(r.cue)}${r.note ? `<span class="tbl-note">${esc(r.note)}</span>` : ''}</div>
              <div>${esc(r.action)}</div>
            </div>`,
              )
              .join('')}
          </div>
          <div class="reset">
            <p><strong>${esc(step4.resetLead)}</strong> ${esc(step4.resetBody)}</p>
            <p><strong>${esc(step4.resetWarnLead)}</strong> ${esc(step4.resetWarnBody)}</p>
          </div>
        </div>
      </section>

      <section class="step">
        <h2 class="step-title limit-title">${esc(METHOD_CONTENT.limitTitle.replace(/\.$/, ''))}</h2>
        <div class="step-body">
          <p class="limit-body">${esc(METHOD_CONTENT.limitBody)}</p>
        </div>
      </section>
    </main>

    <footer class="page-foot">
      <span>2 / 2</span>
    </footer>
  </section>
</body>
</html>`;

function resolveChrome() {
  const pw = headlessShellPath();
  if (pw && existsSync(pw)) return pw;
  const candidates = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
  ];
  for (const c of candidates) {
    if (existsSync(c)) return c;
  }
  return undefined;
}

const browser = await chromium.launch({ executablePath: resolveChrome() });
try {
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);

  const metrics = await page.evaluate(() =>
    [...document.querySelectorAll('.page')].map((el, i) => ({
      page: i + 1,
      clientHeight: el.clientHeight,
      scrollHeight: el.scrollHeight,
      overflowPx: el.scrollHeight - el.clientHeight,
    })),
  );

  if (previewDir) {
    mkdirSync(previewDir, { recursive: true });
    const pages = await page.locator('.page').all();
    for (let i = 0; i < pages.length; i++) {
      await pages[i].screenshot({ path: join(previewDir, `methode_p${i + 1}.png`) });
    }
  }

  mkdirSync(dirname(OUT_PDF), { recursive: true });
  const pdfBuf = await page.pdf({
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
    margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' },
  });
  writeFileSync(OUT_PDF, pdfBuf);

  const pdfText = readFileSync(OUT_PDF, 'latin1');
  const pageCount = (pdfText.match(/\/Type\s*\/Page\b/g) || []).length;
  console.log(
    `PDF écrit : ${OUT_PDF} (${(pdfBuf.length / 1024).toFixed(1)} kB, ${pageCount} pages) — ${metrics
      .map((m) => `p${m.page}: ${m.scrollHeight}/${m.clientHeight}px (débord=${m.overflowPx}px)`)
      .join(' · ')}`,
  );
  if (pageCount !== 2 || metrics.some((m) => m.overflowPx > 1)) {
    console.error('ATTENTION : débordement ou nombre de pages inattendu !');
    process.exitCode = 1;
  }
} finally {
  await browser.close();
}
