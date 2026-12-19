// V23 · 2.5·e–g — Wharton, about 1,000 high-school students in maths,
// compared with a control group. C0: free chat, better in practice, worse in
// the exam without AI. C1: a hint-giving tutor that never gives the solution,
// no significant gap. C2: the tutor prompt to copy.
import { Arrow, Box, Ink, Line, Txt } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';
import { it } from './kit';

const TRAIN = 760;
const EXAM = 1220;
const ROW1 = 350;
const ROW2 = 550;
const PROMPT = { x: 120, y: 730, w: 1680, h: 220 };

export function V23({ step }: SlideProps) {
  const c1 = step >= 1;
  const c2 = step >= 2;
  return (
    <>
      <Ink>
        <Arrow pts={[[1030, ROW1 + 86], [1170, ROW1 + 86]]} w={4} head={16} delay={0.55} dur={0.3} />
        <Line x1={120} y1={515} x2={1800} y2={515} color="rule" w={2} show={c1} delay={0.04} dur={0.5} />
        <Box {...PROMPT} color="accent" sw={3} show={c2} delay={0.05} dur={0.7} />
      </Ink>

      <Txt x={960} y={206} align="center" size={36} color="mute" delay={0.05}>
        ~1 000 lycéens en maths · comparé au groupe témoin
      </Txt>

      {/* Row 1: free chat. */}
      <Txt x={120} y={ROW1 + 56} size={52} delay={0.15}>
        Chat libre
      </Txt>
      <Txt x={TRAIN} y={ROW1} size={34} color="mute" delay={0.3}>
        Entraînement
      </Txt>
      <Txt x={TRAIN} y={ROW1 + 46} size={84} className="num" delay={0.4}>
        +48<span className="u">&#8239;%</span>
      </Txt>
      <Txt x={EXAM} y={ROW1} size={34} color="mute" delay={0.75}>
        Examen sans IA
      </Txt>
      <Txt x={EXAM} y={ROW1 + 46} size={84} className="num" color="accent" delay={0.85}>
        −17<span className="u">&#8239;%</span>
      </Txt>

      {/* Row 2: hint-giving tutor. */}
      <Txt x={120} y={ROW2} size={52} show={c1} delay={0.15}>
        Tuteur à indices
      </Txt>
      <Txt x={120} y={ROW2 + 70} size={34} color="mute" style={it} show={c1} delay={0.25}>
        (sans solution)
      </Txt>
      <Txt x={EXAM} y={ROW2} size={34} color="mute" show={c1} delay={0.4}>
        Examen sans IA
      </Txt>
      <Txt x={EXAM} y={ROW2 + 46} size={44} show={c1} delay={0.5}>
        Aucun écart significatif
      </Txt>
      <Txt x={EXAM} y={ROW2 + 104} size={32} color="mute" style={it} show={c1} delay={0.6}>
        ni perte, ni gain démontré
      </Txt>

      {/* The tutor prompt. */}
      <Txt x={PROMPT.x + 40} y={PROMPT.y + 24} size={34} color="accent" show={c2} delay={0.4}>
        Prompt tuteur
      </Txt>
      <Txt x={PROMPT.x + 40} y={PROMPT.y + 76} w={1600} size={40} lh={1.3} style={it} show={c2} delay={0.55}>
        « Ne me donne jamais la réponse. Une question à la fois, un indice si je bloque — et préviens-moi si je m’écarte de la
        méthode (ex. syllogisme en droit). »
      </Txt>
    </>
  );
}
