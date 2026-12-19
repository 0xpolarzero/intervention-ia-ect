// V12 · 2.1·a–b — the jagged frontier. C0: the reliable zone, where a simple
// question with a direct source gets a right answer and vigilance drops.
// C1: a copper saw-tooth frontier, and beyond it the tasks that cross
// sources, rules or subjects, where error becomes the default.
import { Ink, Path, Txt, poly } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';
import { Down, it } from './kit';

const LX = 500;
const RX = 1420;

/** Irregular teeth down the middle: reliable just here, blind just beside. */
const FRONTIER = poly([
  [960, 340],
  [1012, 392],
  [930, 452],
  [990, 500],
  [918, 566],
  [1016, 620],
  [944, 668],
  [1004, 724],
  [920, 790],
  [980, 836],
  [952, 880],
]);

export function V12({ step }: SlideProps) {
  const c1 = step >= 1;
  return (
    <>
      <Txt x={960} y={206} align="center" size={38} color="mute" show={c1} delay={0.12}>
        Très bon ici, aveugle juste à côté
      </Txt>

      {/* Reliable zone. */}
      <Txt x={LX} y={360} align="center" size={52} delay={0.2}>
        Zone fiable
      </Txt>
      <Txt x={LX} y={470} align="center" size={40} delay={0.35}>
        Question simple · source directe
      </Txt>
      <Down x={LX} y1={532} y2={594} delay={0.5} />
      <Txt x={LX} y={610} align="center" size={48} delay={0.65}>
        Réponse juste
      </Txt>
      <Down x={LX} y1={690} y2={750} delay={0.8} />
      <Txt x={LX} y={765} align="center" size={40} color="mute" delay={0.95}>
        Votre vigilance baisse
      </Txt>

      {/* The frontier and what lies beyond it. */}
      <Ink>
        <Path d={FRONTIER} color="accent" w={6} join="miter" show={c1} delay={0.05} dur={0.75} />
      </Ink>
      <Txt x={RX} y={360} align="center" size={52} show={c1} delay={0.5}>
        Zone complexe
      </Txt>
      <Txt x={RX} y={470} align="center" size={40} show={c1} delay={0.65}>
        Croiser sources, règles ou sujets
      </Txt>
      <Txt x={RX} y={524} align="center" size={36} color="mute" style={it} show={c1} delay={0.75}>
        cas pratique, dissertation
      </Txt>
      <Down x={RX} y1={590} y2={650} show={c1} delay={0.9} />
      <Txt x={RX} y={665} align="center" size={46} color="accent" show={c1} delay={1.05}>
        Écart systématique
        <br />
        avec ce que vous attendez
      </Txt>
      <Txt x={RX} y={802} align="center" size={34} color="mute" style={it} show={c1} delay={1.25}>
        erreurs visibles, ou subtiles —
        <br />
        plausibles mais fausses
      </Txt>
    </>
  );
}
