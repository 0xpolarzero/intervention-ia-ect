// V32 · 3.4·a–c — progressive 3-step introduction to vibe coding.
// Step 0: crisp definition + disarming starter prompt quote.
// Step 1: 3 outlined cards ("L’âge d’or des mini-outils perso ≠ remplacer un ingénieur").
// Step 2: bottom copper-rail punchline on immediate verification & agent steering.
import { Box, Ink, Line, Txt } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';

const CARDS = [
  { x: 140, tag: 'Réviser', text: 'Quiz ou flashcards sur votre cours' },
  { x: 702, tag: 'Présenter', text: 'Visualiser des données d’exposé' },
  { x: 1264, tag: 'Gagner du temps', text: 'Automatiser une tâche répétitive' },
] as const;

const CARD_Y = 522;
const CARD_W = 516;
const CARD_H = 204;

export function V32({ step }: SlideProps) {
  return (
    <>
      <Ink>
        {/* Step 1: divider + 3 crisp outlined cards with top copper tick */}
        <Line x1={140} y1={418} x2={1780} y2={418} color="rule" w={2} show={step >= 1} delay={0.04} dur={0.42} />
        {CARDS.map((c, i) => (
          <g key={c.tag}>
            <Box x={c.x} y={CARD_Y} w={CARD_W} h={CARD_H} color="rule" sw={3} show={step >= 1} delay={0.14 + i * 0.14} dur={0.45} />
            <Line x1={c.x} y1={CARD_Y} x2={c.x + 88} y2={CARD_Y} color="accent" w={6} show={step >= 1} delay={0.22 + i * 0.14} dur={0.28} />
          </g>
        ))}

        {/* Step 2: bottom copper left rail */}
        <Line x1={140} y1={788} x2={140} y2={954} color="accent" w={10} show={step >= 2} delay={0.06} dur={0.38} />
      </Ink>

      {/* Step 0: definition & starter quote */}
      <Txt x={960} y={270} align="center" size={42} delay={0.04}>
        Utiliser un <span style={{ color: 'var(--accent)' }}>agent IA</span> pour assembler un petit outil ou un mini-site
      </Txt>
      <Txt x={960} y={342} align="center" size={36} color="mute" style={{ fontStyle: 'italic' }} delay={0.22}>
        « Je n’y connais rien, explique-moi étape par étape »
      </Txt>

      {/* Step 1: 3 mini-tool cards */}
      <Txt x={140} y={446} size={38} show={step >= 1} delay={0.08}>
        L’âge d’or des mini-outils personnalisés
      </Txt>

      {CARDS.map((c, i) => (
        <div key={c.tag}>
          <Txt x={c.x + 34} y={CARD_Y + 26} size={32} color="accent" show={step >= 1} delay={0.24 + i * 0.14}>
            {c.tag}
          </Txt>
          <Txt x={c.x + 34} y={CARD_Y + 78} w={CARD_W - 68} size={38} lh={1.26} show={step >= 1} delay={0.32 + i * 0.14}>
            {c.text}
          </Txt>
        </div>
      ))}

      {/* Step 2: copper-rail punchline */}
      <Txt x={184} y={786} size={42} color="accent" show={step >= 2} delay={0.14}>
        Le meilleur terrain d’entraînement
      </Txt>
      <Txt x={184} y={848} size={38} show={step >= 2} delay={0.24}>
        Vérification immédiate&#8239;: ça marche ou ça casse
      </Txt>
      <Txt x={184} y={906} size={36} color="mute" show={step >= 2} delay={0.34}>
        + apprendre à formuler clairement ce que vous voulez à un agent
      </Txt>
    </>
  );
}
