// H4 · 2.3·e · 3,8 s — the blank thread. A fragmented grey conversation comes
// in, hits its first error, the false anchor, and every correction loops back
// onto it; then, on the right, one copper point lights up and a single solid
// line leaves the frame: the complete instruction pasted into a new thread.
// The last frame is explore2/opus-light/03-fil-vierge (same seeded tangle,
// same dash patterns, same text boxes), minus the title the deck sets on top.
import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { DRAW, GLIDE, OUT, prog } from './kit';
import { C, frame as frameStyle, text } from './theme';

type P = [number, number];

/** Seeded random, as in the reference, so the tangle is the validated one. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const A = { x: 560, y: 452 };
const S = { x: 1180, y: A.y };

/** Incoming conversation, broken into turns. */
const INCOMING: P[] = (() => {
  const wobble = (t: number, k: number) => Math.sin(t * 9 + k) * 10 + Math.sin(t * 23 + 2 * k) * 4;
  const pts: P[] = [[40, A.y + 40]];
  for (let i = 1; i <= 60; i++) {
    const t = i / 60;
    pts.push([40 + (A.x - 40) * t, A.y + 40 * (1 - t) + wobble(t, 1) * Math.sin(Math.PI * t)]);
  }
  return pts;
})();
const INCOMING_DASH = '70 20 34 16 110 22 46 18';

/** Correction loops: each leaves the anchor and comes back to it. */
const LOOPS = (() => {
  const rand = rng(5);
  const spec = [
    { a: -66, L: 210, W: 70 },
    { a: -38, L: 300, W: 150 },
    { a: -12, L: 250, W: 60 },
    { a: 4, L: 330, W: 130 },
    { a: 22, L: 190, W: 90 },
    { a: 41, L: 290, W: 70 },
    { a: 63, L: 230, W: 140 },
    { a: -20, L: 150, W: 120 },
    { a: 52, L: 140, W: 60 },
  ];
  return spec.map(({ a, L, W }) => {
    const r = (a * Math.PI) / 180;
    const ca = Math.cos(r) * 0.82;
    const sa = Math.sin(r) * 0.82;
    const ph = Array.from({ length: 4 }, () => rand() * 6.28);
    const amp = 8 + rand() * 8;
    const pattern = Array.from({ length: 10 }, (_, i) => (i % 2 ? 12 + rand() * 18 : 30 + rand() * 110));
    const offset = rand() * 100;
    const pts: P[] = [[A.x, A.y]];
    for (let i = 1; i <= 160; i++) {
      const t = i / 160;
      const f = 2 * Math.PI * t;
      const env = (1 - Math.cos(f)) / 2;
      const e = Math.sin(Math.PI * t);
      const u = L * env + (Math.sin(f * 2 + ph[0]) + 0.6 * Math.sin(f * 5 + ph[1])) * amp * e;
      const v = W * Math.sin(f) * env * (0.7 + 0.3 * Math.sin(f + ph[2])) + Math.sin(f * 3 + ph[3]) * amp * 0.8 * e;
      pts.push([A.x + u * ca - v * sa, A.y + u * sa + v * ca]);
    }
    return { pts, dash: pattern.join(' '), offset };
  });
})();

