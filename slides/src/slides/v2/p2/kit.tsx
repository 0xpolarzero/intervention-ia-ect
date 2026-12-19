// Shared pieces of Part 2 (v2): a quoted prompt on a copper rail, a short
// downward arrow between two stacked labels, and an italic span for asides.
import type { ReactNode } from 'react';
import { Arrow, Ink, Line, Txt } from '../../../engine/primitives';

export const it = { fontStyle: 'italic' } as const;

/**
 * A prompt to copy as is: italic text wrapping inside `w`, held by a copper
 * rail on its left. `lines` sets the rail's height to the expected line count.
 */
export function Quote({
  x,
  y,
  w,
  size = 42,
  lh = 1.3,
  lines = 2,
  show = true,
  delay = 0,
  children,
}: {
  x: number;
  y: number;
  w: number;
  size?: number;
  lh?: number;
  lines?: number;
  show?: boolean;
  delay?: number;
  children: ReactNode;
}) {
  const h = Math.round(size * lh * lines);
  return (
    <>
      <Ink>
        <Line x1={x} y1={y + 6} x2={x} y2={y + h - 6} color="accent" w={6} show={show} delay={delay} dur={0.35} />
      </Ink>
      <Txt x={x + 36} y={y} w={w} size={size} lh={lh} show={show} delay={delay + 0.15} style={it}>
        {children}
      </Txt>
    </>
  );
}

/** A short vertical arrow from y1 down to y2, read as "therefore". */
export function Down({ x, y1, y2, show = true, delay = 0, color = 'ink' }: { x: number; y1: number; y2: number; show?: boolean; delay?: number; color?: string }) {
  return (
    <Ink>
      <Arrow pts={[[x, y1], [x, y2]]} w={3} head={13} color={color} show={show} delay={delay} dur={0.26} />
    </Ink>
  );
}
