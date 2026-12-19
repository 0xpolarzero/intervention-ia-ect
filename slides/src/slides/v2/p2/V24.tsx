// V24 · 2.5·h–i — closing Part 2. C0: on a ranking exam, the models smooth
// choices so copies risk looking alike. C1: the US engineer mentor's advice,
// slow down, think of structure & documentation, and build solid transferable
// bases — the strength of prépa.
import { Ink, Line, Txt } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';
import { Down, it } from './kit';

const LX = 500;
const RX = 1420;

export function V24({ step }: SlideProps) {
  const c1 = step >= 1;
  return (
    <>
      <Ink>
        <Line x1={960} y1={300} x2={960} y2={830} color="rule" w={2} show={c1} delay={0.04} dur={0.5} />
      </Ink>

      {/* Ranking exam. */}
      <Txt x={LX} y={300} align="center" size={48} delay={0.05}>
        Concours classant
      </Txt>
      <Txt x={LX} y={384} align="center" size={40} color="mute" style={it} delay={0.2}>
        Les modèles lissent les choix
        <br />
        toute une promo · mêmes outils
      </Txt>
      <Down x={LX} y1={500} y2={566} delay={0.45} />
      <Txt x={LX} y={596} align="center" size={48} color="accent" delay={0.62}>
        Copies qui risquent
        <br />
        de se ressembler
      </Txt>

      {/* Slow down and build transferable bases. */}
      <Txt x={RX} y={300} align="center" size={48} show={c1} delay={0.15}>
        Travailler plus lentement
      </Txt>
      <Txt x={RX} y={384} align="center" size={40} color="mute" style={it} show={c1} delay={0.3}>
        structure · documentation
        <br />
        avant de déléguer à l’IA
      </Txt>
      <Down x={RX} y1={500} y2={566} show={c1} delay={0.55} />
      <Txt x={RX} y={596} align="center" size={48} color="accent" show={c1} delay={0.7}>
        Bases solides
        <br />
        et transférables
      </Txt>
      <Txt x={RX} y={736} align="center" size={36} color="mute" style={it} show={c1} delay={0.9}>
        la force de la prépa
      </Txt>
    </>
  );
}
