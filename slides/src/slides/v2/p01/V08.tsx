// V08 · 1.4·a–b — a chat is one round trip, you → model → answer (a); an
// agent gives the model tools it calls back and forth, step after step, until
// the task is done (b).
import { Arrow, Box, Ink, Line, Path, Txt, headD } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';

const CHAT_Y = 370;
const CHAT_H = 92;
const CHAT = [
  { x: 480, w: 340, label: 'Vous écrivez' },
  { x: 940, w: 280, label: 'Modèle' },
  { x: 1340, w: 340, label: 'Une réponse' },
];
const MODEL = { x: 480, y: 676, w: 300, h: 104 };
const TOOL = { x: 1080, w: 520, h: 80 };
const TOOLS = [
  { y: 576, label: 'Chercher sur le web' },
  { y: 676, label: 'Lire / modifier des fichiers' },
  { y: 776, label: 'Exécuter du code' },
];

export function V08({ step }: SlideProps) {
  const b = step >= 1;
  const my = MODEL.y + MODEL.h / 2;
  const mx = MODEL.x + MODEL.w;
  return (
    <>
      <Ink>
        {CHAT.map((c, i) => (
          <Box key={i} x={c.x} y={CHAT_Y} w={c.w} h={CHAT_H} sw={i === 1 ? 5 : 3} delay={0.1 + i * 0.35} dur={0.5} />
        ))}
        <Arrow pts={[[830, CHAT_Y + CHAT_H / 2], [930, CHAT_Y + CHAT_H / 2]]} w={3} head={14} delay={0.4} dur={0.3} />
        <Arrow pts={[[1230, CHAT_Y + CHAT_H / 2], [1330, CHAT_Y + CHAT_H / 2]]} w={3} head={14} delay={0.75} dur={0.3} />

        <Line x1={140} y1={520} x2={1780} y2={520} color="rule" w={2} show={b} delay={0.02} dur={0.5} />
        <Box x={MODEL.x} y={MODEL.y} w={MODEL.w} h={MODEL.h} sw={5} color="accent" show={b} delay={0.2} dur={0.5} />
        {TOOLS.map((t, i) => {
          const ty = t.y + TOOL.h / 2;
          // Each tool link leaves the model at its own height so the return heads stay apart.
          const sy = my + (i - 1) * 32;
          const angle = Math.atan2(ty - sy, TOOL.x - 10 - (mx + 10));
          return (
            <g key={i}>
              <Box x={TOOL.x} y={t.y} w={TOOL.w} h={TOOL.h} sw={3} show={b} delay={0.45 + i * 0.12} dur={0.45} />
              <Arrow pts={[[mx + 10, sy], [TOOL.x - 10, ty]]} w={3} head={14} show={b} delay={0.7 + i * 0.12} dur={0.35} />
              <Path d={headD([mx + 10, sy], angle + Math.PI, 14)} w={3} join="miter" show={b} delay={0.95 + i * 0.12} dur={0.2} />
            </g>
          );
        })}
        {/* Loop under the model: it starts again after each tool result. */}
        <Arrow d="M700 788 C700 870 560 870 560 800" end={{ x: 560, y: 790, angle: -Math.PI / 2 }} color="accent" w={4} head={14} show={b} delay={1.2} dur={0.5} />
      </Ink>

      <Txt x={140} y={388} size={46} delay={0.02}>
        Un chat
      </Txt>
      {CHAT.map((c, i) => (
        <Txt key={i} x={c.x + c.w / 2} y={CHAT_Y + CHAT_H / 2 - 25} align="center" size={40} delay={0.25 + i * 0.35}>
          {c.label}
        </Txt>
      ))}

      <Txt x={140} y={700} size={46} color="accent" show={b} delay={0.1}>
        Un agent
      </Txt>
      <Txt x={MODEL.x + MODEL.w / 2} y={my - 27} align="center" size={44} show={b} delay={0.3}>
        Modèle
      </Txt>
      {TOOLS.map((t, i) => (
        <Txt key={i} x={TOOL.x + TOOL.w / 2} y={t.y + TOOL.h / 2 - 23} align="center" size={38} show={b} delay={0.55 + i * 0.12}>
          {t.label}
        </Txt>
      ))}
      <Txt x={1630} y={690} size={40} color="mute" show={b} delay={0.6}>
        Outils
      </Txt>
      <Txt x={730} y={830} size={32} color="accent" show={b} delay={1.4}>
        plusieurs étapes
      </Txt>
      <Txt x={960} y={930} align="center" size={40} show={b} delay={1.6}>
        → Enchaîne plusieurs actions <span style={{ color: 'var(--accent)' }}>seul</span> pour accomplir une tâche
      </Txt>
    </>
  );
}
