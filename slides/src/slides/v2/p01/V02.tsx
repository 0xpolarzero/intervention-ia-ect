// V02 · 0·b–e — the session's three parts on a vertical rail, one per click:
// the part being announced is marked in copper, the parts already named in ink.
import { Circle, Ink, Line, Txt } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';

const RX = 460;
const TX = 550;
const PARTS = [
  { y: 390, title: 'Comment ça marche', sub: 'Rendre l’usage plus concret' },
  { y: 590, title: 'Utiliser l’IA au quotidien', sub: 'Sans saboter ce que vous apprenez en prépa' },
  { y: 790, title: 'Le monde du travail et la suite', sub: 'Ce qui change vraiment, et comment vous y préparer' },
];

export function V02({ step }: SlideProps) {
  return (
    <>
      <Ink>
        <Line x1={RX} y1={PARTS[0].y} x2={RX} y2={PARTS[2].y} color="rule" w={3} delay={0.05} dur={0.6} />
        {PARTS.map((p, i) => {
          const k = i + 1;
          const color = step === k ? 'accent' : step > k ? 'ink' : 'rule';
          return <Circle key={i} cx={RX} cy={p.y} r={36} w={step === k ? 5 : 3} color={color} fill="paper" delay={0.15 + i * 0.12} dur={0.5} />;
        })}
      </Ink>
      {PARTS.map((p, i) => {
        const k = i + 1;
        const on = step >= k;
        return (
          <div key={i}>
            <Txt x={RX} y={p.y - 22} w={80} align="center" size={44} className="num" color={step === k ? 'accent' : on ? 'ink' : 'mute'} delay={0.2 + i * 0.12}>
              {k}
            </Txt>
            <Txt x={TX} y={p.y - 52} size={52} show={on} delay={0.1}>
              {p.title}
            </Txt>
            <Txt x={TX} y={p.y + 16} size={38} color="mute" show={on} delay={0.22}>
              {p.sub}
            </Txt>
          </div>
        );
      })}
    </>
  );
}
