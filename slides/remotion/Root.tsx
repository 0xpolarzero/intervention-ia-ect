// Remotion entry: one composition per hero clip, sized and timed from the
// shared table src/hero/heroes.json. Add H3–H5 here as their clips are written.
import type { ComponentType } from 'react';
import { Composition } from 'remotion';
import { HEROES, type HeroId } from '../src/hero/heroes';
import { H1Tokens } from './H1Tokens';
import { H2Contexte } from './H2Contexte';
import { H3Avalanche } from './H3Avalanche';
import { H4FilVierge } from './H4FilVierge';
import { H5TexteCache } from './H5TexteCache';
import { layout } from './theme';

const CLIPS: Partial<Record<HeroId, ComponentType>> = {
  H1: H1Tokens,
  H2: H2Contexte,
  H3: H3Avalanche,
  H4: H4FilVierge,
  H5: H5TexteCache,
};

export function Root() {
  return (
    <>
      {(Object.keys(CLIPS) as HeroId[]).map((id) => (
        <Composition
          key={id}
          id={id}
          component={CLIPS[id]!}
          durationInFrames={HEROES[id].frames}
          fps={HEROES[id].fps}
          width={layout.W}
          height={layout.H}
        />
      ))}
    </>
  );
}
