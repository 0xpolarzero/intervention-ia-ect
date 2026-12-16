// S15 · 2.3·a–c — the three-step loop: three points on one circle joined by
// three plain arcs, the active step in copper. Guide: four inputs converge
// into one instruction (C0), then the model asks the questions (C1, reverse
// interview). Spot: two alert signals checked against the real pieces (C2).
import { motion } from 'motion/react';
import { C } from '../../theme/tokens';
import { GLIDE, INSTANT, useMo } from '../../engine/motion';
import { Arc, Arrow, Dot, Ink, Line, Path, Scene, Txt, frameD, headD, onCircle } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';

/* ----------------------------------------------------------- Loop -- */

const LOOP = { cx: 470, cy: 600, r: 190 };
/** Clockwise from the top: Guider, Repérer, Recommencer. */
const VERTS = [0, 1 / 3, 2 / 3].map((t) => onCircle(LOOP.cx, LOOP.cy, LOOP.r, t));
const STEPS = [
  ['1. Guider', LOOP.cx, 326],
  ['2. Repérer', VERTS[1][0] + 28, 808],
  ['3. Recommencer', VERTS[2][0] - 28, 808],
] as const;
const GAP = 0.055;

function Loop({ active }: { active: number }) {
  const mo = useMo();
  const [ax, ay] = VERTS[active];
  return (
    <>
      <Ink>
        {[0, 1, 2].map((k) => {
          const t0 = k / 3 + GAP;
          const t1 = (k + 1) / 3 - GAP;
          const tip = onCircle(LOOP.cx, LOOP.cy, LOOP.r, t1);
          return (
            <g key={k}>
              <Arc {...LOOP} from={t0} to={t1} color="rule" w={4} delay={0.08 + k * 0.14} dur={0.36} />
              <Path d={headD(tip, 2 * Math.PI * t1, 15)} color="rule" w={4} join="miter" delay={0.34 + k * 0.14} dur={0.12} />
            </g>
          );
        })}
        {VERTS.map(([x, y], k) => (
          <Dot key={k} cx={x} cy={y} r={11} color="ink" delay={0.04 + k * 0.14} />
        ))}
        {/* Single copper focus disc gliding smoothly from active step to active step. */}
        <motion.circle
          r={17}
          fill={C.accent}
          initial={mo.fwd ? { cx: ax, cy: ay, opacity: 0 } : false}
          animate={{ cx: ax, cy: ay, opacity: 1 }}
          transition={mo.fwd ? { cx: GLIDE, cy: GLIDE, opacity: { duration: 0.25, delay: 0.12 } } : INSTANT}
        />
      </Ink>
      {STEPS.map(([label, x, y], k) => (
        <Txt key={label} x={x} y={y} align="center" size={44} color={active === k ? 'accent' : 'ink'} style={{ transition: 'color .35s' }} delay={0.08 + k * 0.14}>
          {label}
        </Txt>
      ))}
    </>
  );
}

/* ------------------------------------------------- C0 · Consigne -- */

const INPUTS = [
  ['Objectif', 380],
  ['Contraintes', 480],
  ['Critères', 580],
  ['Sources', 680],
] as const;
const SHEET = { x: 1470, y: 420, w: 230, h: 220 };
const JOIN = { x: SHEET.x - 14, y: SHEET.y + SHEET.h / 2 };

function Instruction() {
  return (
    <>
      <Ink>
        {INPUTS.map(([, y], i) => (
          <Path
            key={y}
            d={`M1222 ${y} C1340 ${y} 1340 ${JOIN.y} ${JOIN.x} ${JOIN.y}`}
            color="mute"
            w={3}
            cap="butt"
            delay={0.4 + i * 0.08}
            dur={0.42}
          />
        ))}
        <Path d={frameD(SHEET.x, SHEET.y, SHEET.w, SHEET.h)} w={4} join="miter" delay={0.22} dur={0.5} />
        {[0, 1, 2, 3].map((i) => (
          <Line
            key={i}
            x1={SHEET.x + 30}
            y1={SHEET.y + 52 + i * 40}
            x2={SHEET.x + 30 + [160, 140, 170, 110][i]}
            y2={SHEET.y + 52 + i * 40}
            w={6}
            delay={0.76 + i * 0.08}
            dur={0.22}
          />
        ))}
      </Ink>
      {INPUTS.map(([label, y], i) => (
        <Txt key={label} x={1200} y={y - 28} align="right" size={44} delay={0.28 + i * 0.08}>
          {label}
        </Txt>
      ))}
      <Txt x={SHEET.x + SHEET.w / 2} y={SHEET.y + SHEET.h + 22} align="center" size={48} delay={0.9}>
        Consigne
      </Txt>
    </>
  );
}

