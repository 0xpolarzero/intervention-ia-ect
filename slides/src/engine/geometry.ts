// Pure path geometry in canvas pixels, shared by the deck and the Remotion clips.

export type Pt = readonly [number, number];

/** SVG path data through a list of points (straight segments). */
export const poly = (pts: readonly Pt[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${r2(x)} ${r2(y)}`).join(' ');
const r2 = (v: number) => Math.round(v * 100) / 100;

/** Open chevron head at `tip`, pointing along `angle` (radians, canvas axes). */
export function headD(tip: Pt, angle: number, size = 18, spread = 0.52) {
  const [x, y] = tip;
  const a1 = angle + Math.PI - spread;
  const a2 = angle + Math.PI + spread;
  return poly([
    [x + Math.cos(a1) * size, y + Math.sin(a1) * size],
    [x, y],
    [x + Math.cos(a2) * size, y + Math.sin(a2) * size],
  ]);
}

/** Point at angle `t` (fraction of a turn, 0 = top, clockwise) on a circle. */
export const onCircle = (cx: number, cy: number, r: number, t: number): Pt => [
  cx + r * Math.sin(2 * Math.PI * t),
  cy - r * Math.cos(2 * Math.PI * t),
];

/** Arc path from fraction t0 to t1 of a turn, clockwise from the top. */
export function arcD(cx: number, cy: number, r: number, t0: number, t1: number) {
  if (t1 - t0 >= 0.9999) {
    const [x0, y0] = onCircle(cx, cy, r, t0);
    const [xm, ym] = onCircle(cx, cy, r, t0 + 0.5);
    return `M${r2(x0)} ${r2(y0)} A${r} ${r} 0 1 1 ${r2(xm)} ${r2(ym)} A${r} ${r} 0 1 1 ${r2(x0)} ${r2(y0)}`;
  }
  const [x0, y0] = onCircle(cx, cy, r, t0);
  const [x1, y1] = onCircle(cx, cy, r, t1);
  const large = t1 - t0 > 0.5 ? 1 : 0;
  return `M${r2(x0)} ${r2(y0)} A${r} ${r} 0 ${large} 1 ${r2(x1)} ${r2(y1)}`;
}

/**
 * Curly brace from (x1, y1) to (x2, y2). The tip points to the left of the
 * direction of travel: left→right bulges down, bottom→top bulges right.
 */
export function braceD(x1: number, y1: number, x2: number, y2: number, depth = 28) {
  const L = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / L;
  const uy = (y2 - y1) / L;
  const nx = -uy;
  const ny = ux;
  const map = (u: number, v: number) => `${r2(x1 + ux * u + nx * v)} ${r2(y1 + uy * u + ny * v)}`;
  const h = depth / 2;
  const k = 0.5523 * h;
  const m = L / 2;
  return [
    `M${map(0, 0)}`,
    `C${map(0, k)} ${map(h - k, h)} ${map(h, h)}`,
    `L${map(m - h, h)}`,
    `C${map(m - h + k, h)} ${map(m, h + h - k)} ${map(m, depth)}`,
    `C${map(m, h + h - k)} ${map(m + h - k, h)} ${map(m + h, h)}`,
    `L${map(L - h, h)}`,
    `C${map(L - h + k, h)} ${map(L, k)} ${map(L, 0)}`,
  ].join(' ');
}

/**
 * Rectangle outline drawn as one stroke. `gap` leaves an opening on the top
 * edge (for a label set into the frame) or on the right edge (for an exit).
 */
export function frameD(x: number, y: number, w: number, h: number, gap?: { side: 'top' | 'right'; from: number; to: number }) {
  if (!gap) return poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]) + ' Z';
  if (gap.side === 'top') {
    return poly([[gap.to, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y], [gap.from, y]]);
  }
  return poly([[x + w, gap.to], [x + w, y + h], [x, y + h], [x, y], [x + w, y], [x + w, gap.from]]);
}

