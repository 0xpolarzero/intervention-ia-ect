# intervention-ia-ect

Site d’accompagnement de l’intervention « Travailler avec l’IA » (CPGE ECT, 17 décembre 2026) : présentation synchronisée avec le texte et la bibliographie, méthode de travail (avec version PDF) et sélection de ressources.

- `slides/` : sources de l’application (React, Vite, Remotion) et contenus (`src/data/`).
- `docs/` : site statique généré, publié directement sur GitHub Pages (dossier `/docs`).

## Build

```sh
cd slides && npm install && npm run build
```

Pour regénérer `public/methode.pdf` après une modification de `slides/src/data/method.ts` :

```sh
cd slides && npm run render:pdf && npm run build
```
