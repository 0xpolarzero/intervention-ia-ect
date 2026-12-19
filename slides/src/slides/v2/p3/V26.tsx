// V26 · 3·0 — chapter divider for Part 3 ("Le monde du travail & passer à
// l’action"): oversized copper 03, crisp horizontal hairline, bold title,
// quiet roadmap subtitle, and a 3-dot progress track (1 & 2 done, 3 active).
import { Circle, Dot, Ink, Line, Txt } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';

const TRACK_Y = 816;
const DOTS = [
  { x: 800, n: '1', active: false },
  { x: 960, n: '2', active: false },
  { x: 1120, n: '3', active: true },
] as const;

export function V26(_: SlideProps) {
  return (
    <>
      <Ink>
        <Line x1={760} y1={420} x2={1160} y2={420} color="ink" w={3} delay={0.12} dur={0.42} />

        <Line x1={DOTS[0].x + 14} y1={TRACK_Y} x2={DOTS[1].x - 14} y2={TRACK_Y} color="ink" w={3} delay={0.36} dur={0.3} />
        <Line x1={DOTS[1].x + 14} y1={TRACK_Y} x2={DOTS[2].x - 24} y2={TRACK_Y} color="accent" w={3} delay={0.46} dur={0.3} />
        {DOTS.map((d, i) => (
          <Dot key={d.n} cx={d.x} cy={TRACK_Y} r={d.active ? 12 : 8} color={d.active ? 'accent' : 'ink'} delay={0.34 + i * 0.1} />
        ))}
        <Circle cx={DOTS[2].x} cy={TRACK_Y} r={22} color="accent" w={2} delay={0.58} dur={0.38} />
      </Ink>

      <Txt x={960} y={240} align="center" size={140} className="num" color="accent" delay={0.04}>
        03
      </Txt>

      <Txt x={960} y={472} align="center" size={72} style={{ letterSpacing: '-0.028em', lineHeight: 1.12 }} delay={0.2}>
        Le monde du travail et la suite
      </Txt>

      <Txt x={960} y={592} align="center" size={36} color="mute" delay={0.32}>
        Ce qui change vraiment, et comment vous y préparer
      </Txt>

      {DOTS.map((d, i) => (
        <Txt key={d.n} x={d.x} y={TRACK_Y + 38} align="center" size={32} color={d.active ? 'accent' : 'ink'} delay={0.42 + i * 0.08}>
          {d.n}
        </Txt>
      ))}
    </>
  );
}
