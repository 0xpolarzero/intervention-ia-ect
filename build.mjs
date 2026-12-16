#!/usr/bin/env node
// Builds the static site in docs/ from the Markdown sources in content/.
// Pure Node (18+), no dependencies: `node build.mjs`.
//
//   content/reperes.md   → docs/reperes.html
//   content/texte.md     → docs/texte.html     (text + numbered notes)
//   content/selection.md → docs/ressources.html
//   (home page)          → docs/index.html
//   slides/dist/         → docs/slides/        (copied when a slides build exists,
//                                               otherwise docs/slides/ is left as is)
//
// docs/style.css is hand-written, not generated.
//
// The Markdown subset is deliberately small: headings (#–####), paragraphs,
// "-" and "1." lists, "> " callouts, **bold**, *italic*, `code`, [text](url),
// <https://autolink>, and HTML comments (dropped). In content/texte.md, [n] and
// [n, m] in the body are note calls, and the paragraphs under "## Bibliographie"
// that start with [n] are the notes. In content/selection.md, "##" headings are
// themes and each "###" block is one entry: linked title, a "source · format ·
// date" line, then the description.
//
// The build fails, and leaves docs/ untouched, when a note call has no note, a
// note is never called, an in-page link has no target, a link is empty, or a
// private stage marker is left in the content.

import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const CONTENT = join(ROOT, 'content');
const DOCS = join(ROOT, 'docs');
const SLIDES_BUILD = join(ROOT, 'slides', 'dist');
const SLIDES_OUT = join(DOCS, 'slides');

const SITE = {
  title: 'Travailler avec l’IA',
  date: '17 décembre 2026',
  email: 'polarzero@amontlabs.com',
};
SITE.line = `Intervention CPGE ECT · ${SITE.date}`;
SITE.description = `${SITE.title} — intervention CPGE ECT du ${SITE.date}. Repères pratiques, texte et bibliographie, ressources et présentation.`;

const NOTES_HEADING = 'Bibliographie';
const PRIVATE_MARKERS = ['[Visuel', '[Fiche', '[OPT', '[Annexe', '⚠', 'TODO', 'Tableau de bord', 'Relance de secours'];

const errors = [];
const warnings = [];

// ---------- Markdown: blocks ----------

const LIST_ITEM = /^(-|\d+\.)\s+(.*)$/;

