// V22 · 2.5·c–d — what the AI does (removes friction: pleasant, clear,
// effortless, leaving only the feeling of having understood) against what
// makes one remember (friction / struggling, with concrete gestures) (C0).
// Then the line between what to keep and what to delegate (C1).
import { Dot, Ink, Line, Txt } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';
import { it } from './kit';

const AI = ['Agréable à lire', 'Limpide', 'Sans effort'] as const;
const KEEP = ['Affronter le sujet seul', 'Poser son plan avant', 'Bloquer sur un exo', 'Reformuler de mémoire'] as const;
const LIST_Y = 418;
const ROW = 54;
const RX = 1040;
const STRIP = 740;

export function V22({ step }: SlideProps) {
  const c1 = step >= 1;
  return (
    <>
      <Ink>
        {AI.map((s, i) => (
          <Dot key={s} cx={132} cy={LIST_Y + 25 + i * ROW} r={6} color="mute" delay={0.22 + i * 0.1} />
        ))}
        <Line x1={1000} y1={286} x2={1000} y2={LIST_Y + KEEP.length * ROW + 10} color="accent" w={6} delay={0.6} dur={0.5} />
        {KEEP.map((s, i) => (
          <Dot key={s} cx={RX + 12} cy={LIST_Y + 25 + i * ROW} r={6} color="accent" delay={0.88 + i * 0.1} />
        ))}
        <Line x1={120} y1={STRIP} x2={1800} y2={STRIP} color="rule" w={2} show={c1} delay={0.04} dur={0.5} />
        <Line x1={900} y1={STRIP + 48} x2={900} y2={STRIP + 206} color="rule" w={2} show={c1} delay={0.3} dur={0.3} />
      </Ink>

      {/* What the AI does. */}
      <Txt x={120} y={286} size={46} delay={0.05}>
        Ce que fait l’IA
      </Txt>
      <Txt x={120} y={348} size={34} color="mute" style={it} delay={0.14}>
        supprime la friction
      </Txt>
      {AI.map((s, i) => (
        <Txt key={s} x={152} y={LIST_Y + i * ROW} size={40} delay={0.22 + i * 0.1}>
          {s}
        </Txt>
      ))}
      <Txt x={120} y={LIST_Y + 3 * ROW + 28} size={34} color="mute" style={it} delay={0.52}>
        → impression d’avoir compris,
        <br />
        rien de durable
      </Txt>

      {/* What makes one remember. */}
      <Txt x={RX} y={286} size={46} delay={0.7}>
        Ce qui fait retenir : <span style={{ color: 'var(--accent)' }}>la friction</span>
      </Txt>
      <Txt x={RX} y={348} size={34} color="mute" style={it} delay={0.78}>
        se faire mal · affronter la difficulté
      </Txt>
      {KEEP.map((s, i) => (
        <Txt key={s} x={RX + 36} y={LIST_Y + i * ROW} size={40} delay={0.88 + i * 0.1}>
          {s}
        </Txt>
      ))}

      {/* The line between keeping and delegating. */}
      <Txt x={120} y={STRIP + 50} size={36} color="mute" show={c1} delay={0.2}>
        À garder
      </Txt>
      <Txt x={120} y={STRIP + 102} size={46} color="accent" show={c1} delay={0.32}>
        la friction qui fait retenir
      </Txt>
      <Txt x={960} y={STRIP + 50} size={36} color="mute" show={c1} delay={0.5}>
        À déléguer
      </Txt>
      <Txt x={960} y={STRIP + 104} size={36} show={c1} delay={0.62}>
        Mise en forme · QCM · variantes · contre-exemples
      </Txt>
      <Txt x={960} y={STRIP + 156} size={34} color="mute" style={it} show={c1} delay={0.76}>
        à partir de votre cours
      </Txt>
    </>
  );
}
