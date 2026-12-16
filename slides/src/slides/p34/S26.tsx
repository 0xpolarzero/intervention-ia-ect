// S26 · 4.2·c–d — the title wraps, so the figure starts at y ≥ 300. The CGE
// share as a proportion bar whose whole length is labelled with its exact
// denominator (C0). Then the chain that turns beginners into experts able to
// check AI output; its first link thins and cracks in copper (C1).
import { motion } from 'motion/react';
import { Arrow, Brace, Dot, Ink, Line, Path, Scene, Txt, poly } from '../../engine/primitives';
import { DRAW, useMo } from '../../engine/motion';
import type { SlideProps } from '../../engine/types';
import { C } from '../../theme/tokens';

/* C0 ------------------------------------------------------------------- */
const BAR = { x: 260, y: 590, len: 1400, h: 48 };
const SHARE = 0.745;

function Insertion() {
  return (
    <>
      <Ink>
        <Line x1={BAR.x} y1={BAR.y} x2={BAR.x + BAR.len} y2={BAR.y} color="rule" w={BAR.h} delay={0.12} dur={0.5} />
        <Line x1={BAR.x} y1={BAR.y} x2={BAR.x + BAR.len * SHARE} y2={BAR.y} color="accent" w={BAR.h} delay={0.44} dur={0.65} />
        <Brace x1={BAR.x} y1={BAR.y + 44} x2={BAR.x + BAR.len} y2={BAR.y + 44} depth={30} color="ink" w={3} delay={0.86} dur={0.5} />
      </Ink>
      <Txt x={BAR.x} y={318} size={140} className="num" delay={0.56}>
        74,5<span className="u">&#8239;%</span>
      </Txt>
      <Txt x={BAR.x + 6} y={480} size={44} color="accent" delay={0.68}>
        En emploi en moins de 6 mois
      </Txt>
      <Txt x={BAR.x + BAR.len / 2} y={680} align="center" size={44} delay={1.08}>
        Diplômés d’écoles de management entrés sur le marché du travail
      </Txt>
      <Txt x={BAR.x + BAR.len / 2} y={760} align="center" size={34} color="mute" delay={1.22}>
        Recul non attribué à l’IA par la CGE (promo 2025)
      </Txt>
    </>
  );
}

/* C1 ------------------------------------------------------------------- */
const Y = 560;
const NODES = [
  { x: 320, label: 'Tâches de débutant' },
  { x: 780, label: 'Expérience' },
  { x: 1220, label: 'Expertise' },
  { x: 1640, label: 'Vérification de l’IA' },
];
const CRACK = 545;

/** The first link: drawn like the others, then it thins and turns copper. */
function ThinningLink() {
  const mo = useMo();
  const d = poly([[NODES[0].x + 26, Y], [NODES[1].x - 26, Y]]);
  return (
    <motion.path
      d={d}
      fill="none"
      strokeLinecap="butt"
      initial={mo.fwd ? { pathLength: 0, opacity: 0, strokeWidth: 8, stroke: C.ink } : false}
      animate={{ pathLength: 1, opacity: 1, strokeWidth: 3, stroke: C.accent }}
      transition={
        mo.fwd
          ? {
              pathLength: { ...DRAW, duration: 0.42, delay: 0.16 },
              opacity: { duration: 0.01, delay: 0.16 },
              strokeWidth: { duration: 0.55, delay: 1.05, ease: [0.22, 1, 0.36, 1] },
              stroke: { duration: 0.55, delay: 1.05 },
            }
          : { duration: 0 }
      }
    />
  );
}

function Chain() {
  return (
    <>
      <Ink>
        <ThinningLink />
        {/* the crack: a white cut across the thinned link, with jagged copper lips */}
        <Line x1={CRACK - 12} y1={Y} x2={CRACK + 12} y2={Y} color="paper" w={12} delay={1.48} dur={0.12} />
        <Path d={poly([[CRACK - 13, Y], [CRACK - 6, Y - 9], [CRACK - 10, Y - 16]])} color="accent" w={3} delay={1.54} dur={0.16} />
        <Path d={poly([[CRACK + 13, Y], [CRACK + 6, Y + 9], [CRACK + 10, Y + 16]])} color="accent" w={3} delay={1.54} dur={0.16} />
        <Arrow pts={[[NODES[1].x + 26, Y], [NODES[2].x - 26, Y]]} w={8} head={20} delay={0.44} dur={0.36} />
        <Arrow pts={[[NODES[2].x + 26, Y], [NODES[3].x - 26, Y]]} w={8} head={20} delay={0.72} dur={0.36} />
        {NODES.map((n, i) => (
          <Dot key={n.x} cx={n.x} cy={Y} r={13} color="ink" delay={0.1 + i * 0.28} />
        ))}
      </Ink>
      {NODES.map((n, i) => (
        <Txt key={n.x} x={n.x} y={Y + 44} align="center" size={44} delay={0.16 + i * 0.28}>
          {n.label}
        </Txt>
      ))}
      <Txt x={960} y={790} align="center" size={60} delay={1.74}>
        D’où viendra l’expertise demain&#8239;?
      </Txt>
    </>
  );
}

export function S26({ step }: SlideProps) {
  return (
    <Scene activeKey={step === 0 ? 'ins' : 'chain'}>
      {step === 0 ? <Insertion /> : <Chain />}
    </Scene>
  );
}
