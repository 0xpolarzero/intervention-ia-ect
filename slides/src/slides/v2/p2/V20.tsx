// V20 · 2.4·f–g — twenty logic questions answered with ChatGPT. C0: the 0–20
// scale and the estimated score alone. C1: the copper bar stops at the real
// score, the dotted gap runs up to the estimate, and the classroom remedy is
// set underneath.
import { Dotted, Ink, Line, Txt, poly } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';

/** One question = one 70 px step on the scale. */
const X0 = 260;
const STEP = 70;
const Y = 610;
const x = (n: number) => X0 + n * STEP;
const TICKS = Array.from({ length: 21 }, (_, n) => n);

export function V20({ step }: SlideProps) {
  const c1 = step >= 1;
  return (
    <>
      <Ink>
        <Line x1={x(0)} y1={Y} x2={x(20)} y2={Y} color="rule" w={3} delay={0.06} dur={0.58} />
        {TICKS.map((n) => (
          <Line key={n} x1={x(n)} y1={Y + 12} x2={x(n)} y2={Y + (n % 5 ? 22 : 30)} color="rule" w={3} delay={0.1 + n * 0.02} dur={0.15} />
        ))}
        {/* The estimate: an ink mark only, never a bar. */}
        <Line x1={x(16.5)} y1={Y - 70} x2={x(16.5)} y2={Y + 18} w={4} delay={0.52} dur={0.26} />
        {/* The real score: one solid bar, then the dotted gap it leaves. */}
        <Line x1={x(0)} y1={Y} x2={x(13)} y2={Y} color="accent" w={16} show={c1} delay={0.08} dur={0.85} />
        <Line x1={x(13)} y1={Y - 40} x2={x(13)} y2={Y + 40} color="accent" w={6} show={c1} delay={0.9} dur={0.2} />
        <Dotted d={poly([[x(13) + 18, Y], [x(16.5) - 12, Y]])} color="ink" w={5} gap={16} show={c1} delay={0.95} dur={0.36} />
      </Ink>

      <Txt x={x(0)} y={652} align="center" size={34} color="mute" delay={0.2}>
        0
      </Txt>
      <Txt x={x(20)} y={652} align="center" size={34} color="mute" delay={0.2}>
        20
      </Txt>

      <Txt x={x(16.5)} y={348} align="center" size={40} color="mute" delay={0.46}>
        Note estimée
      </Txt>
      <Txt x={x(16.5)} y={412} align="center" size={112} className="num" delay={0.56}>
        16,5<span className="u">&#8239;/&#8239;20</span>
      </Txt>

      <Txt x={x(13)} y={676} align="center" size={112} className="num" color="accent" show={c1} delay={0.78}>
        13<span className="u">&#8239;/&#8239;20</span>
      </Txt>
      <Txt x={x(13)} y={802} align="center" size={40} color="mute" show={c1} delay={0.88}>
        Note réelle
      </Txt>
    </>
  );
}
