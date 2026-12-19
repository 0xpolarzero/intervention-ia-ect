// V11 · 2·0 — chapter divider for Part 2, unified geometry with V03 and V26.
import { Circle, Dot, Ink, Line, Txt } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';

const TRACK_Y = 816;
const DOTS = [
  { x: 800, n: '1', dotColor: 'ink', textColor: 'ink', active: false },
  { x: 960, n: '2', dotColor: 'accent', textColor: 'accent', active: true },
  { x: 1120, n: '3', dotColor: 'rule', textColor: 'mute', active: false },
] as const;

export function V11(_: SlideProps) {
  return (
    <>
      <Ink>
        <Line x1={760} y1={420} x2={1160} y2={420} color="ink" w={3} delay={0.12} dur={0.42} />
        <Line x1={DOTS[0].x + 14} y1={TRACK_Y} x2={DOTS[1].x - 24} y2={TRACK_Y} color="accent" w={3} delay={0.36} dur={0.3} />
        <Line x1={DOTS[1].x + 24} y1={TRACK_Y} x2={DOTS[2].x - 14} y2={TRACK_Y} color="rule" w={3} delay={0.46} dur={0.3} />
        {DOTS.map((d, i) => (
          <Dot key={d.n} cx={d.x} cy={TRACK_Y} r={d.active ? 12 : 8} color={d.dotColor} delay={0.34 + i * 0.1} />
        ))}
        <Circle cx={DOTS[1].x} cy={TRACK_Y} r={22} color="accent" w={2} delay={0.52} dur={0.38} />
      </Ink>

      <Txt x={960} y={240} align="center" size={140} className="num" color="accent" delay={0.04}>
        02
      </Txt>
      <Txt x={960} y={472} align="center" size={72} style={{ letterSpacing: '-0.028em', lineHeight: 1.12 }} delay={0.2}>
        Utiliser l’IA au quotidien
      </Txt>
      <Txt x={960} y={592} align="center" size={36} color="mute" delay={0.32}>
        Sans saboter ce que vous apprenez en prépa
      </Txt>
      {DOTS.map((d, i) => (
        <Txt key={d.n} x={d.x} y={TRACK_Y + 38} align="center" size={32} color={d.textColor} delay={0.42 + i * 0.08}>
          {d.n}
        </Txt>
      ))}
    </>
  );
}
