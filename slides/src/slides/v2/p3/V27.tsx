// V27 · 3.1·a–b — two-band progressive build.
// Step 0: filter the noise ("Qui gagne quoi à dire quoi ?"), opposing Hype and
// Peur poles, leading to the nuance line in copper.
// Step 1: Klarna's 3-step timeline underneath as a concrete single-company case.
import { Arrow, Dot, Ink, Line, Txt } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';

const AXIS_Y = 376;
const TL_Y = 758;

const KLARNA = [
  { x: 380, date: '2024', main: 'Coup de com IA', sub: 'après gel des embauches', color: 'ink' as const, dateColor: 'mute' as const },
  { x: 960, date: '2025', main: 'Baisse de qualité', sub: 'reconnue par le PDG', color: 'accent' as const, dateColor: 'accent' as const },
  { x: 1540, date: null, main: 'Réembauches', sub: 'humaines', color: 'ink' as const, dateColor: 'mute' as const },
];

export function V27({ step }: SlideProps) {
  return (
    <>
      <Ink>
        {/* Top band: opposing incentives */}
        <Dot cx={960} cy={AXIS_Y} r={8} color="ink" delay={0.14} />
        <Arrow pts={[[934, AXIS_Y], [510, AXIS_Y]]} color="mute" w={3} head={14} delay={0.18} dur={0.36} />
        <Arrow pts={[[986, AXIS_Y], [1410, AXIS_Y]]} color="mute" w={3} head={14} delay={0.18} dur={0.36} />

        {/* Divider & Klarna timeline (step >= 1) */}
        <Line x1={140} y1={554} x2={1780} y2={554} color="rule" w={2} show={step >= 1} delay={0.04} dur={0.42} />
        <Arrow pts={[[KLARNA[0].x + 22, TL_Y], [KLARNA[1].x - 22, TL_Y]]} color="ink" w={3} head={14} show={step >= 1} delay={0.32} dur={0.34} />
        <Arrow pts={[[KLARNA[1].x + 22, TL_Y], [KLARNA[2].x - 22, TL_Y]]} color="ink" w={3} head={14} show={step >= 1} delay={0.68} dur={0.34} />
        {KLARNA.map((e, i) => (
          <Dot key={e.x} cx={e.x} cy={TL_Y} r={11} color={e.color} show={step >= 1} delay={0.16 + i * 0.36} />
        ))}
      </Ink>

      {/* Step 0: Qui gagne quoi à dire quoi ? */}
      <Txt x={960} y={270} align="center" size={50} delay={0.04}>
        Qui gagne quoi à dire quoi&#8239;?
      </Txt>

      <Txt x={460} y={392} align="center" size={44} delay={0.42}>
        Hype
      </Txt>
      <Txt x={460} y={454} align="center" size={34} color="mute" delay={0.5}>
        labos · annonces
      </Txt>

      <Txt x={1460} y={392} align="center" size={44} delay={0.42}>
        Peur
      </Txt>
      <Txt x={1460} y={454} align="center" size={34} color="mute" delay={0.5}>
        contenus · attention
      </Txt>

      {/* Step 1: Klarna */}
      <Txt x={960} y={592} align="center" size={46} show={step >= 1} delay={0.08}>
        Klarna
      </Txt>

      {KLARNA.map((e, i) => (
        <div key={e.x}>
          {e.date && (
            <Txt x={e.x} y={TL_Y - 72} align="center" size={36} color={e.dateColor} show={step >= 1} delay={0.18 + i * 0.36}>
              {e.date}
            </Txt>
          )}
          <Txt x={e.x} y={TL_Y + 30} align="center" size={42} color={e.color} show={step >= 1} delay={0.24 + i * 0.36}>
            {e.main}
          </Txt>
          <Txt
            x={e.x}
            y={TL_Y + 92}
            align="center"
            size={e.color === 'accent' ? 40 : 34}
            color={e.color === 'accent' ? 'accent' : 'mute'}
            show={step >= 1}
            delay={0.3 + i * 0.36}
          >
            {e.sub}
          </Txt>
        </div>
      ))}
    </>
  );
}