function parseBlocks(md) {
  const lines = md.replace(/<!--[\s\S]*?-->/g, '').split('\n');
  const out = [];
  let para = [];
  const flush = () => {
    if (para.length) out.push({ type: 'p', text: para.join(' ') });
    para = [];
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    let m;
    if (!line.trim()) {
      flush();
    } else if ((m = line.match(/^(#{1,4})\s+(.*)$/))) {
      flush();
      out.push({ type: 'h', level: m[1].length, text: m[2].trim() });
    } else if (line.startsWith('>')) {
      flush();
      const inner = [];
      while (i < lines.length && lines[i].startsWith('>')) inner.push(lines[i++].replace(/^>\s?/, ''));
      i--;
      out.push({ type: 'quote', children: parseBlocks(inner.join('\n')) });
    } else if ((m = line.match(LIST_ITEM))) {
      flush();
      const ordered = m[1] !== '-';
      const items = [];
      while (i < lines.length && (m = lines[i].match(LIST_ITEM)) && (m[1] !== '-') === ordered) {
        items.push(m[2]);
        i++;
        // Indented lines continue the current item.
        while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !LIST_ITEM.test(lines[i].trim())) {
          items[items.length - 1] += ' ' + lines[i].trim();
          i++;
        }
      }
      i--;
      out.push({ type: ordered ? 'ol' : 'ul', items });
    } else if (/^-{3,}\s*$/.test(line)) {
      flush();
    } else {
      para.push(line.trim());
    }
  }
  flush();
  return out;
}

// ---------- Markdown: inline ----------

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// French typography: curly apostrophe, non-breaking spaces before high
// punctuation and inside guillemets, and digit groups kept on one line.
function typo(s) {
  return s
    .replace(/'/g, '’')
    .replace(/« /g, '«\u00a0')
    .replace(/ »/g, '\u00a0»')
    .replace(/ :/g, '\u00a0:')
    .replace(/ ([;?!])/g, '\u202f$1')
    .replace(/(\d) (?=\d{3}\b)/g, '$1\u202f')
    .replace(/(\d) (%|€)/g, '$1\u202f$2')
    .replace(/(\d) (?=[a-zà-ÿ])/g, '$1\u00a0')
    .replace(/(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre) (?=\d{4}\b)/g, '$1\u00a0')
    .replace(/n° /g, 'n°\u00a0');
}

// Readable form of an address: no scheme, no trailing slash, percent-escapes decoded.
function prettyUrl(u) {
  let s = u.replace(/^https?:\/\//, '').replace(/\/$/, '');
  try {
    s = decodeURI(s).replace(/%28/gi, '(').replace(/%29/gi, ')').replace(/%3C/gi, '<').replace(/%3E/gi, '>').replace(/%27/g, '’');
  } catch {
    // Keep the encoded form when it does not decode.
  }
  return s;
}

// External links open in a new tab. Links whose text is their address get
// class="url", so print does not repeat the address after them.
function anchor(href, html, isUrl = false) {
  const external = /^https?:/.test(href);
  return `<a href="${esc(href)}"${isUrl ? ' class="url"' : ''}${external ? ' target="_blank" rel="noopener"' : ''}>${html}</a>`;
}

function inline(src, ctx = {}) {
  const slots = [];
  const hold = (html) => `\u0000${slots.push(html) - 1}\u0000`;
  let s = src;
  s = s.replace(/`([^`]+)`/g, (_, c) => hold(`<code>${esc(c)}</code>`));
  s = s.replace(/<(https?:\/\/[^>\s]+)>/g, (_, u) => hold(anchor(u, esc(prettyUrl(u)), true)));
  s = s.replace(
    /\[([^\]]+)\]\(((?:https?:\/\/|#)[^)\s]+|(?:[a-z]+\.html|slides\/index\.html)(?:#[^)\s]+)?)\)/g,
    (_, t, u) => hold(anchor(u, inline(t, { ...ctx, cite: null }), t === prettyUrl(u))),
  );
  s = esc(s);
  if (ctx.cite) s = s.replace(/\s*\[(\d+(?:\s*,\s*\d+)*)\]/g, (_, g) => hold(noteCall(g, ctx.cite)));
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*\w])\*(?!\s)(.+?)\*(?!\w)/g, '$1<em>$2</em>');
  s = typo(s);
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => slots[Number(i)]);
}

// ---------- Notes (texte.md) ----------

function noteCall(group, notes) {
  const links = group.split(',').map((x) => {
    const n = Number(x.trim());
    const k = (notes.calls.get(n) || 0) + 1;
    notes.calls.set(n, k);
    if (k === 1) {
      if (n !== notes.highest + 1) {
        warnings.push(`texte.md : l’appel [${n}] apparaît en premier après [${notes.highest}] (numérotation non continue).`);
      }
      notes.highest = Math.max(notes.highest, n);
    }
    return `<a href="#note-${n}" id="ref-${n}-${k}" aria-label="Note ${n}">${n}</a>`;
  });
  return `<sup class="cite">${links.join('<span class="sep">,</span>')}</sup>`;
}

function renderNotes(paragraphs, notes) {
  const items = [];
  const seen = new Set();
  for (const p of paragraphs) {
    const m = p.text.match(/^\[(\d+)\]\s+([\s\S]+)$/);
    if (!m) {
      errors.push(`texte.md : paragraphe sous « ${NOTES_HEADING} » sans numéro de note : « ${p.text.slice(0, 50)}… »`);
      continue;
    }
    const n = Number(m[1]);
    if (seen.has(n)) errors.push(`texte.md : la note [${n}] est définie deux fois.`);
    seen.add(n);
    const calls = notes.calls.get(n) || 0;
    if (!calls) errors.push(`texte.md : la note [${n}] n’est appelée nulle part dans le texte.`);
    const backs = Array.from({ length: calls }, (_, i) => {
      const label = calls > 1 ? `↩\u202f${String.fromCharCode(97 + i)}` : '↩';
      const aria = calls > 1 ? `Retour au texte, appel ${i + 1}` : 'Retour au texte';
      return `<a href="#ref-${n}-${i + 1}" aria-label="${aria}">${label}</a>`;
    }).join(' ');
    items.push(
      `<li id="note-${n}"><span class="n">${n}</span><p>${inline(m[2])}${backs ? `\u00a0<span class="back">${backs}</span>` : ''}</p></li>`,
    );
  }
  for (const n of notes.calls.keys()) {
    if (!seen.has(n)) errors.push(`texte.md : l’appel [${n}] n’a pas de note dans « ${NOTES_HEADING} ».`);
  }
  notes.count = seen.size;
  return `<ol class="notes">\n${items.join('\n')}\n</ol>`;
}

// ---------- Documents ----------

function slugger() {
  const used = new Set(['top', 'main']);
  return (text) => {
    const base =
      text
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'section';
    let id = base;
    for (let i = 2; used.has(id); i++) id = `${base}-${i}`;
    used.add(id);
    return id;
  };
}

function headingHtml(text, ctx = {}) {
  let m;
  if ((m = text.match(/^(Partie \d+) — (.+)$/))) {
    return `<span class="num">${m[1]}</span> <span class="dash">—</span> ${inline(m[2], ctx)}`;
  }
  if ((m = text.match(/^(\d+(?:\.\d+)?)\.?\s+(.+)$/))) {
    return `<span class="num">${m[1]}</span> ${inline(m[2], ctx)}`;
  }
  return inline(text, ctx);
}

function renderBlock(b, ctx) {
  switch (b.type) {
    case 'p':
      return `<p>${inline(b.text, ctx)}</p>`;
    case 'ul':
    case 'ol':
      return `<${b.type}>${b.items.map((it) => `<li>${inline(it, ctx)}</li>`).join('')}</${b.type}>`;
    case 'quote':
      return `<div class="callout">${b.children.map((c) => renderBlock(c, ctx)).join('\n')}</div>`;
    case 'h': {
      const id = ctx.slug(b.text);
      if (b.level === 2) ctx.toc.push({ id, text: b.text });
      return `<h${b.level} id="${id}">${headingHtml(b.text, ctx)}</h${b.level}>`;
    }
    default:
      throw new Error(`bloc inconnu : ${b.type}`);
  }
}

// Splits a document into its "# title", the paragraphs before the first
// heading, and the remaining blocks.
function split(key, md) {
  const blocks = parseBlocks(md);
  const first = blocks.shift();
  if (!first || first.type !== 'h' || first.level !== 1) {
    errors.push(`${key}.md : la première ligne doit être un titre « # … ».`);
    return { title: key, intro: [], blocks: [] };
  }
  const intro = [];
  while (blocks.length && blocks[0].type !== 'h') intro.push(blocks.shift());
  return { title: first.text, intro, blocks };
}

const tocHtml = (toc) =>
  toc.length
    ? `<nav class="toc" aria-label="Sommaire"><ol>${toc
        .map((t) => `<li><a href="#${t.id}">${headingHtml(t.text)}</a></li>`)
        .join('')}</ol></nav>`
    : '';

// Each "##" heading opens a <section> that runs to the next one.
function sectioned(htmlBlocks) {
  const out = [];
  let open = false;
  for (const { level, html } of htmlBlocks) {
    if (level === 2) {
      if (open) out.push('</section>');
      out.push('<section class="part">');
      open = true;
    }
    out.push(html);
  }
  if (open) out.push('</section>');
  return out.join('\n');
}

function renderIntro(blocks, slug) {
  const ctx = { toc: [], cite: null, slug };
  return blocks
    .map((b) => (b.type === 'p' ? `<p class="intro">${inline(b.text)}</p>` : renderBlock(b, ctx)))
    .join('\n');
}

// Prose documents: reperes.md and texte.md.
function renderProse(key, md) {
  const { title, intro, blocks } = split(key, md);
  const notes = key === 'texte' ? { calls: new Map(), highest: 0, count: 0 } : null;
  const ctx = { toc: [], cite: notes, slug: slugger() };
  const out = [];
  let inNotes = false;
  const noteParas = [];
  for (const b of blocks) {
    if (notes && b.type === 'h' && b.level === 2 && b.text === NOTES_HEADING) {
      inNotes = true;
      ctx.cite = null;
      out.push({ level: 2, html: renderBlock(b, ctx) });
      continue;
    }
    if (inNotes) {
      if (b.type === 'p') noteParas.push(b);
      else errors.push(`texte.md : seul du texte est attendu sous « ${NOTES_HEADING} ».`);
      continue;
    }
    out.push({ level: b.type === 'h' ? b.level : 0, html: renderBlock(b, ctx) });
  }
  if (notes) {
    if (!inNotes) errors.push(`texte.md : section « ## ${NOTES_HEADING} » introuvable.`);
    out.push({ level: 0, html: renderNotes(noteParas, notes) });
  }
  return {
    title,
    intro: renderIntro(intro, ctx.slug),
    toc: tocHtml(ctx.toc),
    body: sectioned(out),
    blocks,
    notes,
    sections: ctx.toc.length,
  };
}

// selection.md: "##" themes holding "###" entries.
function renderSelection(md) {
  const { title, intro, blocks } = split('selection', md);
  const slug = slugger();
  const themes = [];
  let theme = null;
  let entry = null;
  for (const b of blocks) {
    if (b.type === 'h' && b.level === 2) {
      theme = { title: b.text, entries: [] };
      themes.push(theme);
      entry = null;
    } else if (b.type === 'h' && b.level === 3) {
      if (!theme) {
        errors.push(`selection.md : l’entrée « ${b.text} » doit être placée sous un thème « ## ».`);
        continue;
      }
      entry = { title: b.text, blocks: [] };
      theme.entries.push(entry);
    } else if (entry) {
      entry.blocks.push(b);
    } else {
      errors.push(`selection.md : texte hors entrée sous « ${theme ? theme.title : title} ».`);
    }
  }
  let n = 0;
  const body = themes
    .map((t) => {
      const id = slug(t.title);
      const items = t.entries
        .map((e) => {
          n++;
          const m = e.title.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
          if (!m) errors.push(`selection.md : le titre « ${e.title} » doit être un lien [titre](https://…).`);
          const head = m
            ? `<a href="${esc(m[2])}" target="_blank" rel="noopener">${inline(m[1])}<span class="ext" aria-hidden="true">\u00a0↗</span></a>`
            : inline(e.title);
          const [byline, ...rest] = e.blocks;
          if (!byline || byline.type !== 'p' || !rest.length) {
            errors.push(`selection.md : l’entrée « ${e.title} » demande une ligne « source · format · date » puis une notice.`);
          }
          const by = byline && byline.type === 'p' ? `<p class="byline">${inline(byline.text)}</p>` : '';
          const desc = rest.map((b) => renderBlock(b, { toc: [], slug })).join('');
          return `<li><span class="n">${String(n).padStart(2, '0')}</span><div class="pick"><h3>${head}</h3>${by}${desc}</div></li>`;
        })
        .join('\n');
      return `<section class="theme" id="${id}">\n<h2>${inline(t.title)}</h2>\n<ol class="picks">\n${items}\n</ol>\n</section>`;
    })
    .join('\n');
  return { title, intro: renderIntro(intro, slug), body, count: n, themes: themes.length };
}

// ---------- Content ----------

function read(name) {
  const text = readFileSync(join(CONTENT, `${name}.md`), 'utf8');
  for (const marker of PRIVATE_MARKERS) {
    if (text.includes(marker)) errors.push(`${name}.md : marqueur interne « ${marker} » à retirer.`);
  }
  if (/\[[^\]]+\]\(\s*\)/.test(text.replace(/<!--[\s\S]*?-->/g, ''))) {
    errors.push(`${name}.md : lien Markdown vide.`);
  }
  return text;
}

const reperes = renderProse('reperes', read('reperes'));
const texte = renderProse('texte', read('texte'));
const selection = renderSelection(read('selection'));

// ---------- Pages ----------

const NAV = [
  { key: 'reperes', href: 'reperes.html', label: 'Repères', short: 'Repères' },
  { key: 'texte', href: 'texte.html', label: 'Texte et bibliographie', short: 'Texte' },
  { key: 'ressources', href: 'ressources.html', label: 'Pour aller plus loin', short: 'Ressources' },
];

function nav(active) {
  const items = NAV.map(
    (n) =>
      `<a href="${n.href}"${n.key === active ? ' aria-current="page"' : ''}><span class="long">${n.label}</span><span class="short">${n.short}</span></a>`,
  );
  items.push(
    `<a href="slides/index.html" target="_blank" rel="noopener"><span class="long">Présentation</span><span class="short">Slides</span><span class="ext" aria-hidden="true">\u00a0↗</span></a>`,
  );
  return `<header class="sitenav" id="top">
<div class="wrap">
<a class="home-link" href="index.html"${active === 'index' ? ' aria-current="page"' : ''}>Accueil</a>
<nav aria-label="Navigation principale">
${items.join('\n')}
</nav>
</div>
</header>`;
}

function shell({ key, title, description, main }) {
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${esc(typo(title))}</title>
<meta name="description" content="${esc(typo(description))}">
<link rel="icon" href="data:,">
<link rel="stylesheet" href="style.css">
</head>
<body class="page-${key}">
<a class="skip" href="#main">Aller au contenu</a>
${nav(key)}
${main}
</body>
</html>
`;
}

const printButton = `<button type="button" class="print" onclick="window.print()">Imprimer</button>`;

function docPage({ key, doc, description, toc = true, print = true }) {
  return shell({
    key,
    title: `${doc.title} · ${SITE.title}`,
    description,
    main: `<main id="main" class="page">
<div class="wrap">
<header class="page-head">
<div class="head-row">
<h1>${inline(doc.title)}</h1>
${print ? printButton : ''}
</div>
${doc.intro}
${toc ? doc.toc : ''}
</header>
<article class="doc doc-${key}">
${doc.body}
</article>
</div>
</main>
<footer class="foot">
<div class="wrap">
<p>${esc(typo(SITE.title))} · ${esc(typo(SITE.date))} · <a class="mail" href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></p>
<p><a href="#top">Haut de page<span aria-hidden="true">\u00a0↑</span></a></p>
</div>
</footer>`,
  });
}

const ENTRIES = [
  {
    href: 'reperes.html',
    title: 'Repères pratiques',
    text: 'Réglages, méthode de vérification, travail en prépa et candidatures.',
  },
  {
    href: 'texte.html',
    title: 'Texte de l’intervention',
    text: 'Texte préparé pour l’oral et bibliographie.',
  },
  {
    href: 'ressources.html',
    title: 'Pour aller plus loin',
    text: 'Articles, vidéos et posts commentés.',
  },
  {
    href: 'slides/index.html',
    title: 'Présentation',
    text: 'Diapositives projetées en salle.',
    external: true,
  },
];

const home = shell({
  key: 'index',
  title: `${SITE.title} · Intervention CPGE ECT`,
  description: SITE.description,
  main: `<main id="main" class="home">
<div class="wrap">
<header class="home-head">
<h1>${esc(typo(SITE.title))}</h1>
<p>${esc(typo(SITE.line))}</p>
</header>
<ol class="entries">
${ENTRIES.map(
  (e, i) =>
    `<li><a href="${e.href}"${e.external ? ' target="_blank" rel="noopener"' : ''}><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="t">${e.title}${e.external ? '<span class="ext" aria-hidden="true">\u00a0↗</span>' : ''}</span><span class="d">${typo(e.text)}</span></a></li>`,
).join('\n')}
</ol>
<p class="home-contact">Une question après la séance\u202f? <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></p>
</div>
</main>`,
});

const pages = {
  'index.html': home,
  'reperes.html': docPage({
    key: 'reperes',
    doc: reperes,
    description: `Repères pratiques — ${SITE.title} (CPGE ECT, ${SITE.date}) : réglages, vérification, travail en prépa et candidatures.`,
  }),
  'texte.html': docPage({
    key: 'texte',
    doc: texte,
    description: `Texte de l’intervention et bibliographie — ${SITE.title} (CPGE ECT, ${SITE.date}).`,
  }),
  'ressources.html': docPage({
    key: 'ressources',
    doc: selection,
    description: `Articles, vidéos et posts commentés — ${SITE.title} (CPGE ECT, ${SITE.date}).`,
    toc: false,
    print: false,
  }),
};

// ---------- Checks ----------

const pageIds = new Map();
for (const [name, html] of Object.entries(pages)) {
  const idList = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const ids = new Set(idList);
  if (idList.length !== ids.size) errors.push(`${name} : identifiants en double.`);
  pageIds.set(name, ids);
}
for (const [name, html] of Object.entries(pages)) {
  const ids = pageIds.get(name);
  for (const [, href] of html.matchAll(/href="([^"]*)"/g)) {
    if (!href.trim()) errors.push(`${name} : lien vide.`);
    else if (href.startsWith('#') && !ids.has(href.slice(1))) errors.push(`${name} : lien interne mort ${href}.`);
    else if (/^[a-z]+\.html(?:#.+)?$/.test(href)) {
      const [target, hash] = href.split('#');
      if (!pages[target]) errors.push(`${name} : page inconnue ${href}.`);
      else if (hash && !pageIds.get(target).has(hash)) errors.push(`${name} : ancre interne morte ${href}.`);
    }
  }
  for (const marker of PRIVATE_MARKERS) {
    if (html.includes(marker)) errors.push(`${name} : marqueur interne « ${marker} » dans la page.`);
  }
  if (html.includes('<!--')) errors.push(`${name} : commentaire HTML dans la page.`);
}

for (const w of warnings) console.warn(`attention : ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`erreur : ${e}`);
  console.error(`${errors.length} erreur(s) : docs/ n’a pas été modifié.`);
  process.exit(1);
}

