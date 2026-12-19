// V09 · 1.5·a–b — what you send leaves for outside servers, where it may be
// used for training and may leak (a); you are the only filter before it
// leaves, hence the rule to keep (b).
import { Arrow, Box, CopperDot, Ink, Line, Txt } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';

const SRV = { x: 840, y: 316, w: 920, h: 350 };

export function V09({ step }: SlideProps) {
  const b = step >= 1;
  return (
    <>
      <Ink>
        <Arrow pts={[[560, 470], [820, 470]]} w={4} head={16} delay={0.25} dur={0.45} />
        <Box x={SRV.x} y={SRV.y} w={SRV.w} h={SRV.h} sw={4} delay={0.45} dur={0.7} />
        <CopperDot cx={904} cy={452} r={10} delay={0.9} />
        <CopperDot cx={904} cy={566} r={10} delay={1.2} />
        <Line x1={690} y1={396} x2={690} y2={544} color="accent" w={8} show={b} delay={0.05} dur={0.35} />
        <Box x={140} y={754} w={1640} h={150} sw={3} color="accent" show={b} delay={0.3} dur={0.7} />
      </Ink>

      <Txt x={140} y={420} size={46} delay={0.02}>
        Votre contexte
      </Txt>
      <Txt x={140} y={482} size={34} color="mute" delay={0.12}>
        (messages, fichiers)
      </Txt>
      <Txt x={884} y={336} size={46} delay={0.6}>
        Serveurs extérieurs
      </Txt>
      <Txt x={934} y={424} size={40} delay={0.95}>
        Entraînement actif par défaut
      </Txt>
      <Txt x={934} y={478} size={34} color="mute" delay={1.0}>
        souvent sur comptes gratuits
      </Txt>
      <Txt x={934} y={538} size={40} delay={1.25}>
        Bugs et fuites possibles
      </Txt>
      <Txt x={934} y={592} size={34} color="mute" delay={1.3}>
        même quand le réglage est désactivé
      </Txt>

      <Txt x={690} y={556} align="center" w={240} size={32} color="accent" show={b} delay={0.2}>
        votre filtre
      </Txt>
      <Txt x={960} y={802} align="center" size={48} show={b} delay={0.6}>
        « Ne rien envoyer que vous ne voudriez pas voir ressortir un jour. »
      </Txt>
    </>
  );
}
