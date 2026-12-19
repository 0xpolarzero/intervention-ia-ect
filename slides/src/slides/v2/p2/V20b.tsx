// V20b · 2.4·h–i — how intuition and solid foundations are actually built:
// a regular environment + fast, unvarnished feedback -> a colle or DS reviewed
// with a teacher (C0); directly contrasted with an AI trained to please (C1).
import { Brace, Ink, Line, Txt } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';

export function V20b({ step }: SlideProps) {
  const c1 = step >= 1;
  return (
    <>
      <Ink>
        <Brace x1={260} y1={482} x2={1660} y2={482} depth={28} color="accent" w={4} delay={0.45} dur={0.55} />
        <Line x1={200} y1={724} x2={1720} y2={724} color="rule" w={2} show={c1} delay={0.04} dur={0.45} />
      </Ink>

      {/* The two conditions, evenly spaced around '+' */}
      <Txt x={788} y={350} align="right" size={48} delay={0.08}>
        Environnement régulier
      </Txt>
      <Txt x={838} y={342} align="center" size={60} color="mute" delay={0.18}>
        +
      </Txt>
      <Txt x={888} y={350} size={48} delay={0.28}>
        Retour rapide, <span style={{ color: 'var(--accent)' }}>sans complaisance</span>
      </Txt>

      {/* What provides it in prépa */}
      <Txt x={960} y={548} align="center" size={56} style={{ letterSpacing: '-0.025em' }} delay={0.85}>
        Une colle, ou un DS repris avec votre professeur
      </Txt>

      {/* Direct contrast with AI */}
      <Txt x={960} y={806} align="center" size={56} color="accent" style={{ letterSpacing: '-0.025em' }} show={c1} delay={0.2}>
        L’inverse d’une IA entraînée à vous plaire
      </Txt>
    </>
  );
}
