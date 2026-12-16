# intervention-ia-ect

Site d'accompagnement de l'intervention « Travailler avec l'IA » (CPGE ECT, 17 décembre 2026).

- `content/` : textes du site en Markdown (`reperes.md`, `texte.md`, `selection.md`).
- `slides/` : sources de la présentation (React, Vite, Remotion).
- `docs/` : site statique généré, publiable tel quel (GitHub Pages, dossier `/docs`).

Site : `node build.mjs` (Node 18+, sans dépendance ; `docs/style.css` s'édite à la main).
Slides : `cd slides && npm install && npm run build` (met à jour `docs/slides/` automatiquement).
