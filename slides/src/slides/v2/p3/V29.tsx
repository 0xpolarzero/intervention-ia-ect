// V29 · 3.2·a–b — two-tier layout on where human value moves.
// Step 0: faded dotted path (struck-through "Simple intermédiaire") contrasted
// against a solid copper path carrying the 3 pillars (Identifier le problème,
// Vérifier ce qui sort, Assumer la responsabilité).
// Step 1: bottom copper-left-rail highlight block on "Être contrarien".
import { Arrow, Dot, Dotted, Ink, Line, Txt, poly } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';

const TOP = 342;
const LOW = 486;
const END = 1520;

const PILLARS = [
  { x: 360, label: 'Identifier\nle problème', note: null },
  { x: 820, label: 'Vérifier\nce qui sort', note: null },
  { x: 1260, label: 'Assumer la\nresponsabilité', note: 'ex. cabinet d’audit' },
] as const;

export function V29({ step }: SlideProps) {
  return (
    <>
      <Ink>
        {/* Top faded go-between path */}
        <Dotted d={poly([[220, TOP], [END - 12, TOP]])} color="rule" w={5} gap={14} delay={0.08} dur={0.48} />
        <Arrow pts={[[END - 40, TOP], [END, TOP]]} color="rule" w={4} head={14} delay={0.46} dur={0.14} />
        <Dot cx={220} cy={TOP} r={9} color="rule" delay={0.08} />
        <Dot cx={860} cy={TOP} r={9} color="rule" delay={0.26} />

        {/* Solid copper value path */}
        <Arrow pts={[[220, LOW], [END, LOW]]} color="accent" w={9} head={20} delay={0.62} dur={0.68} />
        {PILLARS.map((p, i) => (
          <Dot key={p.x} cx={p.x} cy={LOW} r={12} color="accent" delay={0.72 + i * 0.16} />
        ))}

        {/* Step 1: hairline + copper-left-rail highlight block */}
        <Line x1={200} y1={708} x2={1720} y2={708} color="rule" w={2} show={step >= 1} delay={0.04} dur={0.42} />
        <Line x1={200} y1={746} x2={200} y2={930} color="accent" w={10} show={step >= 1} delay={0.12} dur={0.38} />
      </Ink>

      {/* Step 0: faded path labels */}
      <Txt x={220} y={TOP - 70} align="center" size={38} color="mute" delay={0.12}>
        IA
      </Txt>
      <Txt
        x={860}
        y={TOP - 70}
        align="center"
        size={40}
        color="mute"
        delay={0.28}
        style={{ textDecoration: 'line-through', textDecorationThickness: 3, textDecorationColor: 'var(--mute)' }}
      >
        Simple intermédiaire
      </Txt>
      <Txt x={860} y={TOP + 18} align="center" size={32} color="mute" delay={0.38}>
        sans valeur ajoutée
      </Txt>
      <Txt x={END + 36} y={TOP - 24} size={38} color="mute" delay={0.5}>
        Client
      </Txt>

      {/* Step 0: copper path labels */}
      {PILLARS.map((p, i) => (
        <div key={p.x}>
          <Txt x={p.x} y={LOW + 30} align="center" size={42} lh={1.18} delay={0.78 + i * 0.16} style={{ whiteSpace: 'pre' }}>
            {p.label}
          </Txt>
          {p.note && (
            <Txt x={p.x} y={LOW + 144} align="center" size={32} color="mute" delay={1.24}>
              {p.note}
            </Txt>
          )}
        </div>
      ))}
      <Txt x={END + 36} y={LOW - 68} size={38} lh={1.24} delay={1.22} style={{ whiteSpace: 'pre' }}>
        {'Client\nManager\nJuge'}
      </Txt>

      {/* Step 1: Être contrarien */}
      <Txt x={244} y={744} size={48} color="accent" show={step >= 1} delay={0.16}>
        Être contrarien
      </Txt>
      <Txt x={244} y={818} w={1460} size={40} lh={1.34} show={step >= 1} delay={0.28}>
        Oser aller contre la tendance et avoir raison — l’exact opposé d’un modèle consensuel et complaisant.
      </Txt>
    </>
  );
}
