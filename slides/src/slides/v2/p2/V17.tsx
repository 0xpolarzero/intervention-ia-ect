// V17 · 2.3·e–f — reflex 4, a class group that shares prompts which work
// (C0); then the limit of every method: an error that is systematic and
// plausible, which only one's own grounding catches (C1).
import { Arrow, Ink, Line, Txt } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';
import { it } from './kit';

const NODE_Y = 372;
const ARROW_Y = NODE_Y + 54;
const NODES = [
  [400, 'Un bon prompt', 'qui marche'],
  [960, 'Partager', 'au groupe'],
  [1520, 'Personnaliser à sa', 'façon d’apprendre'],
] as const;
const LOW = 620;

export function V17({ step }: SlideProps) {
  const c1 = step >= 1;
  return (
    <>
      <Ink>
        <Arrow pts={[[590, ARROW_Y], [830, ARROW_Y]]} w={4} head={16} delay={0.35} dur={0.32} />
        <Arrow pts={[[1090, ARROW_Y], [1284, ARROW_Y]]} w={4} head={16} delay={0.7} dur={0.32} />
        <Line x1={120} y1={580} x2={1800} y2={580} color="rule" w={2} show={c1} delay={0.04} dur={0.5} />
        <Arrow pts={[[960, LOW + 172], [1150, LOW + 172]]} w={4} head={16} show={c1} delay={0.9} dur={0.32} />
      </Ink>

      <Txt x={120} y={270} size={48} delay={0.05}>
        <span style={{ color: 'var(--accent)' }}>4 ·</span> Groupe ou channel de classe
      </Txt>
      {NODES.map(([x, a, b], i) => (
        <Txt key={a} x={x} y={NODE_Y} align="center" size={44} delay={0.2 + i * 0.35}>
          {a}
          <br />
          {b}
        </Txt>
      ))}
      <Txt x={1520} y={500} align="center" size={34} color="mute" style={it} delay={1.0}>
        (exemples concrets, QCM)
      </Txt>

      <Txt x={120} y={LOW} size={48} color="accent" show={c1} delay={0.15}>
        La limite de toute méthode
      </Txt>
      <Txt x={120} y={LOW + 92} size={48} show={c1} delay={0.3}>
        L’erreur systématique et plausible
      </Txt>
      <Txt x={120} y={LOW + 166} size={36} color="mute" show={c1} delay={0.45}>
        quelque chose de faux qui sonne juste
      </Txt>
      <Txt x={120} y={LOW + 216} size={36} color="mute" style={it} show={c1} delay={0.6}>
        ex. distinction clé oubliée en économie
      </Txt>
      <Txt x={1490} y={LOW + 104} align="center" size={44} show={c1} delay={1.1}>
        D’où le rôle de
      </Txt>
      <Txt x={1490} y={LOW + 166} align="center" size={56} show={c1} delay={1.2}>
        vos propres bases
      </Txt>
    </>
  );
}
