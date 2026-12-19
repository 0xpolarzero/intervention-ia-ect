// V16 · 2.3·c–d — reflex 3. C0: the H4 clip, a fragmented thread (−39 %)
// against a complete instruction in a blank thread. C1: the recipe, a
// throwaway first chat, a rewritten prompt, then a new conversation.
import { HeroVideo } from '../../../engine/HeroVideo';
import { useMo } from '../../../engine/motion';
import { Arrow, Box, Dotted, Ink, Scene, Txt, frameD } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';
import { it } from './kit';

const Y = 390;
const H = 250;
const MID = Y + H / 2;
const B1 = { x: 120, w: 440 };
const B2 = { x: 700, w: 520 };
const B3 = { x: 1360, w: 440 };
const cx = (b: { x: number; w: number }) => b.x + b.w / 2;

function Recipe() {
  return (
    <>
      <Ink>
        <Dotted d={frameD(B1.x, Y, B1.w, H)} color="mute" w={5} gap={14} delay={0.06} dur={0.6} />
        <Arrow pts={[[B1.x + B1.w + 20, MID], [B2.x - 20, MID]]} w={4} head={16} delay={0.45} dur={0.3} />
        <Box x={B2.x} y={Y} w={B2.w} h={H} sw={3} delay={0.6} dur={0.6} />
        <Arrow pts={[[B2.x + B2.w + 20, MID], [B3.x - 20, MID]]} w={4} head={16} delay={1.05} dur={0.3} />
        <Box x={B3.x} y={Y} w={B3.w} h={H} color="accent" sw={5} delay={1.2} dur={0.6} />
      </Ink>

      {[B1, B2, B3].map((b, i) => (
        <Txt key={b.x} x={cx(b)} y={322} align="center" size={36} color="mute" delay={0.1 + i * 0.55}>
          {i + 1}
        </Txt>
      ))}

      <Txt x={cx(B1)} y={Y + 52} align="center" size={48} delay={0.15}>
        1<sup style={{ fontSize: '0.55em' }}>er</sup> chat
      </Txt>
      <Txt x={cx(B1)} y={Y + 128} align="center" size={40} color="mute" delay={0.3}>
        = brouillon jetable
      </Txt>

      <Txt x={cx(B2)} y={Y + 46} align="center" w={460} size={38} lh={1.3} style={it} delay={0.75}>
        « Réécris-moi mon prompt amélioré avec ce qui manquait »
      </Txt>

      <Txt x={cx(B3)} y={Y + 34} align="center" size={52} color="accent" delay={1.35}>
        Nouvelle
        <br />
        conversation
      </Txt>
      <Txt x={cx(B3)} y={Y + 178} align="center" size={34} color="mute" style={it} delay={1.5}>
        sans l’erreur de départ
      </Txt>

      <Txt x={960} y={730} align="center" size={44} delay={1.75}>
        La consigne complète, posée d’un coup
      </Txt>
      <Txt x={960} y={800} align="center" size={36} color="mute" delay={1.9}>
        −39 % quand elle arrive par morceaux au fil des échanges
      </Txt>
    </>
  );
}

export function V16({ step }: SlideProps) {
  const mo = useMo();
  return (
    <Scene activeKey={step === 0 ? 'clip' : 'recipe'}>
      {step === 0 ? <HeroVideo id="H4" show play={mo.fwd && step === 0} /> : <Recipe />}
    </Scene>
  );
}
