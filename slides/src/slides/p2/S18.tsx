// S18 · 2.4·c–d — Oxford, written medical scenarios: three independent
// measures, never a funnel. A hairline separates the protocols (doctors'
// written cases | volunteers in chat). Solid copper is a measured value; an
// outlined band on pale copper is an interval or an open bound. C0 shows the
// first two rings, C1 the third and the two places where the loop breaks.
// Layout of explore2/opus-light/01-oxford, lifted 12 px to leave room for the reminder.
import { Arc, BandArc, Circle, Ink, Line, Path, Txt, onCircle, poly } from '../../engine/primitives';
import type { ReactNode } from 'react';
import type { SlideProps } from '../../engine/types';

const R = 162;
const CY = 406;
const W = 18;
const COLS = [330, 975, 1605] as const;
const NUM_Y = 652;
const LAB_Y = NUM_Y + 112 + 24;

/** The ceiling of "< 34,5 %": a crisp ink tick across the ring. */
const CEIL = poly([onCircle(COLS[2], CY, R - 26, 0.345), onCircle(COLS[2], CY, R + 26, 0.345)]);

function Measure({ x, show, delay, num, children }: { x: number; show: boolean; delay: number; num: ReactNode; children: ReactNode }) {
  return (
    <>
      <Txt x={x} y={NUM_Y} align="center" size={112} className="num" show={show} delay={delay}>
        {num}
      </Txt>
      <Txt x={x} y={LAB_Y} align="center" size={40} lh={1.24} show={show} delay={delay + 0.15}>
        {children}
      </Txt>
    </>
  );
}

export function S18({ step }: SlideProps) {
  const c1 = step >= 1;
  const pct = <span className="u">&#8239;%</span>;
  return (
    <>
      <Ink>
        <Line x1={660} y1={CY - 128} x2={660} y2={CY + 512} color="rule" w={2} delay={0.06} dur={0.55} />

        <Circle cx={COLS[0]} cy={CY} r={R} color="rule" w={3} delay={0.1} dur={0.6} />
        <Arc cx={COLS[0]} cy={CY} r={R} to={0.949} color="accent" w={W} delay={0.28} dur={0.85} />

        <Circle cx={COLS[1]} cy={CY} r={R} color="rule" w={3} delay={0.35} dur={0.6} />
        <Arc cx={COLS[1]} cy={CY} r={R} to={0.657} color="accent" w={W} delay={0.62} dur={0.72} />
        <BandArc cx={COLS[1]} cy={CY} r={R} from={0.657} to={0.732} w={W} delay={1.28} dur={0.25} />

        <Circle cx={COLS[2]} cy={CY} r={R} color="rule" w={3} show={c1} delay={0.06} dur={0.55} />
        <BandArc cx={COLS[2]} cy={CY} r={R} from={0} to={0.345} w={W} show={c1} delay={0.32} dur={0.62} />
        <Path d={CEIL} w={4} cap="butt" show={c1} delay={0.94} dur={0.2} />
      </Ink>

      <Measure x={COLS[0]} show delay={0.65} num={<>94,9{pct}</>}>
        Le modèle seul,
        <br />
        sur les cas rédigés
        <br />
        par des médecins
      </Measure>
      <Measure x={COLS[1]} show delay={1.02} num={<>65,7–73,2{pct}</>}>
        Piste citée par le modèle
        <br />
        en chat avec des volontaires,
        <br />
        selon le modèle utilisé
      </Measure>
      <Measure x={COLS[2]} show={c1} delay={0.72} num={<>&lt;&#8239;34,5{pct}</>}>
        Retenue par les volontaires
        <br />
        dans leur réponse finale
        <br />
        <span style={{ color: 'var(--accent)' }}>Le groupe témoin fait mieux.</span>
      </Measure>

      <Txt x={960} y={976} align="center" size={34} color="mute" show={c1} delay={1.22}>
        Cadrer en entrée · Trier en sortie
      </Txt>
    </>
  );
}
