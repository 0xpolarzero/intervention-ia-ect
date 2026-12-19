import { useCallback, useEffect, useRef, useState } from 'react';
import { indexFromHash } from './deck';
import type { DeckState, Dir } from './types';

const MOUSE_DEBOUNCE_MS = 280;
const CURSOR_IDLE_MS = 2500;

export interface DeckNav {
  index: number;
  dir: Dir;
  /**
   * Bumped on every non-forward arrival. The stage remounts on a new epoch, so a
   * back step or jump shows the stable state at once, with no exit or entry animation.
   */
  epoch: number;
  black: boolean;
}

export interface DeckController extends DeckNav {
  next: () => void;
  prev: () => void;
  goTo: (targetIndex: number) => void;
  settle: () => void;
}

export interface UseDeckOptions {
  /** True when the deck / presentation tab is active; false on other pages (disables keys & hash writes). */
  active?: boolean;
  /** True in full-screen / standalone deck projection; false in the side-by-side reader. */
  projection: boolean;
  /** True when launched with ?deck=1 (pure standalone deck without reader return). */
  deckOnly?: boolean;
  onEnterProjection?: () => void;
  onExitProjection?: () => void;
}

/**
 * Shared state and navigation for both the interactive side-by-side reader and
 * standalone stage projection (?deck=1 or fullscreen).
 */
