// S04 · 0·g — the four parts as one airy frieze, verification set in copper,
// trailing off towards the questions.
import { Dot, Dotted, Ink, Line, Txt, poly } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';

const Y = 600;
const X = [250, 590, 930, 1270];
const PARTS = ['Générer', 'Vérifier', 'Apprendre', 'Travailler'];

export function S04(_: SlideProps) {
  return (
    <>
      <Ink>
        <Line x1={190} y1={Y} x2={1330} y2={Y} color="rule" w={3} dur={0.75} />
        {X.map((x, i) => (
          <Dot key={x} cx={x} cy={Y} r={i === 1 ? 16 : 10} color={i === 1 ? 'accent' : 'ink'} delay={0.12 + i * 0.14} />
        ))}
        <Dotted d={poly([[1366, Y], [1520, Y]])} color="mute" w={6} gap={19} delay={0.85} dur={0.4} />
      </Ink>
      {X.map((x, i) => (
        <Txt key={'n' + x} x={x} y={418} align="center" size={120} className="num" color={i === 1 ? 'accent' : 'ink'} delay={0.15 + i * 0.14}>
          {i + 1}
        </Txt>
      ))}
      {X.map((x, i) => (
        <Txt key={'w' + x} x={x} y={648} align="center" size={48} color={i === 1 ? 'accent' : 'ink'} delay={0.22 + i * 0.14}>
          {PARTS[i]}
        </Txt>
      ))}
      <Txt x={1556} y={Y - 30} size={48} color="mute" delay={1.05}>
        Questions
      </Txt>
    </>
  );
}
