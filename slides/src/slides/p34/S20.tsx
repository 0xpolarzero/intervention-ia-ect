// S20 · 3.1·a–b — the work produced piles up far past a flat line, real
// understanding (C0); the same idea as a learning curve without graduation:
// the steep climb of the foundations, where prépa students are, against the
// expert's plateau (C1).
import { Arrow, Dot, Ink, Line, Path, Scene, Txt, poly } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';

/* C0 ------------------------------------------------------------------- */
const BASE = 800;
const LEVEL = 690;
const PILE_X = 600;
const OFFSETS = [0, 8, -4, 6, -6, 4, 0, -8, 6, -2, 8, -4, 2, -6, 6, 0, -4, 4, -2, 6, -6];
const SHEETS = OFFSETS.map((dx, i) => ({ y: BASE - 20 - i * 21, x: PILE_X + dx }));
const PILE_TOP = SHEETS[SHEETS.length - 1].y;

function Production() {
  return (
    <>
      <Ink>
        <Line x1={360} y1={BASE} x2={1560} y2={BASE} color="rule" w={3} dur={0.42} />
        {SHEETS.map((s, i) => (
          <Line key={i} x1={s.x} y1={s.y} x2={s.x + 360} y2={s.y} color="mute" w={8} delay={0.26 + i * 0.036} dur={0.18} />
        ))}
        {/* drawn over the pile: the level the pile keeps passing without moving */}
        <Line x1={360} y1={LEVEL} x2={1560} y2={LEVEL} w={5} delay={0.18} dur={0.6} />
      </Ink>
      <Txt x={PILE_X + 400} y={PILE_TOP - 26} size={44} delay={1.0}>
        Travail produit
      </Txt>
      <Txt x={1560} y={LEVEL - 66} align="right" size={44} delay={0.72}>
        Compréhension réelle
      </Txt>
      <Txt x={960} y={842} align="center" size={36} color="mute" delay={1.2}>
        Mon expérience · Un chercheur d’OpenAI
      </Txt>
    </>
  );
}

/* C1 ------------------------------------------------------------------- */
const O = { x: 380, y: 860 };
const AX = { x: 1600, y: 330 };
const RISE = 420;
// Diminishing returns: f(t) = (1 − e^(−5t)) / (1 − e^(−5)), no scale on either axis.
const curvePt = (t: number): [number, number] => [O.x + 40 + 1160 * t, O.y - 40 - RISE * ((1 - Math.exp(-5 * t)) / (1 - Math.exp(-5)))];
const curve = (t0: number, t1: number) => poly(Array.from({ length: 61 }, (_, i) => curvePt(t0 + ((t1 - t0) * i) / 60)));
const SPLIT = 0.24;
const EXPERT = curvePt(0.88);

function Curve() {
  return (
    <>
      <Ink>
        <Arrow pts={[[O.x, O.y], [O.x, AX.y]]} w={3} dur={0.42} head={16} />
        <Arrow pts={[[O.x, O.y], [AX.x, O.y]]} w={3} dur={0.55} head={16} />
        <Path d={curve(0, SPLIT)} color="accent" w={10} cap="butt" delay={0.42} dur={0.48} />
        <Path d={curve(SPLIT, 1)} color="mute" w={5} cap="butt" delay={0.86} dur={0.68} />
        <Dot cx={EXPERT[0]} cy={EXPERT[1]} r={9} color="ink" delay={1.45} />
      </Ink>
      <Txt x={O.x + 30} y={AX.y - 20} size={40} color="mute" delay={0.18}>
        Maîtrise
      </Txt>
      <Txt x={AX.x} y={O.y + 22} align="right" size={40} color="mute" delay={0.3}>
        Pratique
      </Txt>
      <Txt x={AX.x} y={AX.y - 34} align="right" size={34} color="mute" delay={0.3}>
        Schéma conceptuel
      </Txt>
      <Txt x={700} y={600} size={44} color="accent" delay={0.7}>
        Fondations en prépa
      </Txt>
      <Txt x={700} y={662} size={36} color="mute" delay={0.8}>
        BCE · Ecricome · Sans écran
      </Txt>
      <Txt x={EXPERT[0]} y={EXPERT[1] + 30} align="center" size={44} delay={1.52}>
        Expert
      </Txt>
    </>
  );
}

export function S20({ step }: SlideProps) {
  return (
    <Scene activeKey={step === 0 ? 'prod' : 'curve'}>
      {step === 0 ? <Production /> : <Curve />}
    </Scene>
  );
}
