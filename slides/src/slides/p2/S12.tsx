// S12 · 2.1·c–e — the H3 clip: text is produced far faster than it can be read,
// and verification lags further behind (C0). Where a machine can check, code
// and maths, many tries go through an automatic filter and only valid ones
// pass (C1). Even then, every step can be proven valid from a badly posed
// statement (C2).
import { useCallback, useState } from 'react';
import { HeroVideo } from '../../engine/HeroVideo';
import { useMo } from '../../engine/motion';
import { Brace, Dot, Ink, Line, Path, Scene, Txt, frameD, poly } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';

/* ------------------------------------------------------------- C1 -- */

const ROWS = [
  ['Code', 'Tests automatiques', 430],
  ['Maths', 'Preuve formelle', 774],
] as const;
const ORIGIN = 590;
const BAR = 1060;
const END = 1450;
const FAN = [-84, -42, 0, 42, 84];
/** The one try that passes the filter. */
const PASS = 2;

function Filters() {
  return (
    <>
      <Ink>
        {ROWS.map(([, , y], r) => {
          const at = 0.08 + r * 0.34;
          return (
            <g key={y}>
              <Dot cx={ORIGIN} cy={y} r={9} color="ink" delay={at} />
              {FAN.map((dy, i) => (
                <Path
                  key={dy}
                  d={`M${ORIGIN + 12} ${y} C${ORIGIN + 200} ${y} ${BAR - 260} ${y + dy} ${BAR - 10} ${y + dy}`}
                  color={i === PASS ? 'mute' : 'rule'}
                  w={3}
                  cap="butt"
                  delay={at + 0.1 + i * 0.04}
                  dur={0.48}
                />
              ))}
              <Line x1={BAR} y1={y - 106} x2={BAR} y2={y + 106} w={6} delay={at + 0.06} dur={0.36} />
              <Line x1={BAR + 3} y1={y} x2={END} y2={y} color="accent" w={6} delay={at + 0.62} dur={0.36} />
              <Dot cx={END} cy={y} r={11} color="accent" delay={at + 0.94} />
            </g>
          );
        })}
      </Ink>
      <Txt x={735} y={316} align="center" size={34} color="mute" delay={0.18}>
        Essais IA
      </Txt>
      <Txt x={END + 28} y={ROWS[0][2] - 24} size={36} color="accent" delay={1.0}>
        Validé
      </Txt>
      {ROWS.map(([field, filter, y], r) => (
        <div key={field}>
          <Txt x={ORIGIN - 34} y={y - 30} align="right" size={48} delay={0.08 + r * 0.34}>
            {field}
          </Txt>
          <Txt x={BAR} y={y - 176} align="center" size={44} delay={0.18 + r * 0.34}>
            {filter}
          </Txt>
        </div>
      ))}
      <Txt x={960} y={930} align="center" size={36} color="mute" delay={1.32}>
        Les pistes ratées sont écartées sans relecture humaine
      </Txt>
    </>
  );
}

/* ------------------------------------------------------------- C2 -- */

const DOC = { x: 720, y: 340, w: 480, h: 480 };
const HEAD_Y = 396;
const STEPS = [496, 556, 616, 676, 736];
const STEP_LEN = [260, 300, 236, 282, 214];

function Proof() {
  const head = poly([[DOC.x + 40, HEAD_Y], [DOC.x + 360, HEAD_Y]]);
  return (
    <>
      <Ink>
        <Path d={frameD(DOC.x, DOC.y, DOC.w, DOC.h)} w={4} join="miter" delay={0.06} dur={0.55} />
        <Path d={head} w={10} cap="butt" delay={0.28} dur={0.32} />
        <Line x1={DOC.x + 40} y1={HEAD_Y + 48} x2={DOC.x + DOC.w - 40} y2={HEAD_Y + 48} color="rule" w={2} delay={0.38} dur={0.28} />
        {STEPS.map((y, i) => (
          <g key={y}>
            <Line x1={DOC.x + 40} y1={y} x2={DOC.x + 40 + STEP_LEN[i]} y2={y} w={6} delay={0.46 + i * 0.08} dur={0.22} />
            <Path d={poly([[DOC.x + 404, y], [DOC.x + 416, y + 12], [DOC.x + 440, y - 15]])} w={5} join="miter" delay={0.62 + i * 0.08} dur={0.18} />
          </g>
        ))}
        <Brace x1={DOC.x + DOC.w + 30} y1={STEPS[4] + 22} x2={DOC.x + DOC.w + 30} y2={STEPS[0] - 22} w={4} depth={30} delay={1.06} dur={0.38} />
        {/* Last: the statement itself turns copper. */}
        <Path d={head} color="accent" w={10} cap="butt" delay={1.48} dur={0.42} />
      </Ink>
      <Txt x={DOC.x + DOC.w + 84} y={(STEPS[0] + STEPS[4]) / 2 - 30} size={48} delay={1.24}>
        Preuve valide
      </Txt>
      <Txt x={DOC.x - 40} y={HEAD_Y - 30} align="right" size={48} color="accent" delay={1.62}>
        Énoncé mal posé
      </Txt>
    </>
  );
}

export function S12({ step }: SlideProps) {
  const mo = useMo();
  const [clipDone, setClipDone] = useState(false);
  const onFinal = useCallback(() => setClipDone(true), []);
  return (
    <Scene activeKey={step}>
      {step === 0 ? (
        <>
          <HeroVideo id="H3" play={mo.fwd && step === 0} onFinal={onFinal} />
          <Txt x={960} y={904} align="center" size={48} show={clipDone || !mo.fwd} delay={0.08}>
            Gain net si vérifier coûte moins cher que produire
          </Txt>
        </>
      ) : step === 1 ? (
        <Filters />
      ) : (
        <Proof />
      )}
    </Scene>
  );
}
