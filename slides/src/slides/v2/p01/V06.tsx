// V06 · 1.2·a–d — the H2 clip shows the application re-sending the whole
// context to a frozen model (a); the slide then builds the three ways a
// context goes wrong, one column per click, each with an ECT example (b–d).
import { useCallback, useState } from 'react';
import { HeroVideo } from '../../../engine/HeroVideo';
import { useMo } from '../../../engine/motion';
import { Arrow, Ink, Line, Scene, Txt } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';

const W = 500;
const COLS = [
  { x: 380, head: '1 · Manquant', tag: '', ex: 'Plan sans la méthode du prof ni le niveau attendu', eff: 'il comble le vide en devinant' },
  { x: 960, head: '2 · Faux', tag: '(mauvaise piste)', ex: 'Mauvaise formule ou piste erronée au début', eff: 'toute la suite amplifie l’erreur' },
  { x: 1540, head: '3 · Inutile', tag: '(du bruit)', ex: '15 pages de cours ou long chat dispersé', eff: 'même vrai, hors sujet = il\u00a0«\u00a0divague\u00a0»' },
];

function Column({ i, show }: { i: number; show: boolean }) {
  const c = COLS[i];
  const copper = i === 1;
  return (
    <>
      <Ink>
        <Line x1={c.x - W / 2} y1={300} x2={c.x + W / 2} y2={300} color={copper ? 'accent' : 'ink'} w={copper ? 6 : 3} show={show} delay={0.02} dur={0.45} />
        <Arrow pts={[[c.x, 620], [c.x, 664]]} w={3} head={13} color="mute" show={show} delay={0.45} dur={0.3} />
      </Ink>
      <Txt x={c.x} y={322} align="center" size={48} show={show} delay={0.1}>
        {c.head}
      </Txt>
      <Txt x={c.x} y={386} align="center" size={36} color={copper ? 'accent' : 'mute'} show={show} delay={0.18}>
        {c.tag}
      </Txt>
      <Txt x={c.x} y={466} w={W} align="center" size={38} show={show} delay={0.3}>
        {c.ex}
      </Txt>
      <Txt x={c.x} y={676} w={W} align="center" size={40} color={copper ? 'accent' : 'ink'} show={show} delay={0.6}>
        {c.eff}
      </Txt>
    </>
  );
}

export function V06({ step }: SlideProps) {
  const mo = useMo();
  const [clipDone, setClipDone] = useState(false);
  const onFinal = useCallback(() => setClipDone(true), []);
  return (
    <>
      <Scene activeKey={step === 0 ? 'clip' : 'defects'}>
        {step === 0 ? (
          <HeroVideo id="H2" show play={mo.fwd && step === 0} onFinal={onFinal} />
        ) : (
          <>
            {COLS.map((_, i) => (
              <Column key={i} i={i} show={step >= i + 1} />
            ))}
          </>
        )}
      </Scene>
      <Txt x={960} y={846} align="center" size={48} show={clipDone || step >= 1 || !mo.fwd} delay={0.1}>
        <span style={{ color: 'var(--accent)' }}>Contexte</span> = question + historique + fichiers
      </Txt>
    </>
  );
}
