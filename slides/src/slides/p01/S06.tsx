// S06 · 1.1·d — a scoring scale where "I don't know" and a wrong answer both
// score zero: the brace that joins them is the whole argument.
import { Brace, Ink, Line, Txt } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';

const L = 640;
const R = 1280;

export function S06(_: SlideProps) {
  return (
    <>
      <Ink>
        <Line x1={960} y1={300} x2={960} y2={540} color="rule" w={2} delay={0.12} dur={0.45} />
        <Brace x1={520} y1={578} x2={1400} y2={578} depth={44} w={4} delay={0.55} dur={0.6} />
        <Line x1={960} y1={880} x2={960} y2={930} color="rule" w={2} delay={1.3} dur={0.3} />
      </Ink>
      <Txt x={L} y={300} align="center" size={44} delay={0.08}>
        «&#8239;Je ne sais pas&#8239;»
      </Txt>
      <Txt x={R} y={300} align="center" size={44} delay={0.18}>
        Réponse fausse
      </Txt>
      <Txt x={L} y={372} align="center" size={160} className="num" delay={0.28} rise={16}>
        0
      </Txt>
      <Txt x={R} y={372} align="center" size={160} className="num" delay={0.38} rise={16}>
        0
      </Txt>
      <Txt x={960} y={646} align="center" size={48} delay={0.95}>
        Même pénalité
      </Txt>
      <Txt x={960} y={708} align="center" size={56} color="accent" delay={1.1}>
        Deviner devient rationnel
      </Txt>
      <Txt x={540} y={884} align="center" size={36} color="mute" delay={1.35}>
        Sujets consensuels&#8239;: plausible ≈ vrai
      </Txt>
      <Txt x={1380} y={884} align="center" size={36} color="mute" delay={1.45}>
        Niche, récent, controversé&#8239;: divergence
      </Txt>
    </>
  );
}
