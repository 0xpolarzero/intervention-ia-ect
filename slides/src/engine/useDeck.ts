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
   * back step shows the stable state at once, with no exit or entry animation.
   */
  epoch: number;
  black: boolean;
}

/**
 * Linear navigation for a wireless mouse and a keyboard.
 * Left click / → / Space / PageDown: next. Right click / ← / PageUp: previous.
 * B: reversible black screen (the next gesture only restores the state).
 * F: fullscreen toggle (never changes the state).
 */
export function useDeck(states: DeckState[]): DeckNav {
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
      const next = Math.min(Math.max(cur.index + delta, 0), states.length - 1);
      if (next === cur.index) return;
      setNav({
        index: next,
        dir: delta === 1 ? 'forward' : 'static',
        epoch: delta === 1 ? cur.epoch : cur.epoch + 1,
        black: false,
      });
    },
    [states.length],
  );

  // Keep the URL hash in sync so an accidental reload restores the exact state.
  useEffect(() => {
    const h = '#' + states[nav.index].hash;
    if (window.location.hash !== h) history.replaceState(null, '', h);
  }, [nav.index, states]);

  useEffect(() => {
    const onHash = () => {
      const i = indexFromHash(window.location.hash, states);
      const cur = navRef.current;
      if (i !== null && i !== cur.index) setNav({ index: i, dir: 'static', epoch: cur.epoch + 1, black: false });
    };

    const onMouseDown = (e: MouseEvent) => {
      if ((e.target as HTMLElement | null)?.closest('.fs-btn')) return;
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
      if (e.metaKey || e.ctrlKey || e.altKey) return; // keep browser shortcuts
      const k = e.key;
      const isNext = NEXT.has(k) || e.code === 'Space';
      const isPrev = PREV.has(k);
      if (isNext || isPrev || SWALLOW.has(k)) e.preventDefault();
      if (e.repeat) return;
      if (isNext) gesture(1);
      else if (isPrev) gesture(-1);
      else if (k === 'f' || k === 'F') toggleFullscreen();
      else if (k === 'b' || k === 'B') setNav((n) => ({ ...n, black: !n.black }));
    };

    const prevent = (e: Event) => e.preventDefault();

    let idleTimer = 0;
    const root = document.documentElement;
    const onMove = () => {
      root.classList.add('has-moved');
      root.classList.remove('cursor-idle');
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => root.classList.add('cursor-idle'), CURSOR_IDLE_MS);
    };
    const onFs = () => root.classList.toggle('is-fullscreen', isFullscreen());

    window.addEventListener('hashchange', onHash);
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
      window.removeEventListener('hashchange', onHash);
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
    };
  }, [gesture, states]);

  return nav;
}

type WebkitDoc = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => Promise<void> | void };
type WebkitEl = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };

function isFullscreen() {
  const doc = document as WebkitDoc;
  return Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);
}

export function toggleFullscreen() {
  const doc = document as WebkitDoc;
  const el = document.documentElement as WebkitEl;
  if (isFullscreen()) {
    if (doc.exitFullscreen) void doc.exitFullscreen().catch(() => undefined);
    else if (doc.webkitExitFullscreen) void Promise.resolve(doc.webkitExitFullscreen()).catch(() => undefined);
  } else {
    if (el.requestFullscreen) void el.requestFullscreen().catch(() => undefined);
    else if (el.webkitRequestFullscreen) void Promise.resolve(el.webkitRequestFullscreen()).catch(() => undefined);
  }
}
