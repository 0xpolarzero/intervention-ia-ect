// V15 · 2.3·a–b — reflexes 1 and 2, each with the prompt to copy. C0: make
// the implicit come out before the model writes. C1: spot the warning signs,
// and anchor the answer on one's own course documents.
import { Dot, Ink, Line, Txt } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';
import { Quote } from './kit';

const accent = { color: 'var(--accent)' } as const;
const B2 = 620;
const SIGNS = ['Ton trop assuré', 'Accord trop facile'] as const;

export function V15({ step }: SlideProps) {
  const c1 = step >= 1;
  return (
    <>
      {/* Reflex 1. */}
      <Txt x={120} y={290} size={48} delay={0.05}>
        <span style={accent}>1 ·</span> Faire sortir l’implicite <i>avant</i> qu’il rédige
      </Txt>
      <Quote x={124} y={384} w={1640} size={40} lines={2} delay={0.3}>
        « Avant de répondre, pose-moi 4 ou 5 questions sur mon niveau, ce que mon prof attend, les notions de cours à utiliser et
        ce que je dois éviter. »
      </Quote>

      <Ink>
        <Line x1={120} y1={574} x2={1800} y2={574} color="rule" w={2} show={c1} delay={0.04} dur={0.5} />
        {SIGNS.map((s, i) => (
          <Dot key={s} cx={132} cy={B2 + 167 + i * 54} r={6} color="ink" show={c1} delay={0.35 + i * 0.1} />
        ))}
      </Ink>

      {/* Reflex 2. */}
      <Txt x={120} y={B2} size={48} show={c1} delay={0.12}>
        <span style={accent}>2 ·</span> Repérer les alertes &amp; s’appuyer sur vos documents
      </Txt>
      <Txt x={120} y={B2 + 96} size={34} color="mute" show={c1} delay={0.28}>
        Signaux d’alerte
      </Txt>
      {SIGNS.map((s, i) => (
        <Txt key={s} x={152} y={B2 + 142 + i * 54} size={40} show={c1} delay={0.35 + i * 0.1}>
          {s}
        </Txt>
      ))}
      <Txt x={120} y={B2 + 258} size={40} color="accent" show={c1} delay={0.6}>
        → vérifier la source
      </Txt>

      <Quote x={720} y={B2 + 114} w={1044} size={44} lines={2} show={c1} delay={0.75}>
        « Réponds uniquement à partir de ces PDF en citant le passage exact. »
      </Quote>
    </>
  );
}
