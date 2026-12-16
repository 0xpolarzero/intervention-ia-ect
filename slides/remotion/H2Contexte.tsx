// H2 · 1.2·a · 3,8 s — the application gathers question, history and files
// into one context and sends it to the model; an answer comes back and joins
// the history; on the next turn the longer context is sent again to the very
// same model, which never moves.
import { AbsoluteFill, interpolateColors, useCurrentFrame } from 'remotion';
import { braceD } from '../src/engine/geometry';
import { H2L } from '../src/hero/h2';
import { DRAW, GLIDE, Head, Label, Stroke, Svg, mix, prog } from './kit';
import { C, frame as frameStyle } from './theme';

const { lineX, lineW, len, send, back, model: M } = H2L;

/** A context line growing from the left (t = drawn fraction). */
function Bar({ y, length, t, color, x = lineX, w = lineW, opacity = 1 }: { y: number; length: number; t: number; color: string; x?: number; w?: number; opacity?: number }) {
  if (t <= 0) return null;
  return <div style={{ position: 'absolute', left: x, top: y - w / 2, width: length * t, height: w, background: color, opacity }} />;
}

/** The context as it travels: a compact stack, clipped where it enters the model. */
function Packet({ rows, x, opacity }: { rows: string[]; x: number; opacity: number }) {
  const pitch = 10;
  const h = rows.length * pitch;
  return (
    <div style={{ position: 'absolute', left: send.x0 - 10, top: send.y - 120, width: M.x - (send.x0 - 10) - 2, height: 240, overflow: 'hidden' }}>
      {rows.map((c, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: x - (send.x0 - 10),
            top: 120 - h / 2 + i * pitch + pitch / 2 - 3,
            width: 110,
            height: 5,
            background: c,
            opacity,
          }}
        />
      ))}
    </div>
  );
}

const PACKET_1 = [C.ink, C.mute, C.mute, C.rule, C.rule];
const PACKET_2 = [C.ink, C.mute, C.mute, C.mute, C.mute, C.rule, C.rule];

export function H2Contexte() {
  const f = useCurrentFrame();
  const lbl = (a: number) => prog(f, a, a + 14);

  // Turn 1
  const p1 = prog(f, 58, 92, GLIDE);
  const p1o = prog(f, 54, 60);
  // Answer back
  const backLine = prog(f, 96, 110, DRAW);
  const ans = prog(f, 98, 124, GLIDE);
  const ansFade = 1 - prog(f, 118, 126);
  const r1 = prog(f, 118, 132, DRAW);
  // The first question becomes history; a new question is asked.
  const q1 = prog(f, 132, 150, GLIDE);
  const q2 = prog(f, 140, 156, DRAW);
  // Turn 2: a longer context, the same model.
  const p2 = prog(f, 158, 196, GLIDE);
  const p2o = prog(f, 154, 160);

  const { brace } = H2L;
  return (
    <AbsoluteFill style={frameStyle}>
      {/* The model: drawn from the first frame and never animated. */}
      <Svg>
        <rect x={M.x} y={M.y} width={M.w} height={M.h} fill="none" stroke={C.ink} strokeWidth={5} />
        <Stroke d={braceD(brace.x, brace.y1, brace.x, brace.y0, brace.depth)} t={prog(f, 30, 50, DRAW)} color={C.accent} w={4} />
        <Stroke d={`M${send.x0} ${send.y} H${send.x1}`} t={prog(f, 50, 64, DRAW)} w={4} />
        <Head x={send.x1} y={send.y} angle={0} t={prog(f, 60, 66)} />
        <Stroke d={`M${back.x0} ${back.y} H${back.x1}`} t={backLine} color={C.mute} w={3} />
        <Head x={back.x1} y={back.y} angle={Math.PI} t={prog(f, 106, 112)} color={C.mute} w={3} size={15} />
      </Svg>
      <Label x={M.x} y={M.y + M.h / 2 - 32} size={52} style={{ width: M.w, textAlign: 'center' }}>
        Modèle figé
      </Label>

      <Label x={160} y={292} size={44} opacity={lbl(0)}>
        Application
      </Label>
      {[
        ['Question', H2L.question],
        ['Historique', H2L.history[0]],
        ['Fichiers', H2L.files[0]],
      ].map(([t, y], i) => (
        <Label key={t} x={H2L.labelR - 400} y={(y as number) - 25} size={40} opacity={lbl(4 + i * 5)} style={{ width: 400, textAlign: 'right' }}>
          {t}
        </Label>
      ))}

      {/* Question 1 slides into the history; question 2 takes its place. */}
      <Bar
        y={mix(H2L.question, H2L.history[2], q1)}
        length={mix(len.question, len.history[2], q1)}
        t={prog(f, 6, 22, DRAW)}
        color={interpolateColors(q1, [0, 1], [C.ink, C.mute])}
      />
      <Bar y={H2L.question} length={len.question} t={q2} color={C.ink} />
      <Bar y={H2L.history[0]} length={len.history[0]} t={prog(f, 10, 26, DRAW)} color={C.mute} />
      <Bar y={H2L.history[1]} length={len.history[1]} t={prog(f, 13, 29, DRAW)} color={C.mute} />
      <Bar y={H2L.history[3]} length={len.history[3]} t={r1} color={C.mute} />
      <Bar y={H2L.files[0]} length={len.files[0]} t={prog(f, 16, 32, DRAW)} color={C.rule} />
      <Bar y={H2L.files[1]} length={len.files[1]} t={prog(f, 19, 35, DRAW)} color={C.rule} />

      <Label x={send.x0 + 30} y={send.y - 104} size={44} color={C.accent} opacity={lbl(40)}>
        Contexte
      </Label>
      <Label x={back.x1 + 30} y={back.y + 14} size={34} color={C.mute} opacity={lbl(100)}>
        Réponse
      </Label>

      {f >= 54 && f < 96 && <Packet rows={PACKET_1} x={mix(send.x0 + 6, M.x + 20, p1)} opacity={p1o} />}
      {f >= 154 && f < 200 && <Packet rows={PACKET_2} x={mix(send.x0 + 6, M.x + 20, p2)} opacity={p2o} />}
      {f >= 96 && f < 128 && (
        <div style={{ position: 'absolute', left: back.x1, top: back.y - 60, width: M.x - back.x1 - 2, height: 120, overflow: 'hidden' }}>
          <div
            style={{
              position: 'absolute',
              left: mix(M.x + 10, back.x1 + 20, ans) - back.x1,
              top: 60 - 16 - 3,
              width: 110,
              height: 6,
              background: C.mute,
              opacity: ansFade,
            }}
          />
        </div>
      )}
    </AbsoluteFill>
  );
}