// ---------- Write ----------

mkdirSync(DOCS, { recursive: true });
for (const [name, html] of Object.entries(pages)) writeFileSync(join(DOCS, name), html);
writeFileSync(join(DOCS, '.nojekyll'), '');

let slides;
if (existsSync(join(SLIDES_BUILD, 'index.html'))) {
  rmSync(SLIDES_OUT, { recursive: true, force: true });
  cpSync(SLIDES_BUILD, SLIDES_OUT, { recursive: true, filter: (src) => !src.endsWith('.DS_Store') });
  slides = 'copiée depuis slides/dist/';
} else if (existsSync(join(SLIDES_OUT, 'index.html'))) {
  slides = 'docs/slides/ conservé tel quel (pas de slides/dist/)';
} else {
  slides = 'absente : lancer `cd slides && npm install && npm run build`';
  console.warn('attention : docs/slides/index.html manque, le lien « Présentation » ne mène nulle part.');
}

const calls = [...texte.notes.calls.values()].reduce((a, b) => a + b, 0);
console.log(
  [
    'docs/ écrit : index.html, reperes.html, texte.html, ressources.html.',
    `  repères : ${reperes.sections} sections`,
    `  texte : ${texte.notes.count} notes, ${calls} appels`,
    `  ressources : ${selection.count} entrées en ${selection.themes} thèmes`,
    `  présentation : ${slides}`,
  ].join('\n'),
);
