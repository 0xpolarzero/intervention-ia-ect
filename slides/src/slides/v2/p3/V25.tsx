// V25 · 2·q — calm Q&R pause at the end of Part 2: subtle 3-part progress
// indicator on top (01 ✓ ink · 02 ✓ copper · 03 muted), big centered question
// prompt, short copper rule, and a quiet 1-line summary of Part 2.
import { Dot, Ink, Line, Txt } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';

const TRACK_Y = 200;
const STEPS = [
  { x: 740, label: '01\u202f✓', dotColor: 'ink', textColor: 'ink', r: 6 },
  { x: 960, label: '02\u202f✓', dotColor: 'accent', textColor: 'accent', r: 8 },
  { x: 1180, label: '03', dotColor: 'rule', textColor: 'mute', r: 6 },
] as const;

export function V25(_: SlideProps) {
  return (
    <>
      <Ink>
        <Line x1={STEPS[0].x + 14} y1={TRACK_Y} x2={STEPS[1].x - 16} y2={TRACK_Y} color="ink" w={2} delay={0.04} dur={0.35} />
        <Line x1={STEPS[1].x + 16} y1={TRACK_Y} x2={STEPS[2].x - 14} y2={TRACK_Y} color="rule" w={2} delay={0.14} dur={0.35} />
        {STEPS.map((s, i) => (
          <Dot key={s.label} cx={s.x} cy={TRACK_Y} r={s.r} color={s.dotColor} delay={0.06 + i * 0.08} />
        ))}

        <Line x1={880} y1={606} x2={1040} y2={606} color="accent" w={5} delay={0.22} dur={0.42} />
      </Ink>

      {STEPS.map((s, i) => (
        <Txt key={s.label} x={s.x} y={TRACK_Y + 26} align="center" size={34} color={s.textColor} delay={0.08 + i * 0.08}>
          {s.label}
        </Txt>
      ))}

      <Txt x={960} y={458} align="center" size={84} style={{ letterSpacing: '-0.025em' }} delay={0.12}>
        Des questions&#8239;?
      </Txt>
    </>
  );
}
