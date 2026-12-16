// H5 · 4.4·b · 2,8 s — starts on the exact image of 4.4·a (CV → software
// reading → human review). The reading chain clears, its first arrow stretches
// towards an "extracted text" column, and every line of the CV is copied there
// as plain text: same size, same grey, no layout. Last, the line written in
// white on the page comes out of its blank area and shows in copper,
// "Texte caché"; a dotted outline marks where it sat on the CV.
import { AbsoluteFill, interpolateColors, useCurrentFrame } from 'remotion';
import { H5L, extractY, lineBox } from '../src/slides/p34/h5';
import { DRAW, GLIDE, Head, Label, Stroke, Svg, mix, prog } from './kit';
import { C, frame as frameStyle } from './theme';

const { sheet, rows, chain, hidden, extract, headSize } = H5L;
const PLAIN = { w: 5, color: C.mute };
const HIDDEN_ROW = rows.length;
/** First frame of each row's flight; rows leave the CV one after another. */
const start = (i: number) => 24 + i * 6;
const FLIGHT = 34;

/** A text line drawn as a bar, as the deck's Line draws it (butt caps). */
function Bar({ x, y, len, w, color }: { x: number; y: number; len: number; w: number; color: string }) {
  return <path d={`M${x} ${y} L${x + len} ${y}`} fill="none" stroke={color} strokeWidth={w} strokeLinecap="butt" />;
}

export function H5TexteCache() {
  const f = useCurrentFrame();
  const chainOut = 1 - prog(f, 0, 16);
  const stretch = prog(f, 12, 40, GLIDE);
  const arrowEnd = mix(chain.arrow1[1], extract.arrowEnd, stretch);
  const header = prog(f, 18, 34);
  const hp = prog(f, 98, 132, GLIDE);
  const hiddenIn = prog(f, 98, 114);
  const outline = prog(f, 128, 150, DRAW);
  const hiddenTop = (y: number) => y - lineBox(hidden.size) / 2;
  const box = hidden.box;

  return (
    <AbsoluteFill style={frameStyle}>
      <Svg>
        {/* The CV itself never moves: what a reader sees on the page. */}
        <rect x={sheet.x} y={sheet.y} width={sheet.w} height={sheet.h} fill="none" stroke={C.ink} strokeWidth={sheet.sw} />
        {rows.map((r, i) => (r.kind === 'bar' ? <Bar key={i} x={r.x} y={r.y} len={r.len} w={r.w} color={C[r.color]} /> : null))}
        {outline > 0 && (
          <rect
            x={box.x}
            y={box.y}
            width={box.w}
            height={box.h}
            fill="none"
            stroke={C.mute}
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray="0.1 12"
            opacity={outline}
          />
        )}

        {/* 4.4·a chain: the first arrow stretches into the extraction arrow, the rest clears. */}
        <Stroke d={`M${chain.arrow1[0]} ${chain.y} H${arrowEnd}`} t={1} w={4} />
        <Head x={arrowEnd} y={chain.y} angle={0} t={1} w={4} />
        <g opacity={chainOut}>
          <Stroke d={`M${chain.arrow2[0]} ${chain.y} H${chain.arrow2[1]}`} t={1} w={4} />
          <Head x={chain.arrow2[1]} y={chain.y} angle={0} t={1} w={4} />
        </g>

        {/* Bars copied to the extracted text: same thin grey, no hierarchy. */}
        {rows.map((r, i) => {
          if (r.kind !== 'bar') return null;
          const p = prog(f, start(i), start(i) + FLIGHT, GLIDE);
          if (f < start(i)) return null;
          return (
            <Bar
              key={i}
              x={mix(r.x, extract.x, p)}
              y={mix(r.y, extractY(i), p)}
              len={r.len}
              w={mix(r.w, PLAIN.w, p)}
              color={interpolateColors(p, [0, 1], [C[r.color], PLAIN.color])}
            />
          );
        })}
      </Svg>

      {rows.map((r, i) =>
        r.kind === 'word' ? (
          <Label key={i} x={r.x} y={r.top} size={headSize}>
            {r.text}
          </Label>
        ) : null,
      )}
      {rows.map((r, i) => {
        if (r.kind !== 'word' || f < start(i)) return null;
        const p = prog(f, start(i), start(i) + FLIGHT, GLIDE);
        return (
          <Label
            key={`copy-${i}`}
            x={mix(r.x, extract.x, p)}
            y={mix(r.top, extractY(i) - lineBox(headSize) / 2, p)}
            size={headSize}
            color={interpolateColors(p, [0, 1], [C.ink, PLAIN.color])}
          >
            {r.text}
          </Label>
        );
      })}

      <Label x={chain.read.x - 900} y={chain.y - 27} size={chain.labelSize} opacity={chainOut} style={{ width: 1800, textAlign: 'center' }}>
        {chain.read.text}
      </Label>
      <Label x={chain.human.x - 900} y={chain.y - 27} size={chain.labelSize} opacity={chainOut} style={{ width: 1800, textAlign: 'center' }}>
        {chain.human.text}
      </Label>
      <Label x={chain.note.x - 900} y={chain.note.y} size={chain.noteSize} color={C.mute} opacity={chainOut} style={{ width: 1800, textAlign: 'center' }}>
        {chain.note.text}
      </Label>

      <Label x={extract.x} y={extract.header} size={40} color={C.mute} opacity={header}>
        Texte extrait
      </Label>
      {/* White on white on the page; once extracted, nothing hides it. */}
      {f >= 98 && (
        <Label
          x={mix(hidden.x, extract.x, hp)}
          y={mix(hiddenTop(hidden.y), hiddenTop(extractY(HIDDEN_ROW)), hp)}
          size={hidden.size}
          color={C.accent}
          opacity={hiddenIn}
        >
          Texte caché
        </Label>
      )}
    </AbsoluteFill>
  );
}
