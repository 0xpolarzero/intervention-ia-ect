// S32 · 4.5·b–c — judgement built slowly from several sources, against an
// immediate AI answer that gives a too-quick opinion (C0). Then the last return
// of the mentor's copper S (S01, S23): it lands on a tangled solution and runs
// straight through it; the closing copper touch follows (C1).
import { Arrow, Dot, Ink, Line, Path, Scene, Txt, poly } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';
import { mentorD, mentorEnd } from './kit';

/* C0 ------------------------------------------------------------------- */
const SOURCES = [
  { label: 'Idées', y: 380 },
  { label: 'Expérience', y: 500 },
  { label: 'Confrontation', y: 620 },
];
const SX = 150;
const FROM = 460;
const MEET = { x: 680, y: 527 };
const converge = (y: number) => `M${FROM} ${y} C${FROM + 125} ${y} ${MEET.x - 110} ${MEET.y} ${MEET.x} ${MEET.y}`;
const DIV = 1190;
const RX = 1530;

function Judgement() {
  return (
    <>
      <Ink>
        {SOURCES.map((s, i) => (
          <Path key={s.label} d={converge(s.y + 27)} color="mute" w={4} delay={0.3 + i * 0.22} dur={0.65} />
        ))}
        <Arrow pts={[[MEET.x, MEET.y], [MEET.x + 56, MEET.y]]} w={4} delay={0.98} dur={0.22} />
        <Line x1={DIV} y1={320} x2={DIV} y2={800} color="rule" w={2} delay={0.1} dur={0.42} />
        <Arrow pts={[[RX, 482], [RX, 576]]} w={4} delay={1.32} dur={0.18} />
      </Ink>
      {SOURCES.map((s, i) => (
        <Txt key={s.label} x={SX} y={s.y} size={44} delay={0.14 + i * 0.22}>
          {s.label}
        </Txt>
      ))}
      <Txt x={MEET.x + 76} y={MEET.y - 32} size={52} delay={1.1}>
        Mon jugement
      </Txt>
      <Txt x={RX} y={408} align="center" size={44} delay={1.18}>
        Réponse IA immédiate
      </Txt>
      <Txt x={RX} y={600} align="center" size={44} delay={1.44}>
        Opinion trop rapide
      </Txt>
      <Txt x={RX} y={660} align="center" size={36} color="mute" delay={1.52}>
        illusion d’expertise
      </Txt>
    </>
  );
}

/* C1 ------------------------------------------------------------------- */
const DROP = 270;
const A = { x: 520, y: 610 };
const B = { x: 1260, y: 610 };
const M = { x: A.x - (260 * DROP) / 255, y: A.y - DROP };
const [, S_Y] = mentorEnd(M.x, M.y, DROP);

// An over-built solution: a looping, crossing path between the same two points.
const knot = poly(
  Array.from({ length: 421 }, (_, i) => {
    const t = i / 420;
    const env = Math.pow(Math.sin(Math.PI * t), 0.8);
    const x = A.x + (B.x - A.x) * t + 92 * env * Math.sin(7 * Math.PI * t);
    const y = A.y + 150 * env * Math.sin(5 * Math.PI * t + 0.5) * Math.cos(1.7 * Math.PI * t);
    return [x, y] as [number, number];
  }),
);

function Simplify() {
  return (
    <>
      <Ink>
        <Path d={knot} color="mute" w={3} delay={0.12} dur={0.95} />
        <Dot cx={A.x} cy={A.y} r={11} color="ink" delay={0.06} />
        <Dot cx={B.x} cy={B.y} r={11} color="ink" delay={1.02} />
        <Dot cx={M.x} cy={M.y} r={10} color="accent" delay={1.16} />
        <Path d={mentorD(M.x, M.y, DROP, B.x)} color="accent" w={8} cap="butt" delay={1.2} dur={0.92} />
      </Ink>
      <Txt x={B.x + 90} y={S_Y - 74} size={64} color="accent" lh={1.12} delay={1.95}>
        Vos petites
        <br />
        obsessions
      </Txt>
    </>
  );
}

export function S32({ step }: SlideProps) {
  return (
    <Scene activeKey={step === 0 ? 'judge' : 'simplify'}>
      {step === 0 ? <Judgement /> : <Simplify />}
    </Scene>
  );
}
