// S27 · 4.3·a–b — the title wraps, so the figure starts at y ≥ 300. Two
// annual productivity forecasts drawn on one scale from one origin (C0):
// Acemoglu's range as an outlined band, Aghion & Bunel's median as a solid
// bar about ten times longer. Then France Travail's survey in its place (C1).
import { Arc, Box, Brace, Circle, Ink, Line, Scene, Txt } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';

/* C0 ------------------------------------------------------------------- */
const X0 = 340;
const PX = 1600; // px per percentage point of annual TFP growth
const BAR_W = 30;
const ROW_A = 488;
const ROW_B = 690;
const A_LO = 0.05 * PX;
const A_HI = 0.07 * PX;
const B = 0.68 * PX;

function Forecasts() {
  return (
    <>
      <Ink>
        <Line x1={X0} y1={ROW_A - 70} x2={X0} y2={ROW_B + 40} w={3} delay={0.1} dur={0.35} />
        <Line x1={X0} y1={ROW_A} x2={X0 + A_LO} y2={ROW_A} color="accent" w={BAR_W} delay={0.36} dur={0.28} />
        <Box x={X0 + A_LO} y={ROW_A - BAR_W / 2 + 1.5} w={A_HI - A_LO - 1.5} h={BAR_W - 3} color="accent" sw={3} fill="tint" delay={0.56} dur={0.28} />
        <Line x1={X0} y1={ROW_B} x2={X0 + B} y2={ROW_B} color="accent" w={BAR_W} delay={0.86} dur={0.68} />
        <Brace x1={X0} y1={ROW_B + 36} x2={X0 + B} y2={ROW_B + 36} depth={30} w={3} delay={1.42} dur={0.45} />
      </Ink>
      <Txt x={X0} y={312} size={36} color="mute" delay={0.04}>
        Gain annuel de productivité · PGF
      </Txt>
      <Txt x={X0 + 24} y={ROW_A - 86} size={40} delay={0.2}>
        Daron Acemoglu (Nobel 2024)
      </Txt>
      <Txt x={X0 + A_HI + 28} y={ROW_A - 30} size={48} className="num" delay={0.66}>
        ~0,05–0,07<span className="u">&#8239;% / an</span>
      </Txt>
      <Txt x={X0 + 24} y={ROW_B - 86} size={40} delay={0.72}>
        Philippe Aghion (Nobel 2025) &amp; Bunel
      </Txt>
      <Txt x={X0 + B + 28} y={ROW_B - 30} size={48} className="num" delay={1.34}>
        +0,68<span className="u">&#8239;pt / an</span>
      </Txt>
      <Txt x={X0 + B + 28} y={ROW_B + 26} size={34} color="mute" delay={1.42}>
        médiane
      </Txt>
      <Txt x={X0 + B / 2} y={ROW_B + 84} align="center" size={84} className="num" color="accent" delay={1.68}>
        ≈&#8239;×10
      </Txt>
    </>
  );
}

/* C1 ------------------------------------------------------------------- */
const RING = { cx: 560, cy: 620, r: 210 };

function Employers() {
  return (
    <>
      <Ink>
        <Circle {...RING} color="rule" w={3} delay={0.1} dur={0.5} />
        <Arc {...RING} to={0.59} color="accent" w={24} delay={0.34} dur={0.68} />
      </Ink>
      <Txt x={880} y={360} size={150} className="num" delay={0.56}>
        59<span className="u">&#8239;%</span>
      </Txt>
      <Txt x={886} y={548} size={44} lh={1.25} delay={0.74}>
        des employeurs interrogés anticipent
        <br />
        peu ou pas d’effet sur leur métier
        <br />
        principal à 5 ans
      </Txt>
      <Txt x={886} y={770} size={34} color="mute" delay={0.88}>
        France Travail · 2026
      </Txt>
    </>
  );
}

export function S27({ step }: SlideProps) {
  return (
    <Scene activeKey={step === 0 ? 'forecasts' : 'employers'}>
      {step === 0 ? <Forecasts /> : <Employers />}
    </Scene>
  );
}
