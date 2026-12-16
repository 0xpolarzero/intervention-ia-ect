// S23 · 3.3·c–d — kept very quiet. A tall pile of code is cut through by the
// mentor's copper S from S01, which then runs straight and carries the slower
// method: structure, documentation, facing the problem (C0). The pile fades
// back; the line carries what is expected of a junior (C1).
import { Dot, Ink, Line, Path, Place, Txt } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';
import { mentorD, mentorEnd, mentorS } from './kit';

const M = { x: 250, y: 300, drop: 340 };
const RUN_Y = M.y + M.drop;
const RUN_END = 1720;
const [S_END] = mentorEnd(M.x, M.y, M.drop);

// A pile of code: indented lines of uneven length, bottom to top.
const INDENT = [0, 40, 80, 80, 40, 80, 120, 80, 40, 0, 40, 80, 40, 0, 40, 80, 120, 80, 40, 0, 40];
const LEN = [260, 300, 220, 280, 180, 240, 200, 300, 260, 220, 320, 200, 280, 240, 300, 180, 220, 260, 300, 200, 280];
const CODE = INDENT.map((dx, i) => ({ x: 190 + dx, y: 770 - i * 21, len: LEN[i] }));

const STEPS = [
  { x: 820, label: 'Structure' },
  { x: 1130, label: 'Documentation' },
  { x: 1500, label: 'Confrontation\nau problème' },
];

export function S23({ step }: SlideProps) {
  const c1 = step >= 1;
  return (
    <>
      {/* the pile stays, faded, once the method takes the centre */}
      <Place x={0} y={0} opacity={c1 ? 0.22 : 1} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
        <Ink>
          {CODE.map((l, i) => (
            <Line key={i} x1={l.x} y1={l.y} x2={l.x + l.len} y2={l.y} color="mute" w={7} delay={0.1 + i * 0.025} dur={0.16} />
          ))}
        </Ink>
        <Txt x={190} y={808} size={40} color="mute" delay={0.65}>
          Beaucoup de code
        </Txt>
      </Place>

      <Ink>
        {/* white under the copper S: the code lines it crosses are cut, not just covered */}
        <Path d={mentorS(M.x, M.y, M.drop)} color="paper" w={30} cap="butt" delay={0.78} dur={0.62} />
        <Dot cx={M.x} cy={M.y} r={10} color="accent" delay={0.74} />
        <Path d={mentorD(M.x, M.y, M.drop, RUN_END)} color="accent" w={8} cap="butt" delay={0.78} dur={1.08} />
        {STEPS.map((s, i) => (
          <Dot key={s.label} cx={s.x} cy={RUN_Y} r={9} color="ink" delay={1.38 + i * 0.16} />
        ))}
      </Ink>
      {STEPS.map((s, i) => (
        <Txt key={s.label} x={s.x} y={RUN_Y + 30} align="center" size={44} lh={1.2} delay={1.45 + i * 0.16} style={{ whiteSpace: 'pre' }}>
          {s.label}
        </Txt>
      ))}

      <Txt x={S_END + 40} y={RUN_Y - 172} size={56} lh={1.18} show={c1} delay={0.22}>
        Apprendre vite sur des bases
        <br />
        solides et transférables
      </Txt>
    </>
  );
}
