// Layout shared by the H1 clip (Remotion) and the deck state that annotates its
// final image (1.1·c). Both lay the input sentence out with the same flex row,
// so an overlay drawn in the deck lands on the pixels of the clip's last frame.
import type { CSSProperties, Ref } from 'react';
import { C, FONT, WEIGHT } from '../theme/tokens';

export const H1L = {
  /** Left edge and top of the sentence row. */
  x: 250,
  top: 440,
  size: 48,
  lineH: 58,
  /** Gap between tokens once the sentence is split. */
  gap: 18,
  /** Width of a word space at this size, the gap before the split. */
  space: 11,
  /** Offset of each of the two final continuations from the sentence line. */
  dx: 70,
  dy: 64,
  /** Distance of the upper and lower candidates from the line. */
  cand: 66,
  /** [token, starts a word]. "télé|travail" shows a token is not always a word. */
  input: [
    ['Selon', false],
    ['une', true],
    ['étude', true],
    [',', false],
    ['le', true],
    ['télé', true],
    ['travail', false],
  ] as const,
  /** The three generation cycles: candidates top to bottom, and which one is drawn. */
  cycles: [
    { words: ['augmente', 'améliore', 'réduit'], pick: 0 },
    { words: ['sa', 'la', 'leur'], pick: 1 },
    { words: ['motivation', 'fatigue', 'productivité'], pick: 2 },
  ],
  /** The other continuation of the same input, shown at the end. */
  alt: ['réduit', 'la', 'productivité'],
  /** Token the deck later marks as an invented reference ("étude"). */
  hallucinated: 2,
} as const;

/** Bracket under a token: the visible cut of the sentence into tokens. */
export const BRACKET = { inset: 2, top: H1L.lineH + 6, h: 10, w: 3 } as const;

export const rowStyle: CSSProperties = {
  position: 'absolute',
  left: H1L.x,
  top: H1L.top,
  display: 'flex',
  alignItems: 'flex-start',
  fontFamily: FONT,
  fontWeight: WEIGHT,
  fontSize: H1L.size,
  lineHeight: `${H1L.lineH}px`,
  letterSpacing: '-0.012em',
  whiteSpace: 'nowrap',
  fontVariantNumeric: 'lining-nums tabular-nums',
  color: C.ink,
};

/** Left margin of input token i: a word space (or nothing) before the split, `gap` after. */
export function inputMargin(i: number, split: number) {
  if (i === 0) return 0;
  const natural = H1L.input[i][1] ? H1L.space : 0;
  return natural + (H1L.gap - natural) * split;
}

interface TokenProps {
  text: string;
  margin: number;
  /** Bracket opacity, 0–1. */
  bracket?: number;
  color?: string;
  style?: CSSProperties;
  innerRef?: Ref<HTMLSpanElement>;
}

export function Token({ text, margin, bracket = 0, color, style, innerRef }: TokenProps) {
  return (
    <span ref={innerRef} style={{ position: 'relative', marginLeft: margin, color, ...style }}>
      {text}
      <span
        style={{
          position: 'absolute',
          boxSizing: 'border-box',
          left: BRACKET.inset,
          right: BRACKET.inset,
          top: BRACKET.top,
          height: BRACKET.h,
          border: `${BRACKET.w}px solid ${C.rule}`,
          borderTop: 'none',
          opacity: bracket,
        }}
      />
    </span>
  );
}
