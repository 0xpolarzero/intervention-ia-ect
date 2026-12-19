// V05 · 1.1·d–e — the 0 / 0 scoring that makes guessing rational (d), then
// where plausible and true agree or diverge (e).
import { Arrow, Brace, Ink, Line, Txt } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';

const L = 620;
const R = 1300;
const accent = { color: 'var(--accent)' };

export function V05({ step }: SlideProps) {
  const e = step >= 1;
  return (
    <>
      <Ink>
        <Arrow pts={[[L, 380], [L, 424]]} w={3} head={13} delay={0.2} dur={0.3} />
        <Arrow pts={[[R, 380], [R, 424]]} w={3} head={13} delay={0.3} dur={0.3} />
        <Brace x1={440} y1={606} x2={1480} y2={606} depth={30} color="accent" w={4} delay={0.7} dur={0.5} />
        <Line x1={260} y1={766} x2={1660} y2={766} color="rule" w={2} show={e} delay={0.05} dur={0.45} />
        <Line x1={960} y1={796} x2={960} y2={916} color="rule" w={2} show={e} delay={0.2} dur={0.3} />
      </Ink>

      <Txt x={L} y={310} align="center" size={46} delay={0.05}>
        « Je ne sais pas »
      </Txt>
      <Txt x={R} y={310} align="center" size={46} delay={0.15}>
        Réponse fausse
      </Txt>
      <Txt x={L} y={436} align="center" size={140} className="num" delay={0.35}>
        0
      </Txt>
      <Txt x={960} y={456} align="center" size={100} className="num" color="accent" delay={0.5}>
        =
      </Txt>
      <Txt x={R} y={436} align="center" size={140} className="num" delay={0.45}>
        0
      </Txt>
      <Txt x={960} y={656} align="center" size={46} delay={0.95}>
        Comme un QCM sans point négatif : <span style={accent}>deviner est rationnel</span>
      </Txt>

      <Txt x={L} y={796} align="center" size={42} show={e} delay={0.3}>
        Sujets consensuels
      </Txt>
      <Txt x={L} y={862} align="center" size={46} color="mute" show={e} delay={0.45}>
        → plausible ≈ vrai
      </Txt>
      <Txt x={R} y={796} align="center" size={42} show={e} delay={0.6}>
        Niche · récent · controversé
      </Txt>
      <Txt x={R} y={862} align="center" size={46} color="accent" show={e} delay={0.75}>
        → divergence
      </Txt>
    </>
  );
}
