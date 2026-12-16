# Deck architecture (React + Vite + Motion + Remotion)

Art direction: « Encre & Cuivre sur blanc pur » — white `#FFFFFF`, ink `#111111`, mute `#6B6B6B`,
rules `#C2C2C2`, one accent `#B4470F`, tint `#F3DCCD` (see `src/theme/tokens.ts`). The spoken text
behind each slide is `../content/texte.md`.

## Where things go

| Path | Role |
|---|---|
| `src/theme/tokens.ts` | The only colours (`C.paper/ink/mute/rule/accent/tint`), font, canvas size, type scale. |
| `src/theme/global.css` | Page shell, white letterbox, hidden cursor (fullscreen or idle), blackout. |
| `src/engine/useDeck.ts` | Navigation: left click / → / Space / PageDown next; right click / ← / PageUp back; 280 ms mouse debounce; `F` fullscreen; `B` black screen; URL hash `#1.1-b`. |
| `src/engine/SlideFrame.tsx` | One slide = figure + title. No chrome. Title fits 84→76 px on one line, else wraps on two lines set higher (figure then starts at y ≥ 300). |
| `src/engine/motion.ts` | Direction context and presets (`REVEAL`, `DRAW`, `GLIDE`, `HIDE`…). `useMo()` animates only after a forward click. |
| `src/engine/primitives.tsx` | Building blocks: `Txt`, `Reveal`, `Place`, `Ink`, `Path`, `Line`/`InkLine`, `Arrow`, `Dot`/`CopperDot`, `Circle`, `Arc`, `BandArc`, `Brace`, `Box`, `Dotted`. |
| `src/engine/geometry.ts` | Pure path helpers (`poly`, `arcD`, `braceD`, `frameD`, `onCircle`, `headD`), also used by Remotion. |
| `src/engine/HeroVideo.tsx` | Play-once clip: plays on a forward entry, otherwise shows `<slug>-end.png` at once. |
| `src/hero/heroes.json` | The H1–H5 table (slug, fps, frames, state, control frames), read by the deck, Remotion and the scripts. |
| `src/slides/p01/` | S01–S10 (done). `src/slides/p2/` S11–S19, `src/slides/p34/` S20–S33: export `P2_SLIDES`, `P34_SLIDES`. |
| `src/config.ts` | `RESOURCES_URL` for the S33 QR code. |
| `remotion/` | `theme.ts` (same tokens), `kit.tsx` (frame helpers), one file per clip, `Root.tsx` registers them. |

## Writing a slide

```tsx
export function S11({ step }: SlideProps) {
  return (
    <>
      <Ink>
        <Line x1={200} y1={540} x2={1700} y2={540} color="rule" w={3} />
        <Path d={poly([[200, 540], [900, 540]])} color="accent" w={12} show={step >= 1} delay={0.2} />
      </Ink>
      <Txt x={960} y={600} align="center" size={44} show={step >= 1} delay={0.4}>Libellé</Txt>
    </>
  );
}
// in p2/index.ts:
// { key: 'S11', title: '…', states: [{ id: '2.1·a' }, { id: '2.1·b' }], Figure: S11 }
```

- Coordinates are canvas pixels (1920 × 1080). `Txt` y is the top of the text box.
- Every element is a function of `step` only: `show={step >= k}` reveals, changing props glides.
  Forward clicks animate (with `delay`), any other arrival renders the final image at once.
- Groups that leave on a later step: wrap them in `<Reveal show={step === 0} style={{ position: 'absolute', inset: 0 }}>`.
- A hero clip: `<HeroVideo id="H3" play={useMo().fwd && step === k} show={step >= k} />`, and add `heroes: ['H3']` to the slide.
- Text sizes: essential labels 40–48 px, notes 34–36 px minimum, numbers 104–160 px (`className="num"`).
- `node scripts/measure.mjs 44 "Libellé"` prints a label's width in the deck font.

## Clips

1. Write `remotion/H3….tsx` with `kit.tsx` and `theme.ts` (white frame, the title band y < 230 stays empty).
2. Register it in `remotion/Root.tsx`, fill `controlFrames` in `src/hero/heroes.json`.
3. `node scripts/render-hero.mjs H3` writes `public/media/<slug>.mp4|.webm|-end.png` and
   `preview/heroes/h3-frame-NNN.png`, then checks the decoded last frame (`scripts/verify-hero.mjs`).

## Checks

```sh
npm run build && npm run check:offline
npx vite preview --port 4173 --strictPort &
node scripts/screenshots.mjs --slides S11-S19 --out preview/p2 --play
```

The capture script fails on page errors, any non-localhost request, text within 40 px of an
edge, or two visible text runs overlapping. `--play` also checks each clip plays forward and
settles on its still.
