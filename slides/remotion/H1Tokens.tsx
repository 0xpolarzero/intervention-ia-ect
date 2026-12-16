// H1 · 1.1·b · 3,6 s — a sentence is cut into tokens; three times, a few
// candidate tokens appear and one is drawn into the text; the same input then
// shows two different continuations. Illustration only: no probabilities shown.
import { AbsoluteFill, interpolateColors, useCurrentFrame } from 'remotion';
import { H1L, Token, inputMargin, rowStyle } from '../src/hero/h1';
import { GLIDE, Label, mix, prog } from './kit';
import { C, frame as frameStyle } from './theme';

/** First frame of each generation cycle. */
const CYCLE = [54, 90, 126];
const DIVERGE = 162;

function Slot({ k, f }: { k: number; f: number }) {
  const { words, pick } = H1L.cycles[k];
  const s = CYCLE[k];
  const appear = (j: number) => prog(f, s + j * 3, s + 14 + j * 3);
  // The drawn token darkens first, the others leave, then it moves into the line.
  const pickT = prog(f, s + 14, s + 20);
  const leave = prog(f, s + 18, s + 25);
  const sel = prog(f, s + 21, s + 35, GLIDE);
  const offset = (j: number) => (j - 1) * H1L.cand;
  return (
    <span style={{ position: 'relative', marginLeft: k === 0 ? 0 : H1L.gap }}>
      {words.map((w, j) =>
        j === pick ? null : (
          <span
            key={w}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              color: C.mute,
              opacity: appear(j) * (1 - leave),
              transform: `translateY(${offset(j)}px)`,
            }}
          >
            {w}
          </span>
        ),
      )}
      <Token
        text={words[pick]}
        margin={0}
        bracket={prog(f, s + 30, s + 40)}
        color={interpolateColors(pickT, [0, 1], [C.mute, C.ink])}
        style={{ display: 'inline-block', opacity: appear(pick), transform: `translateY(${offset(pick) * (1 - sel)}px)` }}
      />
    </span>
  );
}

export function H1Tokens() {
  const f = useCurrentFrame();
  const appear = prog(f, 0, 20);
  const split = prog(f, 18, 50, GLIDE);
  const div = prog(f, DIVERGE, DIVERGE + 28, GLIDE);
  const fork = prog(f, DIVERGE + 4, DIVERGE + 28);
  const alt = prog(f, DIVERGE + 12, DIVERGE + 36);
  const mid = H1L.lineH / 2;
  const g = H1L.gap;
  // Fork drawn from the end of the input (x = 0 here) to the start of each continuation.
  const branch = (dir: 1 | -1) =>
    `M${g / 2} ${mid} C${g + 22} ${mid} ${g + 26} ${mid + dir * H1L.dy} ${g + H1L.dx - 10} ${mid + dir * H1L.dy}`;

  return (
    <AbsoluteFill style={frameStyle}>
      <Label x={H1L.x} y={364} size={36} color={C.mute} opacity={prog(f, 30, 46)}>
        Tokens
      </Label>
      <div style={{ ...rowStyle, opacity: appear, transform: appear < 1 ? `translateY(${(1 - appear) * 8}px)` : undefined }}>
        {H1L.input.map(([t], i) => (
          <Token key={i} text={t} margin={inputMargin(i, split)} bracket={prog(f, 26 + i * 3, 38 + i * 3)} />
        ))}
        <div style={{ position: 'relative', marginLeft: g }}>
          <svg width={1} height={1} style={{ position: 'absolute', left: -g, top: 0, overflow: 'visible' }}>
            {fork > 0 && (
              <>
                {([-1, 1] as const).map((dir) => (
                  <path
                    key={dir}
                    d={branch(dir)}
                    pathLength={1}
                    fill="none"
                    stroke={C.ink}
                    strokeWidth={4}
                    strokeDasharray={fork >= 1 ? undefined : `${fork} 2`}
                  />
                ))}
                <circle cx={g / 2} cy={mid} r={8 * Math.min(1, fork * 3)} fill={C.accent} />
              </>
            )}
          </svg>
          <div style={{ display: 'flex', transform: `translate(${H1L.dx * div}px, ${-H1L.dy * div}px)` }}>
            {H1L.cycles.map((_, k) => (
              <Slot key={k} k={k} f={f} />
            ))}
          </div>
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              display: 'flex',
              opacity: alt,
              transform: `translate(${mix(H1L.dx - 24, H1L.dx, alt)}px, ${H1L.dy}px)`,
            }}
          >
            {H1L.alt.map((w, i) => (
              <Token key={i} text={w} margin={i ? g : 0} bracket={prog(f, DIVERGE + 26 + i * 3, DIVERGE + 38 + i * 3)} />
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
