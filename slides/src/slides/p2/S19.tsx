// S19 · 2.4·e–f — twenty logic questions answered with ChatGPT. The 0–20 scale
// and the estimated score stand alone, the real score's place left empty (C0);
// the copper bar then stops at 13, the dotted gap runs up to the estimate, and
// the classroom remedy is set underneath (C1). Layout of explore2/opus-light/02-logique.
import { Dotted, Ink, Line, Txt, poly } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';

/** One question = one 70 px step on the scale. */
const X0 = 260;
const STEP = 70;
const Y = 556;
const x = (n: number) => X0 + n * STEP;
const TICKS = Array.from({ length: 21 }, (_, n) => n);

export function S19({ step }: SlideProps) {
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
        <Dotted d={poly([[x(13) + 18, Y], [x(16.5) - 12, Y]])} color="ink" w={5} gap={16} show={c1} delay={0.92} dur={0.36} />
      </Ink>

      <Txt x={x(0)} y={584} align="center" size={34} color="mute" delay={0.2}>0</Txt>
      <Txt x={x(20)} y={584} align="center" size={34} color="mute" delay={0.2}>20</Txt>

      <Txt x={x(16.5)} y={298} align="center" size={40} lh={1.24} color="mute" delay={0.46}>
        Note estimée
      </Txt>
      <Txt x={x(16.5)} y={362} align="center" size={112} className="num" delay={0.56}>
        16,5<span className="u">&#8239;/&#8239;20</span>
      </Txt>

      <Txt x={x(13)} y={614} align="center" size={112} className="num" color="accent" show={c1} delay={0.78}>
        13<span className="u">&#8239;/&#8239;20</span>
      </Txt>
      <Txt x={x(13)} y={740} align="center" size={40} lh={1.24} color="mute" show={c1} delay={0.88}>
        Note réelle
      </Txt>

      <Txt x={960} y={846} align="center" size={52} lh={1.2} style={{ letterSpacing: '-0.025em' }} show={c1} delay={1.28}>
        Colle ou DS repris avec votre professeur
      </Txt>
      <Txt x={960} y={918} align="center" size={42} lh={1.24} color="accent" show={c1} delay={1.38}>
        retour rapide, sans complaisance
      </Txt>
    </>
  );
}
