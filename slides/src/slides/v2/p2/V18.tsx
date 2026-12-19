// V18 · 2.4·a–c — the model only speeds up the way between asking the
// question and checking the answer; a copper bracket underneath, Vos bases,
// holds both ends (C0). Without them, two traps: blind trust now (C1), and
// bases never built in the long run (C2).
import { Arrow, Box, Dot, Ink, Line, Path, Txt, poly } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';
import { Down } from './kit';

const Y = 440;
const L = 300;
const R = 1620;
const MODEL = { x: 810, y: 380, w: 300, h: 120 };
const BR = 610;
/** Half the opening left in the bracket for its label. */
const GAP = 160;
const LOW = 720;
const LX = 520;
const RX = 1400;

export function V18({ step }: SlideProps) {
  const c1 = step >= 1;
  const c2 = step >= 2;
  return (
    <>
      <Ink>
        <Arrow pts={[[L + 22, Y], [MODEL.x - 12, Y]]} w={4} delay={0.12} dur={0.38} />
        <Box {...MODEL} sw={4} delay={0.26} dur={0.48} />
        <Arrow pts={[[MODEL.x + MODEL.w, Y], [R - 24, Y]]} w={4} delay={0.4} dur={0.38} />
        <Dot cx={L} cy={Y} r={12} color="ink" delay={0.06} />
        <Dot cx={R} cy={Y} r={12} color="ink" delay={0.45} />
        {/* The copper bracket underneath, holding both ends. */}
        <Path d={poly([[L, Y + 18], [L, BR], [960 - GAP, BR]])} color="accent" w={8} cap="butt" join="miter" delay={0.7} dur={0.5} />
        <Path d={poly([[R, Y + 18], [R, BR], [960 + GAP, BR]])} color="accent" w={8} cap="butt" join="miter" delay={0.7} dur={0.5} />

        <Line x1={960} y1={LOW} x2={960} y2={980} color="rule" w={2} show={c1} delay={0.04} dur={0.45} />
      </Ink>

      <Txt x={L} y={345} align="center" size={44} delay={0.1}>
        Poser la question
      </Txt>
      <Txt x={960} y={410} align="center" size={48} delay={0.38}>
        Modèle
      </Txt>
      <Txt x={960} y={514} align="center" size={36} color="mute" delay={0.5}>
        accélère
      </Txt>
      <Txt x={R} y={345} align="center" size={44} delay={0.45}>
        Vérifier la réponse
      </Txt>
      <Txt x={960} y={BR - 32} align="center" size={52} color="accent" delay={1.1}>
        Vos bases
      </Txt>

      {/* Trap 1: now. */}
      <Txt x={LX} y={LOW} align="center" size={48} show={c1} delay={0.15}>
        1 · Immédiat
      </Txt>
      <Txt x={LX} y={LOW + 76} align="center" size={40} show={c1} delay={0.3}>
        On ne repère pas les alertes
      </Txt>
      <Down x={LX} y1={LOW + 136} y2={LOW + 184} show={c1} delay={0.45} />
      <Txt x={LX} y={LOW + 196} align="center" size={48} color="accent" show={c1} delay={0.6}>
        Confiance à l’aveugle
      </Txt>

      {/* Trap 2: the long run. */}
      <Txt x={RX} y={LOW} align="center" size={48} show={c2} delay={0.15}>
        2 · À long terme
      </Txt>
      <Txt x={RX} y={LOW + 76} align="center" size={38} show={c2} delay={0.3}>
        On délègue la recherche et le raisonnement
      </Txt>
      <Down x={RX} y1={LOW + 136} y2={LOW + 184} show={c2} delay={0.45} />
      <Txt x={RX} y={LOW + 196} align="center" size={48} color="accent" show={c2} delay={0.6}>
        On ne construit jamais ces bases
      </Txt>
    </>
  );
}
