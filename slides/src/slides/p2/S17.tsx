// S17 · 2.4·a–b — the model only speeds up the way between two human anchors,
// asking the right question and checking the answer, both held by a copper
// bracket, Expertise (C0). Without it the loop breaks twice: the bracket
// lets go of both ends today, and the training loop that builds expertise is
// cut in the long run (C1).
import { Arrow, Box, Dot, Ink, Line, Path, Txt, poly } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';

const Y = 480;
const L = 300;
const R = 1620;
const TOP = 360;
const MODEL = { x: 810, y: 420, w: 300, h: 120 };
/** Half the opening left in the bracket for its label. */
const GAP = 170;
/** Where the bracket's legs stop once they let go (C1). */
const CUT = 418;

const LOOP_Y = 862;
const WORDS = [
  ['Chercher', 520],
  ['Raisonner', 820],
  ['Construire son expertise', 1300],
] as const;

export function S17({ step }: SlideProps) {
  const c1 = step >= 1;
  return (
    <>
      <Ink>
        {/* The copper bracket, drawn from both anchors towards its label. */}
        <Path d={poly([[L, CUT], [L, TOP], [960 - GAP, TOP]])} color="accent" w={8} cap="butt" join="miter" delay={0.55} dur={0.55} />
        <Path d={poly([[R, CUT], [R, TOP], [960 + GAP, TOP]])} color="accent" w={8} cap="butt" join="miter" delay={0.55} dur={0.55} />
        {/* Lower ends of its legs: they touch the anchors, then let go. */}
        <Line x1={L} y1={Y - 16} x2={L} y2={CUT} color="accent" w={8} show={!c1} delay={0.46} dur={0.2} />
        <Line x1={R} y1={Y - 16} x2={R} y2={CUT} color="accent" w={8} show={!c1} delay={0.46} dur={0.2} />

        <Arrow pts={[[L + 22, Y], [MODEL.x - 10, Y]]} w={4} delay={0.12} dur={0.38} />
        <Box {...MODEL} sw={4} delay={0.26} dur={0.48} />
        <Arrow pts={[[MODEL.x + MODEL.w, Y], [R - 24, Y]]} w={4} delay={0.4} dur={0.38} />
        <Dot cx={L} cy={Y} r={12} color={c1 ? 'mute' : 'ink'} delay={0.06} />
        <Dot cx={R} cy={Y} r={12} color={c1 ? 'mute' : 'ink'} delay={0.45} />

        {/* Long run: search → reason → build, cut before the last step. */}
        <Arrow pts={[[631, LOOP_Y + 29], [700, LOOP_Y + 29]]} w={3} head={13} show={c1} delay={0.72} dur={0.24} />
        <Line x1={940} y1={LOOP_Y + 29} x2={978} y2={LOOP_Y + 29} w={3} show={c1} delay={0.88} dur={0.18} />
        <Path d={poly([[986, LOOP_Y + 50], [1006, LOOP_Y + 8]])} color="accent" w={6} show={c1} delay={1.04} dur={0.18} />
        <Path
          d={`M1300 ${LOOP_Y + 70} C1300 ${LOOP_Y + 116} 520 ${LOOP_Y + 116} 520 ${LOOP_Y + 70}`}
          color="rule"
          w={3}
          dash="10 9"
          cap="butt"
          show={c1}
          delay={1.18}
          dur={0.48}
        />
      </Ink>

      <Txt x={960} y={TOP - 32} align="center" size={52} color="accent" delay={0.9}>
        Expertise
      </Txt>
      <Txt x={L} y={512} align="center" size={44} color={c1 ? 'mute' : 'ink'} style={{ transition: 'color .4s' }} delay={0.1}>
        Poser la bonne question
      </Txt>
      <Txt x={960} y={450} align="center" size={48} delay={0.38}>
        Modèle
      </Txt>
      <Txt x={960} y={556} align="center" size={36} color="mute" delay={0.48}>
        accélère le trajet
      </Txt>
      <Txt x={R} y={512} align="center" size={44} color={c1 ? 'mute' : 'ink'} style={{ transition: 'color .4s' }} delay={0.45}>
        Vérifier la réponse
      </Txt>

      <Txt x={960} y={636} align="center" size={36} color="mute" show={c1} delay={0.22}>
        Aujourd’hui
      </Txt>
      <Txt x={960} y={680} align="center" size={48} color="accent" show={c1} delay={0.32}>
        Confiance à l’aveugle
      </Txt>
      <Txt x={960} y={784} align="center" size={36} color="mute" show={c1} delay={0.58}>
        À long terme
      </Txt>
      {WORDS.map(([w, x], i) => (
        <Txt key={w} x={x} y={LOOP_Y} align="center" size={44} color={i === 2 ? 'mute' : 'ink'} show={c1} delay={0.66 + i * 0.16}>
          {w}
        </Txt>
      ))}
    </>
  );
}
