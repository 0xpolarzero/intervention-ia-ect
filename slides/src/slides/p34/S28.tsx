// S28 · 4.3·c — two parallel paths towards the client. Above, in grey and
// struck through, the pure go-between that adds nothing; below, in solid
// copper, what AI does not take on: framing the problem, checking the output,
// answering for the risk, in front of a client, a manager or a judge.
import { Arrow, Dot, Dotted, Ink, Txt, poly } from '../../engine/primitives';

const TOP = 400;
const LOW = 660;
const END = 1500;
const UP = [
  { x: 330, label: 'IA' },
  { x: 900, label: 'Simple intermédiaire' },
];
const DOWN = [
  { x: 380, label: 'Identifier\nle problème' },
  { x: 800, label: 'Vérifier\nla sortie' },
  { x: 1210, label: 'Assumer\nle risque' },
];

export function S28() {
  return (
    <>
      <Ink>
        <Dotted d={poly([[UP[0].x, TOP], [END - 10, TOP]])} color="rule" w={5} gap={14} delay={0.1} dur={0.55} />
        <Arrow pts={[[END - 40, TOP], [END, TOP]]} color="rule" w={4} delay={0.55} dur={0.16} />
        {UP.map((n, i) => (
          <Dot key={n.x} cx={n.x} cy={TOP} r={10} color="rule" delay={0.1 + i * 0.24} />
        ))}

        <Arrow pts={[[DOWN[0].x - 140, LOW], [END, LOW]]} color="accent" w={10} head={22} delay={0.78} dur={0.8} />
        {DOWN.map((n, i) => (
          <Dot key={n.x} cx={n.x} cy={LOW} r={13} color="accent" delay={0.9 + i * 0.2} />
        ))}
      </Ink>

      <Txt x={UP[0].x} y={TOP - 80} align="center" size={44} color="mute" delay={0.14}>
        IA
      </Txt>
      <Txt x={UP[1].x} y={TOP - 80} align="center" size={44} color="mute" delay={0.36} style={{ textDecoration: 'line-through', textDecorationThickness: 3, textDecorationColor: 'var(--mute)' }}>
        Simple intermédiaire
      </Txt>
      <Txt x={UP[1].x} y={TOP + 26} align="center" size={34} color="mute" delay={0.48}>
        sans valeur ajoutée
      </Txt>
      <Txt x={END + 40} y={TOP - 29} size={44} color="mute" delay={0.6}>
        Client
      </Txt>

      {DOWN.map((n, i) => (
        <Txt key={n.x} x={n.x} y={LOW + 36} align="center" size={44} lh={1.2} delay={0.96 + i * 0.2} style={{ whiteSpace: 'pre' }}>
          {n.label}
        </Txt>
      ))}
      <Txt x={END + 40} y={LOW - 86} size={44} lh={1.2} delay={1.52} style={{ whiteSpace: 'pre' }}>
        {'Client\nManager\nJuge'}
      </Txt>
    </>
  );
}
