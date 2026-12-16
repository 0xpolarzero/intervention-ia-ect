// Motion vocabulary of the deck: one direction context, a few calm presets, and
// a hook that turns every transition into "instant" unless the presenter just
// moved one step forward. The reusable components built on it live in primitives.tsx.
import { createContext, useContext } from 'react';
import type { Transition } from 'motion/react';
import type { Dir } from './types';

export const DirContext = createContext<Dir>('static');

type Bezier = [number, number, number, number];
/** Crisp, controlled landing: entries and reveals without mushy tail. */
export const EASE_OUT: Bezier = [0.22, 1, 0.36, 1];
/** Symmetric pen stroke: lines that draw themselves. */
export const EASE_DRAW: Bezier = [0.65, 0, 0.35, 1];
/** Quick, clean departure: things leaving the page. */
export const EASE_IN: Bezier = [0.4, 0, 1, 1];

/** Text and shapes fading in while lifting subtly. */
export const REVEAL: Transition = { duration: 0.42, ease: EASE_OUT };
/** Leaving: crisp and without delay so the next element is never waiting. */
export const HIDE: Transition = { duration: 0.16, ease: EASE_IN };
/** Outgoing sub-scene inside a slide before the incoming scene mounts fresh. */
export const SCENE_OUT: Transition = { duration: 0.15, ease: EASE_IN };
/** A stroke drawn from its start to its end. */
export const DRAW: Transition = { duration: 0.65, ease: EASE_DRAW };
/**
 * Recomposition in place (an element gliding to its next position or size).
 * Critically damped: settles swiftly without overshoot or bounce.
 */
export const GLIDE: Transition = { type: 'spring', stiffness: 210, damping: 28, mass: 1 };
/** Small marks (dots, ticks) that snap into place, still without bounce. */
export const SNAP: Transition = { type: 'spring', stiffness: 460, damping: 42, mass: 1 };
/** Whole-slide cross-over: swift fade out, calm entry. */
export const SLIDE_IN: Transition = { duration: 0.28, ease: EASE_OUT };
export const SLIDE_OUT: Transition = { duration: 0.15, ease: EASE_IN };

export const INSTANT: Transition = { duration: 0 };

/**
 * Motion plays only on a forward gesture. Any other arrival (back gesture,
 * reload, hash jump) renders the stable state at once: every state is
 * deterministic and never depends on an interrupted animation.
 */
export function useMo() {
  const dir = useContext(DirContext);
  const fwd = dir === 'forward';
  return {
    fwd,
    /** The preset (with a delay) when moving forward, instant otherwise. */
    t: (base: Transition, delay = 0): Transition => (fwd ? { ...base, delay } : INSTANT),
    /** `initial` prop: the entry pose when mounted by a forward gesture, else none. */
    from: <T,>(v: T): T | false => (fwd ? v : false),
  };
}
