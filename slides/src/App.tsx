import { useEffect, useMemo } from 'react';
import { AnimatePresence } from 'motion/react';
import { flatten } from './engine/deck';
import { HeroPreload } from './engine/HeroVideo';
import { DirContext } from './engine/motion';
import { SlideFrame } from './engine/SlideFrame';
import { Stage } from './engine/Stage';
import { toggleFullscreen, useDeck } from './engine/useDeck';
import { slides } from './slides';

declare global {
  interface Window {
    /** Read by the capture scripts: every state, in click order. */
    __DECK__?: { key: string; id: string; hash: string }[];
  }
}

export function App() {
  const states = useMemo(() => flatten(slides), []);
  const nav = useDeck(states);
  const state = states[nav.index];

  useEffect(() => {
    window.__DECK__ = states.map((s) => ({ key: s.slide.key, id: s.id, hash: s.hash }));
  }, [states]);

  // Clips of this slide and the next one stay warm, so a clip on C0 starts at once.
  const next = slides[state.slideIndex + 1];
  const heroes = [...(state.slide.heroes ?? []), ...(next?.heroes ?? [])];

  return (
    <>
      <Stage>
        <DirContext.Provider value={nav.dir}>
          {/* A new epoch (back step, reload, jump) remounts without exit or entry motion. */}
          <AnimatePresence key={nav.epoch} mode="wait" initial={false}>
            <SlideFrame key={state.slide.key} slide={state.slide} step={state.step} />
          </AnimatePresence>
        </DirContext.Provider>
        <HeroPreload ids={heroes} />
      </Stage>
      {nav.black && <div className="blackout" />}
      <button
        type="button"
        className="fs-btn"
        aria-label="Plein écran (F)"
        title="Plein écran (F)"
        onMouseDown={(e) => {
          e.stopPropagation();
          e.preventDefault();
        }}
        onClick={(e) => {
          e.stopPropagation();
          toggleFullscreen();
        }}
      >
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square">
          <path d="M3 8V3h5M17 8V3h-5M3 12v5h5M17 12v5h-5" />
        </svg>
      </button>
    </>
  );
}
