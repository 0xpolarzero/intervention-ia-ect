// S13 · 2.2·a–b — an organic outline, your intention, holds a rigid rectangle,
// the written criteria; what overflows is the implicit constraints, and the
// gap between the two is what alignment manages (C0). The criteria then all
// pass while the implicit zone is missed, in copper; the figure moves aside
// for Goodhart's law (C1).
import { useId } from 'react';
import { motion } from 'motion/react';
import { REVEAL, HIDE, INSTANT, useMo } from '../../engine/motion';
import type { Pt } from '../../engine/geometry';
import { Arrow, Brace, Ink, Line, Path, Place, Txt, frameD, poly } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';

/** Size of the figure, in its own coordinates. */
const FW = 940;
const FH = 640;

/** Closed Catmull-Rom curve through the points, as cubic Béziers. */
function smoothClosed(pts: readonly Pt[]) {
  const n = pts.length;
  const p = (i: number) => pts[(i + n) % n];
  let d = `M${p(0)[0]} ${p(0)[1]}`;
  for (let i = 0; i < n; i++) {
    const [x0, y0] = p(i - 1);
    const [x1, y1] = p(i);
    const [x2, y2] = p(i + 1);
    const [x3, y3] = p(i + 2);
    const c1 = [x1 + (x2 - x0) / 6, y1 + (y2 - y0) / 6];
    const c2 = [x2 - (x3 - x1) / 6, y2 - (y3 - y1) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${x2} ${y2}`;
  }
  return d + ' Z';
}

const BLOB = smoothClosed([
  [470, 6],
  [790, 46],
  [930, 236],
  [826, 446],
  [500, 498],
  [160, 474],
  [10, 270],
  [136, 64],
]);
const RECT = { x: 130, y: 140, w: 360, h: 240 };
const ROWS = [236, 288, 340];
const ROW_LEN = [220, 186, 236];
/** Knock-out around the implicit-constraints label, so the hatching never runs under it. */
const LABEL = { cx: 712, y: 196, w: 300, h: 124 };
const HATCH = Array.from({ length: 52 }, (_, k) => poly([[k * 30 - 40, -10], [k * 30 - 560, 510]]));

function Figure({ c1 }: { c1: boolean }) {
  const mo = useMo();
  const mask = useId().replace(/:/g, '');
  return (
    <>
      <Ink w={FW} h={FH}>
        <defs>
          <mask id={mask} maskUnits="userSpaceOnUse" x={0} y={0} width={FW} height={FH}>
            <path d={BLOB} fill="#fff" />
            <rect x={RECT.x - 16} y={RECT.y - 16} width={RECT.w + 32} height={RECT.h + 32} fill="#000" />
            <rect x={285} y={32} width={370} height={68} fill="#000" />
            <rect x={LABEL.cx - LABEL.w / 2} y={LABEL.y - 8} width={LABEL.w} height={LABEL.h} fill="#000" />
          </mask>
        </defs>
        {/* C1: the zone the criteria never cover, hatched in copper. */}
        <motion.g
          mask={`url(#${mask})`}
          initial={mo.fwd ? { opacity: 0 } : false}
          animate={{ opacity: c1 ? 1 : 0 }}
          transition={mo.fwd ? (c1 ? { ...REVEAL, delay: 0.65, duration: 0.65 } : HIDE) : INSTANT}
        >
          {HATCH.map((d, k) => (
            <path key={k} d={d} stroke="var(--accent)" strokeWidth={3} fill="none" />
          ))}
        </motion.g>

        <Path d={BLOB} w={5} delay={0.08} dur={0.95} />
        <Path d={frameD(RECT.x, RECT.y, RECT.w, RECT.h)} w={5} join="miter" delay={0.55} dur={0.55} />
        {ROWS.map((y, i) => (
          <g key={y}>
            <Path d={frameD(RECT.x + 24, y - 13, 26, 26)} w={3} join="miter" delay={0.86 + i * 0.07} dur={0.22} />
            <Line x1={RECT.x + 70} y1={y} x2={RECT.x + 70 + ROW_LEN[i]} y2={y} w={6} delay={0.9 + i * 0.07} dur={0.25} />
            <Path d={poly([[RECT.x + 28, y], [RECT.x + 36, y + 9], [RECT.x + 54, y - 16]])} w={5} join="miter" show={c1} delay={0.28 + i * 0.12} dur={0.22} />
          </g>
        ))}

        {/* The gap between criteria and intention: dimension lines and brace. */}
        <Line x1={RECT.x + RECT.w} y1={RECT.y + RECT.h + 14} x2={RECT.x + RECT.w} y2={530} color="rule" w={2} delay={1.15} dur={0.26} />
        <Line x1={930} y1={250} x2={930} y2={530} color="rule" w={2} delay={1.15} dur={0.32} />
        <Brace x1={RECT.x + RECT.w} y1={548} x2={930} y2={548} w={4} depth={30} delay={1.34} dur={0.44} />
      </Ink>
      <Txt x={470} y={40} align="center" size={48} delay={0.36}>
        Votre intention
      </Txt>
      <Txt x={RECT.x + 24} y={RECT.y + 14} size={40} delay={0.72}>
        Critères écrits
      </Txt>
      <Txt x={LABEL.cx} y={LABEL.y} align="center" size={44} lh={1.22} color={c1 ? 'accent' : 'mute'} style={{ transition: 'color .45s' }} delay={1.04}>
        Contraintes
        <br />
        implicites
      </Txt>
      <Txt x={(RECT.x + RECT.w + 930) / 2} y={592} align="center" size={48} delay={1.58}>
        Alignement
      </Txt>
    </>
  );
}

const GX = 1220;
const CHAIN = [
  ['Mesure', 'ink', 448],
  ['Objectif', 'ink', 566],
  ['Cesse d’être une bonne mesure', 'accent', 684],
] as const;

export function S13({ step }: SlideProps) {
  const c1 = step >= 1;
  return (
    <>
      <Place x={c1 ? 120 : (1920 - FW) / 2} y={318}>
        <Figure c1={c1} />
      </Place>
      <Ink>
        {[0, 1].map((i) => (
          <Arrow key={i} pts={[[GX + 22, CHAIN[i][2] + 66], [GX + 22, CHAIN[i + 1][2] - 8]]} w={3} head={13} show={c1} delay={0.76 + i * 0.22} dur={0.25} />
        ))}
      </Ink>
      <Txt x={GX} y={336} size={52} show={c1} delay={0.52}>
        Loi de Goodhart
      </Txt>
      {CHAIN.map(([label, color, y], i) => (
        <Txt key={label} x={GX} y={y} size={44} color={color} show={c1} delay={0.64 + i * 0.22}>
          {label}
        </Txt>
      ))}
    </>
  );
}
