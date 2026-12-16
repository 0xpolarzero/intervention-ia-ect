// Small pieces shared by the slides of parts 3–4: the mentor's copper S (the
// gesture introduced on S01, brought back on S23 and S32) and a full-canvas layer.

/** A group that covers the whole canvas (for Reveal / Place wrappers). */
export const layer = { position: 'absolute', inset: 0 } as const;

/**
 * The mentor's line as drawn on S01: from its own origin it bends down in an S,
 * then runs straight. Same proportions as S01 (260 × 255 px), scaled to `drop`.
 * Stroke it in copper, 8 px, butt caps, with a 10 px copper dot at (x, y).
 */
export function mentorD(x: number, y: number, drop: number, endX: number) {
  return mentorS(x, y, drop) + ` L${endX} ${y + drop}`;
}

/** The S part only (without the straight run), e.g. for a knockout under it. */
export function mentorS(x: number, y: number, drop: number) {
  const s = drop / 255;
  const r = (v: number) => Math.round(v * 10) / 10;
  return `M${x} ${y} C${r(x + 130 * s)} ${r(y + 38 * s)} ${r(x + 100 * s)} ${y + drop} ${r(x + 260 * s)} ${y + drop}`;
}

/** Where the S part ends (start of the straight run). */
export const mentorEnd = (x: number, y: number, drop: number) => [x + (260 * drop) / 255, y + drop] as const;
