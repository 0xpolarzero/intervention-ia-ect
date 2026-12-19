// V28 · 3.1·c–d — Banque de France & HEC Paris CDI hiring gap for 21–29-year-olds,
// followed by the structural junior-training dilemma underneath.
// Step 0: ~20 pts gap (21–29 ans) + nuance ("Embauches CDI ≠ emplois supprimés -> porte d'entrée").
// Step 1: bottom strip with the cracked chain (Tâches débutant // Expérience → Expertise → Vérifier l’IA).
import { Arrow, Dot, Ink, Line, Txt } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';

const CHAIN_Y = 880;
const BREAK_X = 515;
const NODES = [
  { x: 290, label: 'Tâches débutant', color: 'mute' as const },
  { x: 740, label: 'Expérience', color: 'ink' as const },
  { x: 1180, label: 'Expertise', color: 'ink' as const },
  { x: 1620, label: 'Vérifier l’IA', color: 'accent' as const },
];

export function V28({ step }: SlideProps) {
  return (
    <>
      <Ink>
        {/* Step 0: divider between the 20 pts figure and the nuance */}
        <Line x1={960} y1={374} x2={960} y2={660} color="rule" w={2} delay={0.18} dur={0.4} />
        <Arrow pts={[[1030, 586], [1098, 586]]} color="accent" w={5} head={14} delay={0.62} dur={0.28} />

        {/* Step 1: bottom hairline & cracked junior-to-expert chain */}
        <Line x1={120} y1={744} x2={1800} y2={744} color="rule" w={2} show={step >= 1} delay={0.04} dur={0.42} />
        <Line x1={NODES[0].x + 18} y1={CHAIN_Y} x2={BREAK_X - 18} y2={CHAIN_Y} color="accent" w={4} show={step >= 1} delay={0.22} dur={0.24} />
        <Line x1={BREAK_X + 18} y1={CHAIN_Y} x2={NODES[1].x - 18} y2={CHAIN_Y} color="accent" w={4} show={step >= 1} delay={0.32} dur={0.24} />
        <Line x1={BREAK_X - 10} y1={CHAIN_Y + 14} x2={BREAK_X - 1} y2={CHAIN_Y - 14} color="accent" w={4} show={step >= 1} delay={0.44} dur={0.14} />
        <Line x1={BREAK_X + 2} y1={CHAIN_Y + 14} x2={BREAK_X + 11} y2={CHAIN_Y - 14} color="accent" w={4} show={step >= 1} delay={0.48} dur={0.14} />
        <Arrow pts={[[NODES[1].x + 18, CHAIN_Y], [NODES[2].x - 18, CHAIN_Y]]} color="ink" w={5} head={15} show={step >= 1} delay={0.44} dur={0.3} />
        <Arrow pts={[[NODES[2].x + 18, CHAIN_Y], [NODES[3].x - 18, CHAIN_Y]]} color="ink" w={5} head={15} show={step >= 1} delay={0.62} dur={0.3} />
        {NODES.map((n, i) => (
          <Dot key={n.label} cx={n.x} cy={CHAIN_Y} r={9} color={n.color} show={step >= 1} delay={0.14 + i * 0.16} />
        ))}
      </Ink>

      {/* Step 0: study header */}
      <Txt x={960} y={206} align="center" size={34} color="mute" delay={0.04}>
        Banque de France &amp; HEC Paris · embauches en CDI (métiers les plus vs moins exposés)
      </Txt>

      {/* Step 0: left — 20 pts figure */}
      <Txt x={540} y={376} align="center" size={128} className="num" color="accent" delay={0.16}>
        ~20<span className="u">&#8239;pts</span>
      </Txt>
      <Txt x={540} y={534} align="center" size={44} delay={0.3}>
        d’écart chez les 21–29 ans
      </Txt>
      <Txt x={540} y={602} align="center" size={34} color="mute" delay={0.38}>
        recul supplémentaire des embauches en CDI
      </Txt>

      {/* Step 0: right — nuance */}
      <Txt x={1030} y={386} size={34} color="mute" delay={0.42}>
        Attention au raccourci
      </Txt>
      <Txt x={1030} y={452} size={42} delay={0.5}>
        Embauches CDI <span style={{ color: 'var(--accent)' }}>≠</span> emplois supprimés
      </Txt>
      <Txt x={1122} y={558} w={660} size={42} lh={1.26} delay={0.74}>
        C’est surtout la <span style={{ color: 'var(--accent)' }}>porte d’entrée</span> en CDI qui se resserre
      </Txt>

      {/* Step 1: junior dilemma strip */}
      <Txt x={120} y={774} size={36} color="accent" show={step >= 1} delay={0.1}>
        Dilemme de la formation des juniors&#8239;:
      </Txt>
      {NODES.map((n, i) => (
        <Txt key={n.label} x={n.x} y={CHAIN_Y + 30} align="center" size={38} color={n.color} show={step >= 1} delay={0.22 + i * 0.16}>
          {n.label}
        </Txt>
      ))}
    </>
  );
}