/* ------------------------------------------- C1 · Interview inversée -- */

const NODE_Y = 452;
const YOU = 1040;
const MODEL = 1660;

function Reverse() {
  const mo = useMo();
  // The usual direction (you → model) draws briefly, then gives way to its copper reverse.
  const usual = `M${YOU + 74} ${NODE_Y} L${MODEL - 104} ${NODE_Y}`;
  return (
    <>
      <Ink>
        <motion.path
          d={usual}
          fill="none"
          stroke={C.mute}
          strokeWidth={4}
          initial={mo.fwd ? { pathLength: 0, opacity: 1 } : false}
          animate={{ pathLength: 1, opacity: 0 }}
          transition={mo.fwd ? { pathLength: { duration: 0.42, delay: 0.16 }, opacity: { duration: 0.22, delay: 0.68 } } : INSTANT}
        />
        <Arrow pts={[[MODEL - 104, NODE_Y], [YOU + 74, NODE_Y]]} color="accent" w={6} head={20} delay={0.78} dur={0.48} />
      </Ink>
      <Txt x={(YOU + MODEL) / 2} y={292} align="center" size={56} delay={0.05}>
        Interview inversée
      </Txt>
      <Txt x={YOU} y={NODE_Y - 30} align="center" size={48} delay={0.12}>
        Vous
      </Txt>
      <Txt x={MODEL} y={NODE_Y - 30} align="center" size={48} delay={0.12}>
        Modèle
      </Txt>
      <Txt x={(YOU + MODEL) / 2} y={560} align="center" size={42} w={880} lh={1.3} delay={1.08}>
        « Pose-moi les questions clés dont la réponse changerait vraiment ta sortie. »
      </Txt>
    </>
  );
}

/* ------------------------------------------------ C2 · Red flags -- */

const ALERTS = [
  ['Affirmatif sans source', 460],
  ['Accord trop facile', 560],
] as const;
const PIECES = [
  ['Référence', 440],
  ['Calcul', 520],
  ['Cours', 600],
] as const;

function Flags() {
  return (
    <>
      <Ink>
        {ALERTS.map(([, y], i) => (
          <Dot key={y} cx={912} cy={y} r={10} color="accent" delay={0.16 + i * 0.1} />
        ))}
        <Arrow pts={[[1392, 520], [1528, 520]]} w={4} delay={0.5} dur={0.32} />
        <Line x1={1554} y1={420} x2={1554} y2={620} color="rule" w={3} delay={0.62} dur={0.3} />
      </Ink>
      <Txt x={900} y={364} size={36} color="mute" delay={0.06}>
        Signaux d’alerte
      </Txt>
      {ALERTS.map(([label, y], i) => (
        <Txt key={label} x={936} y={y - 28} size={44} delay={0.16 + i * 0.1}>
          {label}
        </Txt>
      ))}
      <Txt x={1460} y={470} align="center" size={28} color="mute" delay={0.58}>
        Confronter
      </Txt>
      <Txt x={1580} y={364} size={36} color="mute" delay={0.62}>
        Pièces réelles
      </Txt>
      {PIECES.map(([label, y], i) => (
        <Txt key={label} x={1580} y={y - 28} size={44} delay={0.72 + i * 0.08}>
          {label}
        </Txt>
      ))}
    </>
  );
}

export function S15({ step }: SlideProps) {
  return (
    <>
      <Loop active={step >= 2 ? 1 : 0} />
      <Scene activeKey={step}>
        {step === 0 ? <Instruction /> : step === 1 ? <Reverse /> : <Flags />}
      </Scene>
    </>
  );
}

