// V31 · 3.3·c–d — two-band progressive build on how recruiting is adapting.
// Step 0: explosion of standardized applications & AI cheating suspicions ->
// cover letters & unsupervised remote exercises become less discriminating.
// Step 1: two trends — (1) in-person / live situations (linked in copper to
// colles & admission orals) and (2) supervised tests with AI allowed.
import { Arrow, Ink, Line, Txt } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';

export function V31({ step }: SlideProps) {
  return (
    <>
      <Ink>
        {/* Top band: copper rail on causes -> arrow -> consequence */}
        <Line x1={140} y1={298} x2={140} y2={454} color="accent" w={8} delay={0.08} dur={0.36} />
        <Arrow pts={[[980, 376], [1088, 376]]} color="rule" w={4} head={16} delay={0.44} dur={0.3} />

        {/* Step 1: band divider, column divider & copper colles arrow */}
        <Line x1={140} y1={524} x2={1780} y2={524} color="rule" w={2} show={step >= 1} delay={0.04} dur={0.42} />
        <Line x1={960} y1={564} x2={960} y2={952} color="rule" w={2} show={step >= 1} delay={0.14} dur={0.38} />
        <Arrow pts={[[140, 846], [206, 846]]} color="accent" w={5} head={14} show={step >= 1} delay={0.48} dur={0.28} />
      </Ink>

      {/* Step 0: causes -> consequence */}
      <Txt x={180} y={306} size={42} delay={0.16}>
        Explosion des candidatures standardisées
      </Txt>
      <Txt x={180} y={388} size={42} color="accent" delay={0.3}>
        Soupçons de triche avec l’IA
      </Txt>

      <Txt x={1126} y={308} w={650} size={40} lh={1.32} delay={0.6}>
        Lettres de motivation et exercices non supervisés à distance moins discriminants
      </Txt>

      {/* Step 1: Left column — 1 · Présentiel & mises en situation */}
      <Txt x={140} y={572} size={42} show={step >= 1} delay={0.12}>
        <span style={{ color: 'var(--accent)' }}>1 ·</span> Présentiel &amp; mises en situation
      </Txt>

      <Txt x={140} y={660} w={760} size={42} lh={1.32} show={step >= 1} delay={0.28}>
        Sonder votre raisonnement étape par étape, en direct
      </Txt>

      <Txt x={228} y={820} size={42} color="accent" show={step >= 1} delay={0.6}>
        Vos colles &amp; oraux d’admission
      </Txt>
      <Txt x={228} y={878} size={34} color="mute" show={step >= 1} delay={0.68}>
        la prépa vous y entraîne déjà
      </Txt>

      {/* Step 1: Right column — 2 · Épreuves supervisées avec IA */}
      <Txt x={1020} y={572} size={42} show={step >= 1} delay={0.34}>
        <span style={{ color: 'var(--accent)' }}>2 ·</span> Épreuves supervisées{' '}
        <em style={{ fontStyle: 'italic' }}>avec</em> IA
      </Txt>

      <Txt x={1020} y={660} w={760} size={42} lh={1.32} show={step >= 1} delay={0.48}>
        Observer en direct comment vous guidez et vérifiez l’outil
      </Txt>

      <Txt x={1020} y={820} w={760} size={36} color="mute" lh={1.34} show={step >= 1} delay={0.64}>
        Poser le cadre · repérer les erreurs · défendre vos choix
      </Txt>
    </>
  );
}
