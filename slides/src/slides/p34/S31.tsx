// S31 · 4.5·a — a cross-section in three flat strata, widest at the bottom: a
// thin, interchangeable top layer of interfaces and tricks, verification
// reflexes beneath it, and the copper foundation of expertise and of a
// reasoning one can defend. The cliché itself is only said, never shown.
import type { CSSProperties } from 'react';
import { Reveal, Txt } from '../../engine/primitives';
import { C } from '../../theme/tokens';

const CX = 960;
const STRATA = [
  { w: 720, h: 76, fill: C.rule, color: C.ink, size: 40, label: 'Interfaces & astuces' },
  { w: 1080, h: 124, fill: C.mute, color: C.paper, size: 48, label: 'Réflexes de vérification' },
  { w: 1440, h: 196, fill: C.accent, color: C.paper, size: 60, label: 'Expertise & raisonnement défendable' },
];
const TOP = 404;
const tops = STRATA.reduce<number[]>((acc, _s, i) => [...acc, i ? acc[i - 1] + STRATA[i - 1].h : TOP], []);

const band = (i: number): CSSProperties => {
  const s = STRATA[i];
  return {
    position: 'absolute',
    left: CX - s.w / 2,
    top: tops[i],
    width: s.w,
    height: s.h,
    background: s.fill,
    color: s.color,
    fontSize: s.size,
    lineHeight: `${s.h}px`,
    textAlign: 'center',
    letterSpacing: '-0.012em',
    whiteSpace: 'nowrap',
  };
};

export function S31() {
  return (
    <>
      {/* built from the foundation up */}
      {[2, 1, 0].map((i, k) => (
        <Reveal key={i} style={band(i)} rise={i === 0 ? 12 : 0} delay={0.1 + k * 0.22}>
          {STRATA[i].label}
        </Reveal>
      ))}
      <Txt x={CX + STRATA[0].w / 2 + 28} y={tops[0] + STRATA[0].h / 2 - 21} size={34} color="mute" delay={0.68}>
        interchangeable
      </Txt>
    </>
  );
}
