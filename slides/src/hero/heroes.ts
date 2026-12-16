// The five pre-rendered clips (H1–H5). heroes.json is the single table read by
// the deck, the Remotion root and scripts/render-hero.mjs.
import table from './heroes.json';

export type HeroId = 'H1' | 'H2' | 'H3' | 'H4' | 'H5';

export interface HeroSpec {
  /** File stem in public/media: <slug>.mp4, <slug>.webm, <slug>-end.png. */
  slug: string;
  fps: number;
  frames: number;
  /** Deck state the clip plays on. */
  state: string;
  /** Frames written to preview/heroes/ for visual checks. */
  controlFrames: number[];
}

export const HEROES = table as Record<HeroId, HeroSpec>;
