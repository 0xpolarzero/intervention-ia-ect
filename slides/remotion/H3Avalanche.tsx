// H3 · 2.1·c · 3,5 s — produced lines pile up fast; the Lire mark follows at
// reading pace and the copper Vérifier mark only starts late and barely moves.
// Lines darken as they are read, then verified. At rest a copper brace spans
// all that is left to check, and the speed ratio sits in the margin between
// reading and producing. Abstract on purpose: no graduated axis.
import { AbsoluteFill, interpolateColors, useCurrentFrame } from 'remotion';
import { braceD } from '../src/engine/geometry';
import { DRAW, GLIDE, Label, OUT, Stroke, Svg, prog } from './kit';
import { C, frame as frameStyle } from './theme';

const X = 720;
const TOP = 290;
const PITCH = 20;
const N = 28;
const LENS = [
  420, 380, 440, 360, 410, 300, 430, 390, 350, 440, 400, 330, 420, 370, 445, 310, 400, 425, 360, 390, 300, 440, 380, 415, 350, 430, 395, 320,
];
/** Right edge of the marker labels, and the marker ticks. */
const LABEL_R = 650;
const TICK = [664, 700] as const;
const BRACE_X = 1196;

const lineY = (i: number) => TOP + i * PITCH;
/** Boundary after `k` lines: where a marker sits once k lines are behind it. */
const edge = (k: number) => TOP - PITCH / 2 + k * PITCH;

/** Frame at which line i starts: an avalanche that keeps its pace. */
const born = (i: number) => 6 + 120 * Math.pow(i / (N - 1), 0.92);
/** Lines produced so far (continuous). */
const produced = (f: number) => (f < 6 ? 0 : Math.min(N, 1 + (N - 1) * Math.pow(Math.min(1, (f - 6) / 120), 1 / 0.92)));
/** Lines read: about one for five produced. */
const READ = 6;
const read = (f: number) => READ * prog(f, 10, 188, GLIDE);
/** Lines verified: starts late, stays behind. */
const VERIFIED = 2;
const verified = (f: number) => VERIFIED * prog(f, 96, 196, GLIDE);

function Marker({ y, label, color, opacity }: { y: number; label: string; color: string; opacity: number }) {
  return (
    <>
      <Label x={LABEL_R - 300} y={y - 27} size={44} color={color} opacity={opacity} style={{ width: 300, textAlign: 'right' }}>
        {label}
      </Label>
      <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0, opacity }}>
        <path d={`M${TICK[0]} ${y} H${TICK[1]}`} stroke={color} strokeWidth={4} fill="none" />
      </svg>
    </>
  );
}

export function H3Avalanche() {
  const f = useCurrentFrame();
  const r = read(f);
  const v = verified(f);
  const p = produced(f);
  const braceT = prog(f, 150, 180, DRAW);
  const fade = (a: number, d = 14) => prog(f, a, a + d, OUT);

  return (
    <AbsoluteFill style={frameStyle}>
      <Svg>
        {LENS.map((len, i) => {
          const t = prog(f, born(i), born(i) + 7, OUT);
          if (t <= 0) return null;
          const readT = Math.min(1, Math.max(0, r - i));
          const checkT = Math.min(1, Math.max(0, v - i));
          const color = checkT > 0 ? interpolateColors(checkT, [0, 1], [C.mute, C.ink]) : interpolateColors(readT, [0, 1], [C.rule, C.mute]);
          const y = lineY(i);
          return <path key={i} d={`M${X} ${y} H${X + len * t}`} stroke={color} strokeWidth={8} fill="none" />;
        })}
        <Stroke d={braceD(BRACE_X, lineY(N - 1) + 4, BRACE_X, edge(VERIFIED) + 6, 34)} t={braceT} color={C.accent} w={4} />
      </Svg>

      <Marker y={edge(p)} label="Produire" color={C.mute} opacity={fade(20)} />
      <Marker y={edge(r)} label="Lire" color={C.ink} opacity={fade(10)} />
      <Marker y={edge(v)} label="Vérifier" color={C.accent} opacity={fade(98)} />

      {/* The margin between reading and producing: how much faster the machine writes. */}
      <div style={{ position: 'absolute', left: LABEL_R - 520, top: 520, width: 520, textAlign: 'right', opacity: fade(132, 18) }}>
        <Label x={0} y={0} size={64} style={{ position: 'relative', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
          ~5× à ~38×
        </Label>
        <Label x={0} y={0} size={44} style={{ position: 'relative', marginTop: 4 }}>
          plus vite
        </Label>
        <Label x={0} y={0} size={34} color={C.mute} style={{ position: 'relative', marginTop: 14, lineHeight: 1.25 }}>
          estimation génération
          <br />
          vs lecture adulte
        </Label>
      </div>

      <Label x={BRACE_X + 58} y={(edge(VERIFIED) + lineY(N - 1)) / 2 - 36} size={56} color={C.accent} opacity={fade(168)}>
        Reste à vérifier
      </Label>
    </AbsoluteFill>
  );
}
