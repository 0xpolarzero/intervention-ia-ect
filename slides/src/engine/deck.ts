import type { DeckState, SlideDef } from './types';

export function flatten(slides: SlideDef[]): DeckState[] {
  const out: DeckState[] = [];
  slides.forEach((slide, slideIndex) => {
    slide.states.forEach((s, step) => {
      out.push({ index: out.length, slide, slideIndex, step, id: s.id, hash: s.id.replace('·', '-') });
    });
  });
  return out;
}

/** "#1.1-b" or "#1.1·b" → index of that state; "#4" → index 4; anything else → null. */
export function indexFromHash(hash: string, states: DeckState[]): number | null {
  const h = decodeURIComponent(hash.replace(/^#/, '')).trim();
  if (h === '') return null;
  const byId = states.findIndex((s) => s.hash === h || s.id === h);
  if (byId >= 0) return byId;
  if (/^\d+$/.test(h)) return Math.min(Math.max(parseInt(h, 10), 0), states.length - 1);
  return null;
}