/** The first `t` of a polyline, so its dash pattern stays where the full one puts it. */
function partial(pts: P[], t: number) {
  if (t <= 0) return '';
  const k = Math.min(pts.length - 1, t * (pts.length - 1));
  const n = Math.floor(k);
  const out = pts.slice(0, n + 1);
  if (n < pts.length - 1) {
    const [x0, y0] = pts[n];
    const [x1, y1] = pts[n + 1];
    const u = k - n;
    out.push([x0 + (x1 - x0) * u, y0 + (y1 - y0) * u]);
  }
  return out.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`).join(' ');
}

function Thread({ pts, t, dash, offset = 0 }: { pts: P[]; t: number; dash: string; offset?: number }) {
  const d = partial(pts, t);
  if (!d) return null;
  return <path d={d} fill="none" stroke={C.mute} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} strokeDashoffset={offset} />;
}

/** Text entering like the deck's reveals: a fade and a short rise. */
function In({ t, style, children }: { t: number; style?: CSSProperties; children: ReactNode }) {
  return <div style={{ opacity: t, transform: `translateY(${(1 - t) * 14}px)`, ...style }}>{children}</div>;
}

const side = (left: number): CSSProperties => ({ ...text, position: 'absolute', top: 690, left, width: 760, textAlign: 'center', whiteSpace: 'normal' });
const kick: CSSProperties = { fontSize: 42, lineHeight: 'normal', letterSpacing: 'normal', marginBottom: 14 };
const lab: CSSProperties = { fontSize: 40, lineHeight: 1.24, letterSpacing: '-0.012em', marginTop: 18 };

export function H4FilVierge() {
  const f = useCurrentFrame();
  const fade = (a: number, d = 16) => prog(f, a, a + d, OUT);

  const incoming = prog(f, 2, 42, GLIDE);
  const ring = prog(f, 38, 48, OUT);
  const loop = (k: number) => prog(f, 44 + k * 5, 84 + k * 5, DRAW);
  const dot = prog(f, 130, 142, OUT);
  const shot = prog(f, 136, 160, OUT);

  return (
    <AbsoluteFill style={frameStyle}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', left: 0, top: 0 }}>
        <Thread pts={INCOMING} t={incoming} dash={INCOMING_DASH} />
        {LOOPS.map((l, k) => (
          <Thread key={k} pts={l.pts} t={loop(k)} dash={l.dash} offset={l.offset} />
        ))}
        {ring > 0 && (
          <g opacity={ring} transform={`translate(${A.x} ${A.y}) scale(${0.6 + 0.4 * ring}) translate(${-A.x} ${-A.y})`}>
            <circle cx={A.x} cy={A.y} r={17} fill={C.paper} />
            <circle cx={A.x} cy={A.y} r={15} fill="none" stroke={C.ink} strokeWidth={4} />
          </g>
        )}
        {shot > 0 && <path d={`M${S.x} ${S.y} H${S.x + (1920 - S.x) * shot}`} stroke={C.accent} strokeWidth={12} fill="none" />}
        {dot > 0 && <circle cx={S.x} cy={S.y} r={20 * (0.4 + 0.6 * dot)} fill={C.accent} opacity={Math.min(1, dot * 2)} />}
      </svg>

      <In t={fade(46)} style={{ ...text, position: 'absolute', right: 1420, top: 340, fontSize: 34, lineHeight: 'normal', letterSpacing: 'normal', textAlign: 'right' }}>
        1<sup style={{ fontSize: '0.6em' }}>re</sup> erreur&#8239;: fausse ancre
      </In>

      <div style={side(160)}>
        <In t={fade(96)} style={{ ...kick, color: C.mute }}>
          Corriger en boucle
        </In>
        <In t={fade(104)} style={{ fontSize: 112, lineHeight: 1, letterSpacing: '-0.03em' }}>
          −39<span style={{ fontSize: '0.6em' }}>&#8239;%</span>
        </In>
        <In t={fade(112)} style={lab}>
          de performance moyenne
          <br />
          quand la consigne arrive par morceaux
        </In>
      </div>

      <div style={side(1060)}>
        <In t={fade(150)} style={{ ...kick, color: C.accent }}>
          Repartir à neuf
        </In>
        <In t={fade(158)} style={{ fontSize: 80, lineHeight: 1.12, letterSpacing: '-0.03em', paddingTop: 16 }}>
          Consigne complète
        </In>
        <In t={fade(166)} style={lab}>
          collée d’un bloc dans un fil vierge
        </In>
      </div>
    </AbsoluteFill>
  );
}
