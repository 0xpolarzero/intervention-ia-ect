// S29 · 4.4·a–b — a CV goes through a software reading before a human looks
// at it, with the GDPR caveat (C0). Then the H5 clip: the CV's layout is
// stripped to plain extracted text, where a line invisible on the page shows
// in copper (C1). C0 is drawn from the clip's geometry (h5.ts), so the clip's
// first frame is this exact image.
import { HeroVideo } from '../../engine/HeroVideo';
import { useMo } from '../../engine/motion';
import { Arrow, Box, Ink, Line, Txt } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';
import { H5L } from './h5';

const { sheet, rows, chain } = H5L;

function Reading() {
  return (
    <>
      <Ink>
        <Box x={sheet.x} y={sheet.y} w={sheet.w} h={sheet.h} sw={sheet.sw} dur={0.5} />
        {rows.map((r, i) =>
          r.kind === 'bar' ? (
            <Line key={i} x1={r.x} y1={r.y} x2={r.x + r.len} y2={r.y} color={r.color} w={r.w} delay={0.18 + i * 0.025} dur={0.18} />
          ) : null,
        )}
        <Arrow pts={[[chain.arrow1[0], chain.y], [chain.arrow1[1], chain.y]]} w={4} delay={0.55} dur={0.28} />
        <Arrow pts={[[chain.arrow2[0], chain.y], [chain.arrow2[1], chain.y]]} w={4} delay={0.92} dur={0.28} />
      </Ink>
      {rows.map((r, i) =>
        r.kind === 'word' ? (
          <Txt key={i} x={r.x} y={r.top} size={H5L.headSize} delay={0.18 + i * 0.025}>
            {r.text}
          </Txt>
        ) : null,
      )}
      <Txt x={chain.read.x} y={chain.y - 27} align="center" size={chain.labelSize} delay={0.72}>
        {chain.read.text}
      </Txt>
      <Txt x={chain.human.x} y={chain.y - 27} align="center" size={chain.labelSize} delay={1.08}>
        {chain.human.text}
      </Txt>
      <Txt x={chain.note.x} y={chain.note.y} align="center" size={chain.noteSize} color="mute" delay={1.24}>
        {chain.note.text}
      </Txt>
    </>
  );
}

export function S29({ step }: SlideProps) {
  const mo = useMo();
  return (
    <>
      {/* 0 ms handoff: H5's first frame matches Reading pixel-for-pixel, so unmounting Reading directly avoids any ghosted fade-out over the clip. */}
      {step === 0 && <Reading />}
      <HeroVideo id="H5" play={mo.fwd && step === 1} show={step >= 1} />
    </>
  );
}
