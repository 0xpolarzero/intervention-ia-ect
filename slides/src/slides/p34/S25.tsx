// S25 · 4.2·a–b — the validated design (explore2/opus-light/04-bdf), in two
// clicks. Each blade is the gap, in points, between the CDI-hiring drop of the
// most and of the least AI-exposed occupations within one age group; the floor
// is "same drop" (gap = 0). Only 21–29 has separate absolute drops (−28 % vs
// −8 %), so no absolute bar is ever drawn for the other ages.
import { Ink, Line, Txt } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';

const FLOOR = 818;
const PT = 19;
const BLADE = 22;
const GROUPS = [
  { x: 560, age: '21–29 ans', gap: 20, text: '20', detail: '−28 % vs −8 %' },
  { x: 960, age: '30–39 ans', gap: 18.6, text: '18,6' },
  { x: 1360, age: '40–49 ans', gap: 15.3, text: '15,3' },
];

export function S25({ step }: SlideProps) {
  return (
    <>
      <Ink>
        <Line x1={360} y1={FLOOR} x2={1560} y2={FLOOR} color="rule" w={3} dur={0.5} delay={0.1} />
        {GROUPS.map((g, i) => (
          <Line
            key={g.age}
            x1={g.x}
            y1={FLOOR + 1.5}
            x2={g.x}
            y2={FLOOR - g.gap * PT}
            color="accent"
            w={BLADE}
            show={i === 0 || step >= 1}
            delay={i === 0 ? 0.36 : 0.12 + (i - 1) * 0.28}
            dur={0.58}
          />
        ))}
      </Ink>

      <Txt x={960} y={210} align="center" size={40} color="accent" delay={0.04}>
        Recul supplémentaire des métiers les plus exposés à l’IA vs les moins exposés
      </Txt>
      <Txt x={960} y={266} align="center" size={34} color="mute" delay={0.1}>
        Banque de France &amp; HEC Paris · nov. 2022 – mars 2026
      </Txt>

      {GROUPS.map((g, i) => {
        const show = i === 0 || step >= 1;
        const delay = i === 0 ? 0.72 : 0.48 + (i - 1) * 0.28;
        return (
          <div key={g.age}>
            <Txt x={g.x} y={Math.round(FLOOR - g.gap * PT - 106)} align="center" size={80} className="num" show={show} delay={delay}>
              {g.text}
              <span className="u">&#8239;pts</span>
            </Txt>
            <Txt x={g.x} y={FLOOR + 30} align="center" size={46} show={show} delay={i === 0 ? 0.28 : delay - 0.28} style={{ letterSpacing: '-0.02em' }}>
              {g.age}
            </Txt>
            {g.detail && (
              <Txt x={g.x} y={FLOOR + 92} align="center" size={34} color="mute" show={show} delay={0.86}>
                {g.detail}
              </Txt>
            )}
          </div>
        );
      })}

      <Txt x={960} y={972} align="center" size={38} show={step >= 1} delay={1.0}>
        Embauches en CDI <span style={{ color: 'var(--accent)' }}>≠</span> emplois supprimés · conjoncture non isolée à 100&#8239;%
      </Txt>
    </>
  );
}
