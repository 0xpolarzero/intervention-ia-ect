// S07 · 1.2·a–b — the H2 clip shows the application re-sending a growing
// context to a frozen model (C0); the context stack then opens into its three
// failure modes, side by side (C1).
import { useCallback, useState } from 'react';
import { HeroVideo } from '../../engine/HeroVideo';
import { useMo } from '../../engine/motion';
import { Dot, Dotted, Ink, Line, Place, Reveal, Txt, poly } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';
import { H2L } from '../../hero/h2';

const layer = { position: 'absolute', inset: 0 } as const;
const COLS = [420, 960, 1500];
const TOP = 330;
const HALF = 150;

type Slot = { kind: 'q' | 'h' | 'f' | 'missing' | 'false' | 'noise' | 'useful'; len: number; y: number };

const regular = (kinds: Slot['kind'][], lens: number[]): Slot[] => kinds.map((kind, i) => ({ kind, len: lens[i], y: i * 36 }));

const STACKS: Slot[][] = [
  regular(['q', 'h', 'h', 'missing', 'f', 'f'], [300, 270, 300, 280, 300, 240]),
  regular(['q', 'h', 'false', 'h', 'f', 'f'], [300, 280, 300, 250, 300, 260]),
  // Many exact but off-topic lines around the one line that matters.
  Array.from({ length: 15 }, (_, i) => ({
    kind: i === 7 ? 'useful' : 'noise',
    len: i === 7 ? 300 : [268, 300, 236, 284, 252, 300, 276, 0, 290, 244, 300, 262, 280, 230, 296][i],
    y: i * 12.9,
  })) as Slot[],
];

function Stack({ slots, delay }: { slots: Slot[]; delay: number }) {
  return (
    <Ink w={400} h={260}>
      {slots.map((s, i) => {
        const y = s.y + 10;
        const d = poly([[10, y], [10 + s.len, y]]);
        switch (s.kind) {
          case 'missing':
            return <Dotted key={i} d={d} color="mute" w={6} gap={17} delay={delay + 0.12} dur={0.35} />;
          case 'false':
            return (
              <g key={i}>
                <Line x1={22} y1={y} x2={10 + s.len} y2={y} color="accent" w={10} delay={delay + 0.14} dur={0.4} />
                <Dot cx={14} cy={y} r={11} color="accent" delay={delay + 0.12} />
                <Dot cx={14} cy={y} r={5} color="paper" delay={delay + 0.12} />
              </g>
            );
          case 'noise':
            return <Line key={i} x1={10} y1={y} x2={10 + s.len} y2={y} color="rule" w={4} delay={delay + 0.08 + i * 0.02} dur={0.28} />;
          case 'useful':
            return <Line key={i} x1={10} y1={y} x2={10 + s.len} y2={y} color="ink" w={7} draw={false} delay={0} />;
          default: {
            // Normal bars are already drawn as they peel off H2's context stack.
            const color = s.kind === 'q' ? 'ink' : s.kind === 'h' ? 'mute' : 'rule';
            return <Line key={i} x1={10} y1={y} x2={10 + s.len} y2={y} color={color} w={H2L.lineW} draw={false} delay={0} />;
          }
        }
      })}
    </Ink>
  );
}

const LABELS: [string, string | null][] = [
  ['Manquant', null],
  ['Faux', 'Fausse ancre'],
  ['Inutile', 'Bruit : exact mais hors sujet'],
];

export function S07({ step }: SlideProps) {
  const mo = useMo();
  const [clipDone, setClipDone] = useState(false);
  const onFinal = useCallback(() => setClipDone(true), []);
  const c1 = step >= 1;
  return (
    <>
      <Reveal show={!c1} rise={0} dur={0.2} style={layer}>
        <HeroVideo id="H2" play={mo.fwd && step === 0} onFinal={onFinal} />
      </Reveal>

      {c1 &&
        STACKS.map((slots, i) => (
          // Spatial continuity: all three copies start opaque at H2's context stack, then glide into place.
          <Place key={i} x={COLS[i] - HALF - 10} y={TOP - 10} delay={i * 0.06} from={{ x: H2L.lineX - 10, y: H2L.question - 10, opacity: 1 }}>
            <Stack slots={slots} delay={0.32 + i * 0.1} />
          </Place>
        ))}
      {LABELS.map(([label, sub], i) => (
        <div key={label}>
          <Txt x={COLS[i]} y={586} align="center" size={48} show={c1} delay={0.44 + i * 0.1}>
            {label}
          </Txt>
          {sub && (
            <Txt x={COLS[i]} y={650} align="center" size={36} color={i === 1 ? 'accent' : 'mute'} show={c1} delay={0.52 + i * 0.1}>
              {sub}
            </Txt>
          )}
        </div>
      ))}

      <Txt x={960} y={846} align="center" size={48} show={clipDone || c1 || !mo.fwd} delay={0.1}>
        <span style={{ color: 'var(--accent)' }}>Contexte</span> = ce que vous contrôlez
      </Txt>
    </>
  );
}
