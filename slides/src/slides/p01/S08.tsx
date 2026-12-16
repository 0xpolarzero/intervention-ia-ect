// S08 · 1.3·a–b — human raters tick the fluent, reassuring answer (C0); two
// separate Stanford experiments then show the result (C1), kept apart by a
// hairline because they are not the same measure.
import { Arc, Arrow, Circle, Ink, Line, Path, Scene, Txt, poly } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';

const A = [420, 456, 492];
const B = [680, 716, 752];

/** C0: two answers; the fluent one gets the copper tick. */
function Rating() {
  return (
    <>
      <Ink>
        {A.map((y, i) => (
          <Line key={y} x1={330} y1={y} x2={330 + [560, 540, 410][i]} y2={y} w={8} delay={0.18 + i * 0.06} dur={0.38} />
        ))}
        {B.map((y, i) => (
          <Path
            key={y}
            d={[
              poly([[330, y], [580, y]]) + ' ' + poly([[606, y], [790, y]]),
              poly([[330, y], [470, y]]) + ' ' + poly([[496, y], [850, y]]),
              poly([[330, y], [640, y]]),
            ][i]}
            color="mute"
            w={8}
            cap="butt"
            delay={0.38 + i * 0.06}
            dur={0.38}
          />
        ))}
        <Path d={poly([[214, 456], [232, 476], [268, 432]])} color="accent" w={8} delay={0.78} dur={0.32} />
        <Arrow pts={[[950, 456], [1160, 456]]} w={4} delay={1.02} dur={0.38} />
      </Ink>
      <Txt x={200} y={262} size={36} color="mute" delay={0.05}>Évaluation humaine</Txt>
      <Txt x={330} y={338} size={40} delay={0.12}>Fluide, rassurante</Txt>
      <Txt x={330} y={598} size={40} color="mute" delay={0.32}>Nuancée</Txt>
      <Txt x={1196} y={406} size={84} delay={1.28}>Complaisance</Txt>
    </>
  );
}

const RING = { cx: 500, cy: 470, r: 130 };

/** C1: two Stanford results, side by side but separate. */
function Stanford() {
  return (
    <>
      <Ink>
        <Line x1={960} y1={276} x2={960} y2={900} color="rule" w={2} delay={0.08} dur={0.45} />
        <Circle {...RING} color="rule" w={3} delay={0.14} dur={0.55} />
        <Arc {...RING} to={0.48} color="accent" w={20} delay={0.45} dur={0.7} />
      </Ink>
      <Txt x={RING.cx} y={262} align="center" size={34} color="mute" delay={0.1}>
        Stanford · ELEPHANT (2025)
      </Txt>
      <Txt x={RING.cx} y={632} align="center" size={120} className="num" delay={0.72}>
        48<span className="u">&#8239;%</span>
      </Txt>
      <Txt x={RING.cx} y={772} align="center" size={40} delay={0.84}>
        donne raison aux deux camps
        <br />
        d’un même conflit
      </Txt>
      <Txt x={1430} y={262} align="center" size={34} color="mute" delay={1.0}>
        Stanford · Science (2026) · autre expérience
      </Txt>
      <Txt x={1430} y={500} align="center" size={56} lh={1.25} delay={1.12}>
        Les réponses flatteuses
        <br />
        sont jugées de
        <br />
        <span style={{ color: 'var(--accent)' }}>meilleure qualité</span>
      </Txt>
    </>
  );
}

export function S08({ step }: SlideProps) {
  return (
    <Scene activeKey={step === 0 ? 'rating' : 'stanford'}>
      {step === 0 ? <Rating /> : <Stanford />}
    </Scene>
  );
}
