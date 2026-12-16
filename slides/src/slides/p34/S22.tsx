// S22 · 3.3·a–b — three steps in order: the two that make you remember stay in
// copper (facing the subject alone, then restating and self-testing without a
// screen), the tool sits in between as a thin grey step (C0). Then a row of
// near-identical copies, and one that moves out of the row in copper (C1).
import { Arrow, Box, Ink, Line, Place, Scene, Txt } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';

/* C0 ------------------------------------------------------------------- */
const COLS = [
  { x0: 160, x1: 640 },
  { x0: 720, x1: 1200 },
  { x0: 1280, x1: 1760 },
];
const mid = (c: { x0: number; x1: number }) => (c.x0 + c.x1) / 2;
const AY = 468;

function Steps() {
  return (
    <>
      <Ink>
        <Arrow pts={[[COLS[0].x0, AY], [COLS[0].x1, AY]]} color="accent" w={10} head={22} delay={0.22} dur={0.48} />
        <Arrow pts={[[COLS[1].x0, AY], [COLS[1].x1, AY]]} color="mute" w={3} delay={0.72} dur={0.38} />
        <Arrow pts={[[COLS[2].x0, AY], [COLS[2].x1, AY]]} color="accent" w={10} head={22} delay={1.12} dur={0.48} />
      </Ink>
      {['1', '2', '3'].map((n, i) => (
        <Txt key={n} x={mid(COLS[i])} y={300} align="center" size={104} className="num" color={i === 1 ? 'mute' : 'accent'} delay={[0.1, 0.62, 1.02][i]}>
          {n}
        </Txt>
      ))}
      <Txt x={mid(COLS[0])} y={506} align="center" size={44} color="accent" delay={0.48}>
        Affronter le sujet seul
      </Txt>
      <Txt x={mid(COLS[1])} y={506} align="center" size={44} delay={0.86}>
        S’entraîner avec l’IA
      </Txt>
      <Txt x={mid(COLS[1])} y={572} align="center" size={34} color="mute" lh={1.3} delay={0.96}>
        QCM · Variantes
        <br />
        Contre-exemples
        <br />à partir du cours
      </Txt>
      <Txt x={mid(COLS[2])} y={506} align="center" size={44} color="accent" lh={1.25} delay={1.38}>
        Reformuler &amp; se tester
        <br />
        sans écran
      </Txt>
    </>
  );
}

/* C1 ------------------------------------------------------------------- */
const SHEET = { w: 130, h: 180, y: 360, pitch: 170, x0: 220 };
const ROW = 7;
const sheetX = (i: number) => SHEET.x0 + i * SHEET.pitch;
const SAME = [90, 80, 90, 66, 84];
const OWN = [56, 92, 40, 80, 64];
const OUT = { x: 1600, y: SHEET.y - 30 };

/** One copy: a sheet and five text lines, all in the same grey. */
function Copy({ delay }: { delay: number }) {
  return (
    <Ink w={SHEET.w + 8} h={SHEET.h + 8}>
      <Box x={4} y={4} w={SHEET.w} h={SHEET.h} color="rule" sw={3} delay={delay} dur={0.36} />
      {SAME.map((len, k) => (
        <Line key={k} x1={24} y1={40 + k * 28} x2={24 + len} y2={40 + k * 28} color="rule" w={6} delay={delay + 0.14} dur={0.18} />
      ))}
    </Ink>
  );
}

function Copies() {
  return (
    <>
      {Array.from({ length: ROW }, (_, i) => (
        <Place key={i} x={sheetX(i) - 4} y={SHEET.y - 4}>
          <Copy delay={0.06 + i * 0.05} />
        </Place>
      ))}
      {/* The singular copy: starts in line with the row, then steps cleanly out of it. */}
      <Place x={OUT.x - 4} y={OUT.y - 4} delay={0.72} from={{ x: sheetX(ROW) - 4, y: SHEET.y - 4, opacity: 1 }}>
        <Ink w={SHEET.w + 8} h={SHEET.h + 8}>
          <Box x={4} y={4} w={SHEET.w} h={SHEET.h} color="accent" sw={4} delay={0.42} dur={0.38} />
          {OWN.map((len, k) => (
            <Line key={k} x1={24} y1={40 + k * 28} x2={24 + len} y2={40 + k * 28} color={k === 1 ? 'accent' : 'ink'} w={6} delay={0.56 + k * 0.04} dur={0.2} />
          ))}
        </Ink>
      </Place>
      <Txt x={(sheetX(0) + sheetX(ROW - 1) + SHEET.w) / 2} y={588} align="center" size={40} color="mute" delay={0.58}>
        Risque de copies similaires
      </Txt>
      <Txt x={OUT.x + SHEET.w / 2} y={588} align="center" size={40} color="accent" lh={1.3} delay={1.08}>
        Explication simple
        <br />
        Goût
        <br />
        Position assumée
      </Txt>
    </>
  );
}

export function S22({ step }: SlideProps) {
  return (
    <Scene activeKey={step === 0 ? 'steps' : 'copies'}>
      {step === 0 ? <Steps /> : <Copies />}
    </Scene>
  );
}
