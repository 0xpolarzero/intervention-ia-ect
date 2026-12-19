// V21 · 2.5·a–b — the speaker's own story cue: feeling of going fast, then
// months of stagnation (C0). Then a conceptual learning curve: the steep
// copper rise is where prépa students are, building the bases they will need
// on paper, without a screen; the grey plateau is diminishing returns (C1).
import { Arrow, Dot, Ink, Line, Path, Txt, poly } from '../../../engine/primitives';
import type { Pt } from '../../../engine/geometry';
import type { SlideProps } from '../../../engine/types';
import { Down } from './kit';

const OX = 760;
const OY = 900;
const SPAN = 1040;
const RISE = 520;
const K = 5;
/** Where the steep part ends and the plateau begins, as a share of the span. */
const KNEE = 0.3;

const at = (t: number): Pt => [OX + SPAN * t, OY - (RISE * (1 - Math.exp(-K * t))) / (1 - Math.exp(-K))];
const curve = (t0: number, t1: number) => poly(Array.from({ length: 41 }, (_, i) => at(t0 + ((t1 - t0) * i) / 40)));
const MARK = at(0.13);

export function V21({ step }: SlideProps) {
  const c1 = step >= 1;
  return (
    <>
      {/* The story cue: delegating understanding -> feeling fast -> months of stagnation. */}
      <Txt x={120} y={310} size={40} color="mute" delay={0.05}>
        Déléguer trop
        <br />
        la compréhension
      </Txt>
      <Down x={240} y1={422} y2={474} delay={0.22} />
      <Txt x={120} y={490} size={42} delay={0.34}>
        Impression d’avancer
        <br />
        très vite
      </Txt>
      <Down x={240} y1={608} y2={660} delay={0.54} />
      <Txt x={120} y={676} size={48} color="accent" delay={0.68}>
        Stagner
      </Txt>

      {/* The learning curve, a sketch with no scale. */}
      <Ink>
        <Arrow pts={[[OX, OY], [OX, 300]]} w={3} head={14} show={c1} delay={0.05} dur={0.4} />
        <Arrow pts={[[OX, OY], [1820, OY]]} w={3} head={14} show={c1} delay={0.05} dur={0.5} />
        <Path d={curve(0, KNEE)} color="accent" w={10} show={c1} delay={0.5} dur={0.6} />
        <Path d={curve(KNEE, 1)} color="rule" w={6} show={c1} delay={1.05} dur={0.7} />
        <Dot cx={MARK[0]} cy={MARK[1]} r={11} color="accent" show={c1} delay={1.0} />
        <Line x1={MARK[0] + 20} y1={MARK[1] - 10} x2={1100} y2={604} color="accent" w={2} show={c1} delay={1.1} dur={0.3} />
      </Ink>
      <Txt x={790} y={300} size={36} color="mute" show={c1} delay={0.3}>
        Maîtrise
      </Txt>
      <Txt x={1800} y={918} align="right" size={36} color="mute" show={c1} delay={0.3}>
        Pratique
      </Txt>
      <Txt x={1800} y={300} align="right" size={36} color="mute" show={c1} delay={1.5}>
        Rendements décroissants
      </Txt>
      <Txt x={1120} y={570} size={44} color="accent" show={c1} delay={1.2}>
        Fondations en prépa
      </Txt>
      <Txt x={1120} y={634} size={34} color="mute" show={c1} delay={1.32}>
        BCE & Ecricome sur feuille blanche,
        <br />
        sans écran
      </Txt>
    </>
  );
}
