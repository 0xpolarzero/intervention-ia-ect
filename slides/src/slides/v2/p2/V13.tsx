// V13 · 2.1·c — the H3 clip: text is produced far faster than it can be read,
// let alone checked. Once the clip settles, the anchor underneath: reading is
// not checking, and the question to ask before prompting.
import { useCallback, useState } from 'react';
import { HeroVideo } from '../../../engine/HeroVideo';
import { useMo } from '../../../engine/motion';
import { Txt } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';

export function V13({ step }: SlideProps) {
  const mo = useMo();
  const [clipDone, setClipDone] = useState(false);
  const onFinal = useCallback(() => setClipDone(true), []);
  // The H3 drawing ends at y ≈ 853: the anchor sits below it.
  const anchor = clipDone || !mo.fwd;
  return (
    <>
      <HeroVideo id="H3" show play={mo.fwd && step === 0} onFinal={onFinal} />
      <Txt x={960} y={884} align="center" size={36} color="mute" show={anchor} delay={0.08}>
        Lire ≠ vérifier · sinon : du slop
      </Txt>
      <Txt x={960} y={936} align="center" size={48} color="accent" show={anchor} delay={0.3}>
        Toujours se demander avant : comment je vérifie ?
      </Txt>
    </>
  );
}
