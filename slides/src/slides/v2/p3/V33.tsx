// V33 · 3.5·a–c — iconic closing wisdom slide, progressive in 3 clicks.
// Step 0: crisp lead contrasting fast-to-catch-up tools vs durable foundations.
// Step 1: 2-column visual — left "généraliste / éponge" + copper bar against
// hasty AI-fueled opinions; right "D’abord, de vrais humains" with a diverging
// fork (grey wandering path alone with AI vs direct arrow to an experienced eye
// that spots the flaw and sees the simpler solution).
// Step 2: full-width rule & closing copper punchline "Gardez vos petites obsessions".
import { Arrow, Dot, Ink, Line, Path, Txt } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';

// Grey wandering loop diverging upward from the problem dot (1176, 616) to (1326, 540).
const WANDER_D = 'M 1184 610 C 1216 572, 1252 598, 1244 568 C 1236 538, 1278 584, 1290 554 C 1298 534, 1310 546, 1326 540';

export function V33({ step }: SlideProps) {
  return (
    <>
      <Ink>
        {/* Step 1: band divider, column divider, left copper bar, right diverging fork */}
        <Line x1={140} y1={406} x2={1780} y2={406} color="rule" w={2} show={step >= 1} delay={0.04} dur={0.42} />
        <Line x1={960} y1={436} x2={960} y2={768} color="rule" w={2} show={step >= 1} delay={0.1} dur={0.38} />
        <Line x1={140} y1={636} x2={140} y2={742} color="accent" w={8} show={step >= 1} delay={0.32} dur={0.3} />

        {/* Right visual fork: problem dot -> grey wandering upper path vs crisp straight lower arrow */}
        <Dot cx={1176} cy={616} r={9} color="ink" show={step >= 1} delay={0.32} />
        <Path d={WANDER_D} color="rule" w={4} show={step >= 1} delay={0.42} dur={0.62} />
        <Arrow pts={[[1188, 624], [1322, 686]]} color="ink" w={5} head={14} show={step >= 1} delay={0.82} dur={0.38} />

        {/* Step 2: full-width closing rule */}
        <Line x1={140} y1={816} x2={1780} y2={816} color="rule" w={2} show={step >= 2} delay={0.04} dur={0.45} />
      </Ink>

      {/* Step 0: crisp lead */}
      <Txt x={960} y={270} align="center" size={42} color="mute" delay={0.04}>
        Les outils se rattrapent vite.
      </Txt>
      <Txt x={960} y={330} align="center" size={42} delay={0.2}>
        Pas <span style={{ color: 'var(--accent)' }}>les bases de prépa et d’école</span>, ni défendre un raisonnement.
      </Txt>

      {/* Step 1: Left column — généraliste, curieux, éponge */}
      <Txt x={140} y={436} size={42} lh={1.2} show={step >= 1} delay={0.14} style={{ whiteSpace: 'pre' }}>
        {'Rester généraliste, curieux,\nune « éponge »'}
      </Txt>
      <Txt x={140} y={554} size={34} color="mute" show={step >= 1} delay={0.24}>
        S’imprégner · confronter à son expérience
      </Txt>
      <Txt x={172} y={634} size={38} color="accent" show={step >= 1} delay={0.4}>
        Avec l’IA&#8239;: pas d’opinion trop vite
      </Txt>
      <Txt x={172} y={692} size={34} color="mute" show={step >= 1} delay={0.48}>
        elle défend aussi bien une mauvaise idée
      </Txt>

      {/* Step 1: Right column — D'abord, de vrais humains */}
      <Txt x={1020} y={436} size={42} show={step >= 1} delay={0.26}>
        D’abord, de vrais humains
      </Txt>
      <Txt x={1020} y={594} size={32} color="mute" show={step >= 1} delay={0.34}>
        Problème
      </Txt>

      <Txt x={1346} y={504} size={34} color="mute" show={step >= 1} delay={0.62}>
        Seul avec l’IA
      </Txt>
      <Txt x={1346} y={548} size={32} color="mute" style={{ fontStyle: 'italic' }} show={step >= 1} delay={0.7}>
        piste bancale ou compliquée
      </Txt>

      <Txt x={1346} y={650} size={36} show={step >= 1} delay={0.96}>
        Regard expérimenté
      </Txt>
      <Txt x={1346} y={698} size={32} color="accent" show={step >= 1} delay={1.06}>
        voit le défaut · trouve plus simple
      </Txt>

      {/* Step 2: closing copper punchline, standing alone */}
      <Txt x={960} y={874} align="center" size={64} color="accent" style={{ letterSpacing: '-0.025em' }} show={step >= 2} delay={0.16}>
        Gardez vos petites obsessions
      </Txt>
    </>
  );
}
