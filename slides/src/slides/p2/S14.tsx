// S14 · 2.2·c–d — two drifts, each clean on the surface: a well-structured
// copy with nothing where the difficulty was, and "I checked every reference"
// pointing at a source that cannot be found (C0). Then two control reflexes
// that fall short, reading the draft and asking an AI judge, both leaving the
// loop for you to close (C1).
import { Arc, BandArc, Circle, Dotted, Ink, Line, Path, Scene, Txt, frameD, poly } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';

const LX = 500;
const RX = 1420;

/* ------------------------------------------------------------- C0 -- */

const COPY = { x: 340, y: 370, w: 320, h: 420 };
const HOLE = { x: 372, y: 540, w: 256, h: 140 };
const SHEET = { x: 1272, y: 556, w: 296, h: 152 };

function Drifts() {
  const lines: [number, number, number][] = [
    [420, 150, 8],
    [464, 240, 6],
    [500, 214, 6],
    [722, 232, 6],
    [758, 176, 6],
  ];
  return (
    <>
      <Ink>
        <Path d={frameD(COPY.x, COPY.y, COPY.w, COPY.h)} w={4} join="miter" delay={0.14} dur={0.55} />
        {lines.map(([y, len, w], i) => (
          <Line key={y} x1={COPY.x + 32} y1={y} x2={COPY.x + 32 + len} y2={y} w={w} delay={0.38 + i * 0.05} dur={0.22} />
        ))}
        <Dotted d={frameD(HOLE.x, HOLE.y, HOLE.w, HOLE.h)} color="accent" w={5} gap={14} delay={0.72} dur={0.52} />

        <Dotted d={poly([[RX, 476], [RX, SHEET.y - 16]])} color="accent" w={5} gap={14} delay={1.08} dur={0.28} />
        <Dotted d={frameD(SHEET.x, SHEET.y, SHEET.w, SHEET.h)} color="accent" w={5} gap={14} delay={1.24} dur={0.52} />
      </Ink>
      <Txt x={LX} y={274} align="center" size={48} delay={0.06}>
        Raccourci
      </Txt>
      <Txt x={LX} y={HOLE.y + 26} align="center" size={36} lh={1.22} color="accent" delay={0.9}>
        Difficulté
        <br />
        esquivée
      </Txt>
      <Txt x={RX} y={274} align="center" size={48} delay={0.86}>
        Mensonge de façade
      </Txt>
      <Txt x={RX} y={404} align="center" size={44} delay={0.96}>
        « J’ai vérifié toutes les références »
      </Txt>
      <Txt x={RX} y={SHEET.y + 32} align="center" size={36} lh={1.22} color="accent" delay={1.42}>
        Référence
        <br />
        introuvable
      </Txt>
    </>
  );
}

/* ------------------------------------------------------------- C1 -- */

const RING = { cx: LX, cy: 474, r: 120 };
const BARS = [
  ['Modèle', 436],
  ['Juge', 512],
] as const;
const BAR = { x0: 1210, x1: 1700, gap0: 1470, gap1: 1550 };

function Reflexes() {
  return (
    <>
      <Ink>
        <Circle {...RING} color="rule" w={3} delay={0.14} dur={0.55} />
        <Arc {...RING} to={0.61} color="accent" w={16} delay={0.34} dur={0.65} />
        <BandArc {...RING} from={0.61} to={0.75} w={16} delay={0.92} dur={0.22} />

        {BARS.map(([, y], i) => (
          <g key={y}>
            <Line x1={BAR.x0} y1={y} x2={BAR.gap0} y2={y} w={8} delay={0.58 + i * 0.08} dur={0.34} />
            <Line x1={BAR.gap1} y1={y} x2={BAR.x1} y2={y} w={8} delay={0.78 + i * 0.08} dur={0.22} />
          </g>
        ))}
        <Dotted d={frameD(BAR.gap0 + 8, 400, BAR.gap1 - BAR.gap0 - 16, 148)} color="accent" w={5} gap={14} delay={1.04} dur={0.45} />
      </Ink>

      <Txt x={LX} y={274} align="center" size={48} delay={0.06}>
        Lire le brouillon
      </Txt>
      <Txt x={LX} y={626} align="center" size={104} className="num" delay={0.65}>
        61–75<span className="u">&#8239;%</span>
      </Txt>
      <Txt x={LX} y={748} align="center" size={36} lh={1.25} color="mute" delay={0.78}>
        indice utilisé mais omis en moyenne
        <br />
        Anthropic 2025
      </Txt>

      <Txt x={RX} y={274} align="center" size={48} delay={0.46}>
        IA juge
      </Txt>
      {BARS.map(([label, y], i) => (
        <Txt key={label} x={BAR.x0 - 22} y={y - 22} align="right" size={36} color="mute" delay={0.58 + i * 0.08}>
          {label}
        </Txt>
      ))}
      <Txt x={(BAR.gap0 + BAR.gap1) / 2} y={448} align="center" size={44} color="accent" delay={1.18}>
        ?
      </Txt>
      <Txt x={RX} y={640} align="center" size={56} color="accent" delay={1.22}>
        Angles morts communs
      </Txt>
      <Txt x={RX} y={748} align="center" size={36} lh={1.25} color="mute" delay={1.32}>
        et préférence pour ses propres sorties
      </Txt>

      <Txt x={960} y={880} align="center" size={56} delay={1.52}>
        À vous de fermer la boucle
      </Txt>
    </>
  );
}

export function S14({ step }: SlideProps) {
  const c1 = step >= 1;
  return (
    <>
      <Ink>
        <Line x1={960} y1={290} x2={960} y2={c1 ? 800 : 820} color="rule" w={2} delay={0.06} dur={0.5} />
      </Ink>
      <Scene activeKey={c1 ? 'reflexes' : 'drifts'}>
        {c1 ? <Reflexes /> : <Drifts />}
      </Scene>
    </>
  );
}
