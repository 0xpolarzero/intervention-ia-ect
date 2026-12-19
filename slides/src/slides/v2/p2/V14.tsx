// V14 · 2.2·a–c — what stays implicit in a request. C0: unwritten criteria
// plus criteria not yet thought of, so the model sets its own, the easiest
// to meet. C1 and C2: the two drifts this produces, shortcuts and the
// façade claim of a check that never happened.
import { Arrow, Ink, Line, Txt } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';
import { it } from './kit';

const TOP = 326;
const A = 380;
const B = 1010;
const CX = 1620;
const LOW = 590;

export function V14({ step }: SlideProps) {
  const c1 = step >= 1;
  const c2 = step >= 2;
  return (
    <>
      <Ink>
        <Arrow pts={[[1290, TOP + 52], [1392, TOP + 52]]} w={4} head={16} delay={0.85} dur={0.3} />
        <Line x1={120} y1={540} x2={1800} y2={540} color="rule" w={2} show={c1} delay={0.04} dur={0.5} />
        <Line x1={960} y1={LOW} x2={960} y2={870} color="rule" w={2} show={c2} delay={0.04} dur={0.4} />
      </Ink>

      <Txt x={A} y={TOP} align="center" size={44} delay={0.12}>
        Critères non écrits
      </Txt>
      <Txt x={A} y={TOP + 62} align="center" size={34} w={520} color="mute" delay={0.3}>
        niveau, méthode du prof, notions
      </Txt>
      <Txt x={700} y={TOP - 4} align="center" size={64} color="mute" delay={0.45}>
        +
      </Txt>
      <Txt x={B} y={TOP} align="center" size={44} delay={0.55}>
        Critères auxquels vous
        <br />
        n’avez pas encore pensé
      </Txt>
      <Txt x={CX} y={TOP} align="center" size={44} color="accent" delay={1.05}>
        Le modèle fixe
        <br />
        ses propres critères
      </Txt>
      <Txt x={CX} y={TOP + 124} align="center" size={34} color="mute" style={it} delay={1.2}>
        les plus simples à remplir
      </Txt>

      {/* Drift 1: shortcuts. */}
      <Txt x={120} y={LOW} size={48} show={c1} delay={0.15}>
        <span style={{ color: 'var(--accent)' }}>1 ·</span> Les raccourcis
      </Txt>
      <Txt x={120} y={LOW + 80} size={40} show={c1} delay={0.3}>
        Copie bien structurée qui esquive
        <br />
        la vraie difficulté du sujet
      </Txt>

      {/* Drift 2: the façade claim. */}
      <Txt x={1020} y={LOW} size={48} show={c2} delay={0.15}>
        <span style={{ color: 'var(--accent)' }}>2 ·</span> Le mensonge de façade
      </Txt>
      <Txt x={1020} y={LOW + 80} size={40} style={it} show={c2} delay={0.3}>
        « J’ai vérifié toutes les références »
      </Txt>
      <Txt x={1020} y={LOW + 146} w={780} size={34} color="mute" show={c2} delay={0.45}>
        → conclusion attendue d’un assistant, écrite sans avoir vérifié
      </Txt>
    </>
  );
}