export function useDeck(states: DeckState[], options: UseDeckOptions): DeckController {
  const { active = true, projection, deckOnly = false, onEnterProjection, onExitProjection } = options;

  const [nav, setNav] = useState<DeckNav>(() => ({
    index: indexFromHash(window.location.hash, states) ?? 0,
    dir: 'static',
    epoch: 0,
    black: false,
  }));
  const navRef = useRef(nav);
  navRef.current = nav;
  const lastMouse = useRef(-Infinity);

  const gesture = useCallback(
    (delta: 1 | -1) => {
      const cur = navRef.current;
      if (cur.black) {
        setNav({ ...cur, black: false });
        return;
      }
      const nextIdx = Math.min(Math.max(cur.index + delta, 0), states.length - 1);
      if (nextIdx === cur.index) return;
      setNav({
        index: nextIdx,
        dir: delta === 1 ? 'forward' : 'static',
        epoch: delta === 1 ? cur.epoch : cur.epoch + 1,
        black: false,
      });
    },
    [states.length],
  );

  const next = useCallback(() => gesture(1), [gesture]);
  const prev = useCallback(() => gesture(-1), [gesture]);

  const goTo = useCallback(
    (targetIndex: number) => {
      const cur = navRef.current;
      const clamped = Math.min(Math.max(targetIndex, 0), states.length - 1);
      if (clamped === cur.index) {
        if (cur.black) setNav({ ...cur, black: false });
        return;
      }
      const isNextStep = clamped === cur.index + 1;
      setNav({
        index: clamped,
        dir: isNextStep ? 'forward' : 'static',
        epoch: isNextStep ? cur.epoch : cur.epoch + 1,
        black: false,
      });
    },
    [states.length],
  );

  const settle = useCallback(() => {
    setNav((cur) => (cur.dir === 'static' && !cur.black ? cur : { ...cur, dir: 'static', black: false }));
  }, []);

  // Keep the URL hash in sync while the presentation tab is active.
  useEffect(() => {
    if (!active) return;
    const h = '#' + states[nav.index].hash;
    if (window.location.hash !== h) history.replaceState(null, '', h);
  }, [active, nav.index, states]);

  // Listen to browser hash changes when pointing at a slide state.
  useEffect(() => {
    const onHash = () => {
      const i = indexFromHash(window.location.hash, states);
      const cur = navRef.current;
      if (i !== null && i !== cur.index) {
        setNav({ index: i, dir: 'static', epoch: cur.epoch + 1, black: false });
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [states]);

  // Projection mode: full stage controls (mouse click, keyboard, blackout, cursor auto-hide).
  useEffect(() => {
    const root = document.documentElement;
    if (!active || !projection) {
      root.classList.remove('is-projection', 'has-moved', 'cursor-idle', 'is-fullscreen');
      return;
    }

    root.classList.add('is-projection');

    const onMouseDown = (e: MouseEvent) => {
      if ((e.target as HTMLElement | null)?.closest('.fs-btn, .exit-proj-btn')) return;
      e.preventDefault();
      if (e.button !== 0 && e.button !== 2) return;
      const now = performance.now();
      if (now - lastMouse.current < MOUSE_DEBOUNCE_MS) return;
      lastMouse.current = now;
      gesture(e.button === 0 ? 1 : -1);
    };

    const NEXT = new Set(['ArrowRight', 'PageDown', ' ', 'Spacebar']);
    const PREV = new Set(['ArrowLeft', 'PageUp']);
    const SWALLOW = new Set(['ArrowUp', 'ArrowDown', 'Home', 'End', 'Tab']);
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key;
      const isNext = NEXT.has(k) || e.code === 'Space';
      const isPrev = PREV.has(k);
      if (isNext || isPrev || SWALLOW.has(k)) e.preventDefault();
      if (e.repeat) return;
      if (isNext) gesture(1);
      else if (isPrev) gesture(-1);
      else if (k === 'b' || k === 'B') setNav((n) => ({ ...n, black: !n.black }));
      else if (k === 'f' || k === 'F') {
        if (deckOnly) toggleFullscreen();
        else onExitProjection?.();
      } else if (k === 'Escape' && !deckOnly) {
        onExitProjection?.();
      }
    };

    const prevent = (e: Event) => e.preventDefault();

    let idleTimer = 0;
    const onMove = () => {
      root.classList.add('has-moved');
      root.classList.remove('cursor-idle');
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => root.classList.add('cursor-idle'), CURSOR_IDLE_MS);
    };
    const onFs = () => root.classList.toggle('is-fullscreen', isFullscreen());

    window.addEventListener('mousedown', onMouseDown, true);
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('contextmenu', prevent, true);
    window.addEventListener('wheel', prevent, { passive: false, capture: true });
    window.addEventListener('dragstart', prevent, true);
    window.addEventListener('selectstart', prevent, true);
    window.addEventListener('mousemove', onMove, true);
    document.addEventListener('fullscreenchange', onFs);
    document.addEventListener('webkitfullscreenchange', onFs);
    onFs();

    return () => {
      window.removeEventListener('mousedown', onMouseDown, true);
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('contextmenu', prevent, true);
      window.removeEventListener('wheel', prevent, true);
      window.removeEventListener('dragstart', prevent, true);
      window.removeEventListener('selectstart', prevent, true);
      window.removeEventListener('mousemove', onMove, true);
      document.removeEventListener('fullscreenchange', onFs);
      document.removeEventListener('webkitfullscreenchange', onFs);
      window.clearTimeout(idleTimer);
      root.classList.remove('is-projection', 'has-moved', 'cursor-idle', 'is-fullscreen');
    };
  }, [active, projection, deckOnly, gesture, onExitProjection]);

  // Reader mode: unobtrusive keyboard navigation (never blocks vertical scroll, selection, or wheel).
  useEffect(() => {
    if (!active || projection) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)) {
        return;
      }

      const k = e.key;
      if (k === 'ArrowRight' || k === 'PageDown') {
        e.preventDefault();
        if (!e.repeat) gesture(1);
      } else if (k === 'ArrowLeft' || k === 'PageUp') {
        e.preventDefault();
        if (!e.repeat) gesture(-1);
      } else if (k === ' ' || k === 'Spacebar' || e.code === 'Space') {
        // Keep native Space activation when focused on a button or link.
        if (target?.closest('button, a, summary, [role="button"]')) return;
        e.preventDefault();
        if (!e.repeat) gesture(1);
      } else if (k === 'f' || k === 'F') {
        e.preventDefault();
        if (!e.repeat) onEnterProjection?.();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, projection, gesture, onEnterProjection]);

  return { ...nav, next, prev, goTo, settle };
}

type WebkitDoc = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => Promise<void> | void };
type WebkitEl = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };

export function isFullscreen(): boolean {
  const doc = document as WebkitDoc;
  return Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);
}

export function requestFullscreen(): void {
  if (isFullscreen()) return;
  const el = document.documentElement as WebkitEl;
  if (el.requestFullscreen) void el.requestFullscreen().catch(() => undefined);
  else if (el.webkitRequestFullscreen) void Promise.resolve(el.webkitRequestFullscreen()).catch(() => undefined);
}

export function exitFullscreen(): void {
  if (!isFullscreen()) return;
  const doc = document as WebkitDoc;
  if (doc.exitFullscreen) void doc.exitFullscreen().catch(() => undefined);
  else if (doc.webkitExitFullscreen) void Promise.resolve(doc.webkitExitFullscreen()).catch(() => undefined);
}

export function toggleFullscreen(): void {
  if (isFullscreen()) exitFullscreen();
  else requestFullscreen();
}
