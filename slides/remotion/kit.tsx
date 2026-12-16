// Frame-driven helpers shared by the hero clips: eased progress and strokes
// that draw themselves, in the same curves as the deck's motion presets.
import type { CSSProperties } from 'react';
import { Easing, interpolate } from 'remotion';
import { C, text } from './theme';

/** Long soft landing (deck: EASE_OUT). */
export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
/** Symmetric pen stroke (deck: EASE_DRAW). */
export const DRAW = Easing.bezier(0.65, 0, 0.35, 1);
/** Travel with a calm start and a calm arrival. */
export const GLIDE = Easing.bezier(0.45, 0, 0.2, 1);

/** 0 → 1 between frames a and b, clamped. */
export const prog = (f: number, a: number, b: number, easing = OUT) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing });

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** A path revealed from its start: `t` is the drawn fraction. */
export function Stroke({ d, t, color = C.ink, w = 4, cap = 'butt' }: { d: string; t: number; color?: string; w?: number; cap?: 'butt' | 'round' }) {
  if (t <= 0) return null;
  return (
    <path
      d={d}
      pathLength={1}
      fill="none"
      stroke={color}
      strokeWidth={w}
      strokeLinecap={cap}
      strokeLinejoin="round"
      strokeDasharray={t >= 1 ? undefined : `${t} 2`}
    />
  );
}

/** Open chevron head at (x, y) pointing along `angle`, shown once `t` > 0. */
export function Head({ x, y, angle, t, color = C.ink, w = 4, size = 18 }: { x: number; y: number; angle: number; t: number; color?: string; w?: number; size?: number }) {
  if (t <= 0) return null;
  const a1 = angle + Math.PI - 0.52;
  const a2 = angle + Math.PI + 0.52;
  const d = `M${x + Math.cos(a1) * size} ${y + Math.sin(a1) * size} L${x} ${y} L${x + Math.cos(a2) * size} ${y + Math.sin(a2) * size}`;
  return <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="miter" opacity={t} />;
}

/** Absolute text at (x, y) = top-left of its box. */
export function Label({ x, y, size, color = C.ink, opacity = 1, style, children }: { x: number; y: number; size: number; color?: string; opacity?: number; style?: CSSProperties; children: React.ReactNode }) {
  return <div style={{ ...text, position: 'absolute', left: x, top: y, fontSize: size, color, opacity, ...style }}>{children}</div>;
}

/** Full-frame SVG layer. */
export function Svg({ children }: { children: React.ReactNode }) {
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
      {children}
    </svg>
  );
}
