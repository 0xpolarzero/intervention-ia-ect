// V19 · 2.4·d–e — Oxford (Nature Medicine, 2026), written medical scenarios:
// three independent measures, never a funnel. Solid copper is a measured
// value; an outlined band on pale copper is an interval or an open bound.
// C0: the model alone, then the lead cited in chat with volunteers.
// C1: what volunteers keep in their final answer, below the control group,
// plus a direct visual callback to V18's bracket schema breaking at both ends.
import type { ReactNode } from 'react';
import { Arc, Arrow, BandArc, Box, Circle, Dot, Dotted, Ink, Line, Path, Txt, onCircle, poly } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';

const R = 144;
const CY = 394;
const W = 17;
const COLS = [345, 975, 1590] as const;
const NUM_Y = CY + 174;
const LAB_Y = NUM_Y + 126;

/** Mini callback to V18's [ask] -> [Model] -> [check] schema, broken at both ends. */
const EY = 900;
const EL = 560;
const ER = 1360;
const EMOD = { x: 846, y: EY - 34, w: 228, h: 68 };
const EBR = 990;
const EGAP = 290;

/** The ceiling of "< 34,5 %": a crisp ink tick across the ring. */
const CEIL = poly([onCircle(COLS[2], CY, R - 24, 0.345), onCircle(COLS[2], CY, R + 24, 0.345)]);

function Measure({ x, show, delay, num, children }: { x: number; show: boolean; delay: number; num: ReactNode; children: ReactNode }) {
  return (
    <>
      <Txt x={x} y={NUM_Y} align="center" size={102} className="num" show={show} delay={delay}>
        {num}
      </Txt>
      <Txt x={x} y={LAB_Y} align="center" size={36} lh={1.24} show={show} delay={delay + 0.15}>
        {children}
      </Txt>
    </>
  );
}

export function V19({ step }: SlideProps) {
  const c1 = step >= 1;
  const pct = <span className="u">&#8239;%</span>;
  return (
    <>
      <Ink>
        <Line x1={660} y1={CY - 122} x2={660} y2={786} color="rule" w={2} delay={0.06} dur={0.55} />

        <Circle cx={COLS[0]} cy={CY} r={R} color="rule" w={3} delay={0.1} dur={0.6} />
        <Arc cx={COLS[0]} cy={CY} r={R} to={0.949} color="accent" w={W} delay={0.28} dur={0.85} />

        <Circle cx={COLS[1]} cy={CY} r={R} color="rule" w={3} delay={0.35} dur={0.6} />
        <Arc cx={COLS[1]} cy={CY} r={R} to={0.657} color="accent" w={W} delay={0.62} dur={0.72} />
        <BandArc cx={COLS[1]} cy={CY} r={R} from={0.657} to={0.732} w={W} delay={1.28} dur={0.25} />

        <Circle cx={COLS[2]} cy={CY} r={R} color="rule" w={3} show={c1} delay={0.06} dur={0.55} />
        <BandArc cx={COLS[2]} cy={CY} r={R} from={0} to={0.345} w={W} show={c1} delay={0.32} dur={0.62} />
        <Path d={CEIL} w={4} cap="butt" show={c1} delay={0.94} dur={0.2} />

        {/* V18 visual echo underneath: same pipeline, dotted copper bracket breaking at both ends. */}
        <Line x1={140} y1={826} x2={1780} y2={826} color="rule" w={2} show={c1} delay={0.98} dur={0.42} />
        <Arrow pts={[[EL + 20, EY], [EMOD.x - 10, EY]]} w={3} head={13} show={c1} delay={1.08} dur={0.3} />
        <Box {...EMOD} sw={3} show={c1} delay={1.14} dur={0.34} />
        <Arrow pts={[[EMOD.x + EMOD.w, EY], [ER - 22, EY]]} w={3} head={13} show={c1} delay={1.22} dur={0.3} />
        <Dot cx={EL} cy={EY} r={10} color="accent" show={c1} delay={1.04} />
        <Dot cx={ER} cy={EY} r={10} color="accent" show={c1} delay={1.32} />
        <Dotted d={poly([[EL, EY + 16], [EL, EBR], [960 - EGAP, EBR]])} color="accent" w={5} gap={14} show={c1} delay={1.38} dur={0.42} />
        <Dotted d={poly([[ER, EY + 16], [ER, EBR], [960 + EGAP, EBR]])} color="accent" w={5} gap={14} show={c1} delay={1.38} dur={0.42} />
      </Ink>

      <Measure x={COLS[0]} show delay={0.65} num={<>94,9{pct}</>}>
        Modèle seul
        <br />
        <span style={{ color: 'var(--mute)' }}>cas rédigés par des médecins</span>
      </Measure>
      <Measure x={COLS[1]} show delay={1.02} num={<>66–73{pct}</>}>
        Piste citée en chat
        <br />
        <span style={{ color: 'var(--mute)' }}>avec des volontaires</span>
      </Measure>
      <Measure x={COLS[2]} show={c1} delay={0.72} num={<>&lt;&#8239;34,5{pct}</>}>
        Retenue en réponse finale
        <br />
        <span style={{ color: 'var(--accent)' }}>Le groupe témoin fait mieux</span>
      </Measure>

      {/* V18 echo labels */}
      <Txt x={EL - 28} y={EY - 24} align="right" size={36} color="accent" show={c1} delay={1.1}>
        Mal cadré en entrée
      </Txt>
      <Txt x={960} y={EY - 23} align="center" size={38} show={c1} delay={1.22}>
        Modèle
      </Txt>
      <Txt x={ER + 28} y={EY - 24} size={36} color="accent" show={c1} delay={1.36}>
        Mal trié en sortie
      </Txt>
      <Txt x={960} y={EBR - 22} align="center" size={34} color="mute" show={c1} delay={1.52}>
        la boucle casse aux deux bouts
      </Txt>
    </>
  );
}
