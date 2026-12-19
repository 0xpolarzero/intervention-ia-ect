import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { flatten } from './engine/deck';
import { HeroPreload } from './engine/HeroVideo';
import { DirContext } from './engine/motion';
import { SlideFrame } from './engine/SlideFrame';
import { Stage } from './engine/Stage';
import { exitFullscreen, isFullscreen, requestFullscreen, toggleFullscreen, useDeck } from './engine/useDeck';
import { MethodView } from './reader/MethodView';
import { ReaderView } from './reader/ReaderView';
import { ResourcesView } from './reader/ResourcesView';
import { slides } from './slides';

declare global {
  interface Window {
    /** Read by the capture scripts: every state, in click order. */
    __DECK__?: { key: string; id: string; hash: string }[];
  }
}

type SiteTab = 'presentation' | 'methode' | 'ressources';

const SITE_TABS: { id: SiteTab; label: string; hash: string }[] = [
  { id: 'presentation', label: 'Présentation', hash: '' },
  { id: 'methode', label: 'Méthode', hash: '#methode' },
  { id: 'ressources', label: 'Ressources', hash: '#ressources' },
];

function tabFromHash(hash: string): SiteTab {
  const h = hash.replace(/^#\/?/, '').toLowerCase();
  if (h === 'methode') return 'methode';
  if (h === 'ressources') return 'ressources';
  return 'presentation';
}

export function App() {
  const states = useMemo(() => flatten(slides), []);
  const deckOnly = useMemo(() => new URLSearchParams(window.location.search).has('deck'), []);
  const [tab, setTab] = useState<SiteTab>(() => (deckOnly ? 'presentation' : tabFromHash(window.location.hash)));
  const [manualProjection, setManualProjection] = useState(false);
  const enteredNativeFsRef = useRef(false);
  const settleRef = useRef<() => void>(() => undefined);

  const isPresentation = deckOnly || tab === 'presentation';
  const projection = deckOnly || (isPresentation && manualProjection);

  useEffect(() => {
    if (deckOnly) return;
    const onHashChange = () => {
      const nextTab = tabFromHash(window.location.hash);
      setTab(nextTab);
      if (nextTab !== 'presentation') setManualProjection(false);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [deckOnly]);

  const enterProjection = useCallback(() => {
    settleRef.current();
    setManualProjection(true);
    requestFullscreen();
  }, []);

  const exitProjection = useCallback(() => {
    settleRef.current();
    enteredNativeFsRef.current = false;
    setManualProjection(false);
    exitFullscreen();
  }, []);

  const nav = useDeck(states, {
    active: isPresentation,
    projection,
    deckOnly,
    onEnterProjection: enterProjection,
    onExitProjection: exitProjection,
  });
  settleRef.current = nav.settle;

  const switchTab = useCallback(
    (next: SiteTab) => {
      if (next === tab) {
        if (next === 'presentation') nav.goTo(0);
        return;
      }
      if (manualProjection) exitProjection();
      setTab(next);
      const targetHash = next === 'presentation' ? '#' + states[nav.index].hash : '#' + next;
      if (window.location.hash !== targetHash) {
        history.pushState(null, '', targetHash);
      }
    },
    [tab, manualProjection, exitProjection, nav, states],
  );

  // Leaving browser fullscreen (e.g. pressing Esc) returns cleanly to the side-by-side reader at the same state.
  useEffect(() => {
    if (deckOnly) return;
    const onFsChange = () => {
      if (isFullscreen()) {
        enteredNativeFsRef.current = true;
      } else if (enteredNativeFsRef.current) {
        enteredNativeFsRef.current = false;
        settleRef.current();
        setManualProjection(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
    };
  }, [deckOnly]);

  useEffect(() => {
    window.__DECK__ = states.map((s) => ({ key: s.slide.key, id: s.id, hash: s.hash }));
  }, [states]);

  const state = states[nav.index];

  // Clips of this slide and the next one stay warm, so a clip on C0 starts at once.
  const nextSlide = slides[state.slideIndex + 1];
  const heroes = [...(state.slide.heroes ?? []), ...(nextSlide?.heroes ?? [])];

  const stageContent = (
    <>
      <DirContext.Provider value={nav.dir}>
        {/* A new epoch (back step, reload, jump) remounts without exit or entry motion. */}
        <AnimatePresence key={nav.epoch} mode="wait" initial={false}>
          <SlideFrame key={state.slide.key} slide={state.slide} step={state.step} />
        </AnimatePresence>
      </DirContext.Provider>
      <HeroPreload ids={heroes} />
    </>
  );

  if (!projection) {
    return (
      <div className={`reader-shell${tab !== 'presentation' ? ' is-doc-tab' : ''}`}>
        <header className="reader-header">
          <div className="reader-brand">
            <button
              type="button"
              className="reader-title-btn"
              onClick={() => switchTab('presentation')}
              title="Revenir à la présentation"
            >
              Travailler avec l’IA
            </button>
            <span className="reader-sep" aria-hidden="true">
              ·
            </span>
            <span className="reader-sub">CPGE ECT · 17 décembre 2026</span>
          </div>

          <nav className="site-tab-nav" aria-label="Navigation principale">
            {SITE_TABS.map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  className={`site-tab-btn${active ? ' is-active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => switchTab(t.id)}
                >
                  {t.label}
                </button>
              );
            })}
          </nav>
        </header>

        {tab === 'presentation' && (
          <ReaderView
            slides={slides}
            states={states}
            nav={nav}
            onEnterProjection={enterProjection}
            stageContent={stageContent}
          />
        )}
        {tab === 'methode' && <MethodView />}
        {tab === 'ressources' && <ResourcesView />}
      </div>
    );
  }

  return (
    <>
      <Stage mode="fullscreen">{stageContent}</Stage>
      {nav.black && <div className="blackout" />}
      {deckOnly ? (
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
          <svg
            viewBox="0 0 20 20"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="square"
          >
            <path d="M3 8V3h5M17 8V3h-5M3 12v5h5M17 12v5h-5" />
          </svg>
        </button>
      ) : (
        <button
          type="button"
          className="exit-proj-btn"
          aria-label="Revenir à la vue avec texte (Échap ou F)"
          title="Revenir au lecteur (Échap ou F)"
          onMouseDown={(e) => {
            e.stopPropagation();
            e.preventDefault();
          }}
          onClick={(e) => {
            e.stopPropagation();
            exitProjection();
          }}
        >
          <svg
            viewBox="0 0 20 20"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="square"
            aria-hidden="true"
          >
            <path d="M8 3v5H3M12 3v5h5M8 17v-5H3M12 17v-5h5" />
          </svg>
          <span>Quitter</span>
        </button>
      )}
    </>
  );
}
