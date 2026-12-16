// S01 · 0·a — quiet, understated cover screen that stays calm behind the
// speaker's spoken introduction (no personal timeline or self-presentation visuals).
import { Ink, Line, Txt } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';

export function S01(_: SlideProps) {
  return (
    <>
      <Ink>
        <Line x1={912} y1={542} x2={1008} y2={542} color="accent" w={5} delay={0.14} dur={0.45} />
      </Ink>
      <Txt x={960} y={376} align="center" size={116} style={{ letterSpacing: '-0.032em', lineHeight: 1.08 }} delay={0.04}>
        Travailler avec l’IA
      </Txt>
      <Txt x={960} y={584} align="center" size={42} delay={0.22}>
        Comprendre · vérifier · apprendre
      </Txt>
      <Txt x={960} y={660} align="center" size={32} color="mute" delay={0.3}>
        CPGE ECT · 17 décembre 2026
      </Txt>
    </>
  );
}
