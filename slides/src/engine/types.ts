import type { ComponentType, ReactNode } from 'react';
import type { HeroId } from '../hero/heroes';

/**
 * How the current state was reached. Only 'forward' (one step ahead) animates
 * and plays clips; 'static' (back, reload, hash jump) renders the final image at once.
 */
export type Dir = 'forward' | 'static';

export interface SlideProps {
  /** Index of the current state inside the slide (0 = entry state C0). */
  step: number;
}

export interface StateDef {
  /** Identifier from plan_slides.md, e.g. "1.1·b"; the URL hash uses "1.1-b". */
  id: string;
}

export interface SlideDef {
  /** Storyboard key, e.g. "S05". */
  key: string;
  /** Title-assertion, set centred at the top. */
  title: ReactNode;
  /** One entry per click, in order. */
  states: StateDef[];
  /** Draws the figure for a given step; must be a pure function of `step`. */
  Figure: ComponentType<SlideProps>;
  /** Clips this slide plays, preloaded while the previous slide is shown. */
  heroes?: HeroId[];
}

/** One entry of the flat, linear list of states the presenter clicks through. */
export interface DeckState {
  index: number;
  slide: SlideDef;
  slideIndex: number;
  step: number;
  id: string;
  /** URL hash form of the id: "1.1·b" → "1.1-b". */
  hash: string;
}
