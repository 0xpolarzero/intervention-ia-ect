// S21 · 3.2·a–b — fluency (a clean answer that draws itself at once) gives the
// feeling of having understood; friction (a line written by hand on a blank
// sheet) builds lasting learning (C0). Then the Wharton experiment as a strict
// table against the control group: the hint tutor gets a statistical label,
// never a bar that would suggest a demonstrated equality (C1).
import { Arrow, Ink, Line, Path, Scene, Txt, frameD, poly } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';

/* C0 ------------------------------------------------------------------- */
const L = 500;
const R = 1420;
const SHEET = { y: 390, w: 400, h: 180 };
const CLEAN = [
  [430, 330],
  [466, 300],
  [502, 324],
  [538, 210],
] as const;

// A hand-written line: slow, slightly irregular, stopping before the margin.
const hand = (y: number, x0: number, x1: number, seed: number) =>
  poly(
    Array.from({ length: 90 }, (_, i) => {
      const t = i / 89;
      const x = x0 + (x1 - x0) * t;
      const wob = 7 * Math.sin(t * 23 + seed) * Math.sin(t * 5.3 + seed * 2) + 3 * Math.sin(t * 61 + seed);
      return [x, y + wob] as [number, number];
    }),
  );
const HAND = [hand(440, 1256, 1584, 0.4), hand(500, 1256, 1430, 1.9)];

function Fluency() {
  return (
    <>
      <Ink>
        <Line x1={960} y1={300} x2={960} y2={800} color="rule" w={2} dur={0.42} />
        <Path d={frameD(L - SHEET.w / 2, SHEET.y, SHEET.w, SHEET.h)} color="rule" w={3} cap="butt" join="miter" delay={0.12} dur={0.35} />
        {CLEAN.map(([y, len], i) => (
          <Line key={y} x1={L - 164} y1={y} x2={L - 164 + len} y2={y} color="mute" w={8} delay={0.32 + i * 0.05} dur={0.16} />
        ))}
        <Arrow pts={[[L, 600], [L, 684]]} color="mute" w={3} delay={0.58} dur={0.24} />

        <Path d={frameD(R - SHEET.w / 2, SHEET.y, SHEET.w, SHEET.h)} color="rule" w={3} cap="butt" join="miter" delay={0.26} dur={0.35} />
        <Path d={HAND[0]} w={4} delay={0.72} dur={0.72} />
        <Path d={HAND[1]} w={4} delay={1.4} dur={0.48} />
        <Arrow pts={[[R, 600], [R, 684]]} color="accent" w={5} delay={1.76} dur={0.28} />
      </Ink>
      <Txt x={L} y={300} align="center" size={44} delay={0.06}>
        Fluidité · IA
      </Txt>
      <Txt x={L} y={712} align="center" size={44} color="mute" delay={0.72}>
        Impression d’avoir compris
      </Txt>
      <Txt x={R} y={300} align="center" size={44} delay={0.2}>
        Friction · Feuille blanche
      </Txt>
      <Txt x={R} y={712} align="center" size={44} color="accent" delay={1.95}>
        Apprentissage durable
      </Txt>
    </>
  );
}

/* C1 ------------------------------------------------------------------- */
const COL = [920, 1450];
const ROW1 = 592;
const ROW2 = 772;

function Wharton() {
  return (
    <>
      <Ink>
        <Line x1={200} y1={500} x2={1720} y2={500} color="rule" w={2} delay={0.18} dur={0.45} />
        <Line x1={200} y1={684} x2={1720} y2={684} color="rule" w={2} delay={0.24} dur={0.45} />
        <Arrow pts={[[COL[0] + 170, ROW1], [COL[1] - 180, ROW1]]} color="mute" w={3} delay={0.75} dur={0.35} />
        {/* the training cell of the tutor is left neutral on purpose */}
        <Line x1={COL[0] - 30} y1={ROW2} x2={COL[0] + 30} y2={ROW2} color="rule" w={4} delay={1.12} dur={0.22} />
      </Ink>
      <Txt x={960} y={276} align="center" size={40} delay={0.04}>
        Wharton · Mathématiques · ~1&#8239;000 lycéens
      </Txt>
      <Txt x={960} y={332} align="center" size={34} color="mute" delay={0.1}>
        Comparé au groupe témoin sans IA
      </Txt>
      <Txt x={COL[0]} y={430} align="center" size={40} color="mute" delay={0.18}>
        Entraînement avec IA
      </Txt>
      <Txt x={COL[1]} y={430} align="center" size={40} color="mute" delay={0.24}>
        Examen sans IA
      </Txt>

      <Txt x={200} y={ROW1 - 30} size={48} delay={0.38}>
        Chat libre
      </Txt>
      <Txt x={COL[0]} y={ROW1 - 52} align="center" size={104} className="num" delay={0.52}>
        +48<span className="u">&#8239;%</span>
      </Txt>
      <Txt x={COL[1]} y={ROW1 - 52} align="center" size={104} className="num" color="accent" delay={0.96}>
        −17<span className="u">&#8239;%</span>
      </Txt>

      <Txt x={200} y={ROW2 - 30} size={48} delay={1.12}>
        Tuteur à indices
      </Txt>
      <Txt x={COL[1]} y={ROW2 - 50} align="center" size={44} delay={1.32}>
        Aucun écart significatif
      </Txt>
      <Txt x={COL[1]} y={ROW2 + 8} align="center" size={34} color="mute" delay={1.42}>
        ni gain ni perte démontrés
      </Txt>
    </>
  );
}

export function S21({ step }: SlideProps) {
  return (
    <Scene activeKey={step === 0 ? 'fluency' : 'wharton'}>
      {step === 0 ? <Fluency /> : <Wharton />}
    </Scene>
  );
}
