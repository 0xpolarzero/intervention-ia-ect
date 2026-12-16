// S11 · 2.1·a–b — two answers that look the same: one rests on a direct
// source, the other on several sources to cross (C0). A jagged frontier then
// runs between them, reliable on one side, likely errors on the other, a
// conceptual sketch with no axis; hence the question to ask before starting,
// and the produce → check → fix loop (C1).
import { Arrow, Dotted, Ink, Line, Path, Txt, frameD, poly } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';

const DOC_Y = 380;
const DOC = { w: 260, h: 200 };
const DOCS = [560, 1100] as const;
const MID = DOC_Y + DOC.h / 2;
const LINES = [
  [44, 190],
  [82, 170],
  [120, 200],
  [158, 130],
] as const;
const SOURCE = { x: 290, y: MID - 60, w: 110, h: 120 };
const CROSS = [MID - 92, MID, MID + 92].map((cy) => ({ x: 1520, y: cy - 28, w: 80, h: 56 }));

/** Irregular saw-teeth: reliable just here, blind just beside. */
const FRONTIER = poly([
  [958, 266],
  [1012, 306],
  [946, 356],
  [976, 378],
  [904, 436],
  [1006, 484],
  [952, 508],
  [1020, 566],
  [914, 622],
  [990, 660],
  [944, 700],
]);

function Answer({ x, delay }: { x: number; delay: number }) {
  return (
    <>
      <Path d={frameD(x, DOC_Y, DOC.w, DOC.h)} w={4} join="miter" delay={delay} dur={0.7} />
      {LINES.map(([dy, len], i) => (
        <Line key={dy} x1={x + 32} y1={DOC_Y + dy} x2={x + 32 + len} y2={DOC_Y + dy} w={6} delay={delay + 0.3 + i * 0.06} dur={0.3} />
      ))}
    </>
  );
}

const LOOP_Y = 876;
const LOOP = [
  ['Produire', 700],
  ['Vérifier', 960],
  ['Corriger', 1220],
] as const;

export function S11({ step }: SlideProps) {
  const c1 = step >= 1;
  return (
    <>
      <Ink>
        <Answer x={DOCS[0]} delay={0.08} />
        <Answer x={DOCS[1]} delay={0.2} />

        {/* A: one direct source, solidly linked. */}
        <Path d={frameD(SOURCE.x, SOURCE.y, SOURCE.w, SOURCE.h)} w={3} join="miter" delay={0.55} dur={0.4} />
        {[30, 60, 90].map((dy, i) => (
          <Line key={dy} x1={SOURCE.x + 20} y1={SOURCE.y + dy} x2={SOURCE.x + 20 + [70, 56, 74][i]} y2={SOURCE.y + dy} color="mute" w={4} delay={0.7 + i * 0.04} dur={0.18} />
        ))}
        <Arrow pts={[[SOURCE.x + SOURCE.w + 12, MID], [DOCS[0] - 12, MID]]} w={3} head={14} delay={0.82} dur={0.35} />

        {/* B: several sources to cross, none directly holding it. */}
        {CROSS.map((s, i) => (
          <g key={s.y}>
            <Dotted d={poly([[DOCS[1] + DOC.w + 12, MID], [s.x - 12, s.y + s.h / 2]])} color="mute" w={4} gap={12} delay={0.95 + i * 0.07} dur={0.32} />
            <Dotted d={frameD(s.x, s.y, s.w, s.h)} color="mute" w={4} gap={12} delay={1.08 + i * 0.07} dur={0.38} />
          </g>
        ))}

        {/* C1: the frontier. */}
        <Path d={FRONTIER} w={5} join="miter" show={c1} delay={0.08} dur={0.7} />

        {/* The loop: produce → check → fix, and back. */}
        {[0, 1].map((i) => (
          <Arrow key={i} pts={[[LOOP[i][1] + 98, LOOP_Y + 25], [LOOP[i + 1][1] - 94, LOOP_Y + 25]]} color="mute" w={3} head={12} show={c1} delay={1.05 + i * 0.14} dur={0.24} />
        ))}
        <Arrow
          d={`M${LOOP[2][1]} ${LOOP_Y + 60} C${LOOP[2][1]} ${LOOP_Y + 100} ${LOOP[0][1]} ${LOOP_Y + 100} ${LOOP[0][1]} ${LOOP_Y + 62}`}
          end={{ x: LOOP[0][1], y: LOOP_Y + 62, angle: -Math.PI / 2 }}
          color="mute"
          w={3}
          head={12}
          show={c1}
          delay={1.36}
          dur={0.42}
        />
      </Ink>

      <Txt x={SOURCE.x + SOURCE.w / 2} y={SOURCE.y + SOURCE.h + 22} align="center" size={36} color="mute" delay={0.78}>
        Source directe
      </Txt>
      <Txt x={1560} y={CROSS[2].y + CROSS[2].h + 22} align="center" size={36} color="mute" delay={1.2}>
        Sources à croiser
      </Txt>

      <Txt x={DOCS[0] + DOC.w / 2} y={256} align="center" size={48} show={c1} delay={0.42}>
        Zone fiable
      </Txt>
      <Txt x={1400} y={256} align="center" size={48} show={c1} delay={0.56}>
        Hors frontière · <span style={{ color: 'var(--accent)' }}>erreurs probables</span>
      </Txt>
      <Txt x={960} y={716} align="center" size={34} color="mute" show={c1} delay={0.72}>
        Schéma conceptuel
      </Txt>

      <Txt x={960} y={796} align="center" size={52} show={c1} delay={0.86}>
        Comment vais-je vérifier&#8239;?
      </Txt>
      {LOOP.map(([w, x], i) => (
        <Txt key={w} x={x} y={LOOP_Y} align="center" size={40} show={c1} delay={0.98 + i * 0.14}>
          {w}
        </Txt>
      ))}
    </>
  );
}
