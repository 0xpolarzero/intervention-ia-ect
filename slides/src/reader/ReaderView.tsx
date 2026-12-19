import { Fragment, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { REFERENCES } from '../data/references';
import { PARTS, SCRIPT_SLIDES, type PartId, type ScriptBlock } from '../data/script';
import { Stage } from '../engine/Stage';
import type { DeckState, SlideDef } from '../engine/types';
import type { DeckController } from '../engine/useDeck';
import { InlineText, ReferenceBody, ReferenceDrawer } from './RichText';

interface ReaderViewProps {
  slides: SlideDef[];
  states: DeckState[];
  nav: DeckController;
  onEnterProjection: () => void;
  stageContent: ReactNode;
}

export function ReaderView({ slides, states, nav, onEnterProjection, stageContent }: ReaderViewProps) {
  const currentState = states[nav.index];
  const currentSlide = currentState.slide;
  const totalSlides = slides.length;
  const totalStates = states.length;

  // Map stateId -> flat DeckState index, and slideKey -> SlideDef / first flat index.
  const lookups = useMemo(() => {
    const stateIndexById = new Map<string, number>();
    const firstStateBySlideKey = new Map<string, number>();
    const slideByKey = new Map<string, SlideDef>();
    const slideNumberByKey = new Map<string, number>();

    slides.forEach((s, idx) => {
      slideByKey.set(s.key, s);
      slideNumberByKey.set(s.key, idx + 1);
    });
    states.forEach((st) => {
      stateIndexById.set(st.id, st.index);
      if (!firstStateBySlideKey.has(st.slide.key)) {
        firstStateBySlideKey.set(st.slide.key, st.index);
      }
    });

    const partBySlideKey = new Map<string, PartId>();
    for (const s of SCRIPT_SLIDES) {
      partBySlideKey.set(s.slideKey, s.partId);
    }

    return { stateIndexById, firstStateBySlideKey, slideByKey, slideNumberByKey, partBySlideKey };
  }, [slides, states]);

  const activePartId: PartId = lookups.partBySlideKey.get(currentSlide.key) ?? 'intro';

  // First state index of the currently shown slide (for clickable step dots).
  const slideStartIndex = lookups.firstStateBySlideKey.get(currentSlide.key) ?? 0;

  // Open references keyed per paragraph / list item: blockKey -> list of ref IDs.
  const [openRefs, setOpenRefs] = useState<Record<string, number[]>>({});

  const toggleRef = useCallback((blockKey: string, refId: number) => {
    setOpenRefs((prev) => {
      const cur = prev[blockKey] ?? [];
      const next = cur.includes(refId) ? cur.filter((id) => id !== refId) : [...cur, refId];
      if (next.length === 0) {
        const copy = { ...prev };
        delete copy[blockKey];
        return copy;
      }
      return { ...prev, [blockKey]: next };
    });
  }, []);

  const closeRef = useCallback((blockKey: string, refId: number) => {
    setOpenRefs((prev) => {
      const cur = prev[blockKey];
      if (!cur) return prev;
      const next = cur.filter((id) => id !== refId);
      if (next.length === 0) {
        const copy = { ...prev };
        delete copy[blockKey];
        return copy;
      }
      return { ...prev, [blockKey]: next };
    });
  }, []);

  // Script pane scrolling refs & gentle auto-scroll synchronization.
  const scriptPaneRef = useRef<HTMLDivElement>(null);
  const stageColRef = useRef<HTMLElement>(null);
  const segmentRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const suppressAutoScrollRef = useRef(false);
  const hasMountedRef = useRef(false);

  const registerSegmentRef = useCallback((stateIndex: number, el: HTMLDivElement | null) => {
    if (el) segmentRefs.current.set(stateIndex, el);
    else segmentRefs.current.delete(stateIndex);
  }, []);

  useEffect(() => {
    const isInitial = !hasMountedRef.current;
    hasMountedRef.current = true;

    if (suppressAutoScrollRef.current) {
      suppressAutoScrollRef.current = false;
      return;
    }

    // On first load at state 0, keep the script naturally at the top.
    if (isInitial && nav.index === 0) return;

    const el = segmentRefs.current.get(nav.index);
    if (!el) return;

    const pane = scriptPaneRef.current;
    const isDesktopSplit = pane !== null && window.matchMedia('(min-width: 960px)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = isInitial || prefersReduced ? 'auto' : 'smooth';

    if (isDesktopSplit && pane) {
      const paneRect = pane.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      const relTop = elRect.top - paneRect.top;
      const relBottom = elRect.bottom - paneRect.top;
      const topComfort = paneRect.height * 0.1;
      const botComfort = paneRect.height * 0.78;
      const fitsInComfort = relTop >= topComfort && (relBottom <= botComfort || elRect.height > paneRect.height * 0.65);
      if (!fitsInComfort) {
        const targetTop = Math.max(0, pane.scrollTop + relTop - paneRect.height * 0.22);
        pane.scrollTo({ top: targetTop, behavior });
      }
    } else {
      const stickyH = stageColRef.current?.getBoundingClientRect().height ?? 0;
      const elRect = el.getBoundingClientRect();
      const topBound = stickyH + 28;
      const botBound = window.innerHeight - 28;
      if (elRect.top < topBound || elRect.bottom > botBound) {
        const targetY = Math.max(0, window.scrollY + elRect.top - stickyH - 36);
        window.scrollTo({ top: targetY, behavior });
      }
    }
  }, [nav.index]);

  const handleSegmentClick = useCallback(
    (stateIndex: number) => {
      // Never hijack text selection drags.
      const sel = window.getSelection();
      if (sel && sel.toString().trim().length > 0) return;
      suppressAutoScrollRef.current = true;
      nav.goTo(stateIndex);
    },
    [nav],
  );

  const handlePartJump = useCallback(
    (startSlideKey: string) => {
      const target = lookups.firstStateBySlideKey.get(startSlideKey);
      if (target !== undefined) {
        suppressAutoScrollRef.current = false;
        nav.goTo(target);
      }
    },
    [lookups.firstStateBySlideKey, nav],
  );

  const progressPct = ((nav.index + 1) / totalStates) * 100;

  return (
    <div className="reader-workspace">
      {/* Left column: interactive 16:9 slide stage + progress + controls */}
      <section ref={stageColRef} className="reader-stage-col" aria-label="Diapositive">
          <div className="slide-deck-wrap">
            <div
              className="slide-frame-box"
              role="button"
              tabIndex={0}
              aria-label={`Diapositive ${currentState.slideIndex + 1} sur ${totalSlides}. Cliquer pour avancer.`}
              title={nav.index < totalStates - 1 ? 'Cliquer pour avancer' : 'Dernière diapositive'}
              onClick={() => nav.next()}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  nav.next();
                }
              }}
            >
              <Stage mode="embedded">{stageContent}</Stage>
            </div>

            <div className="progress-track" aria-hidden="true">
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>

            <div className="controls-bar">
              <div className="controls-arrows">
                <button
                  type="button"
                  className="ctrl-btn"
                  disabled={nav.index === 0}
                  onClick={() => nav.prev()}
                  aria-label="Étape précédente"
                >
                  <span aria-hidden="true">←</span>
                  <span className="ctrl-label"> Précédent</span>
                </button>
                <button
                  type="button"
                  className="ctrl-btn"
                  disabled={nav.index === totalStates - 1}
                  onClick={() => nav.next()}
                  aria-label="Étape suivante"
                >
                  <span className="ctrl-label">Suivant </span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>

              <div className="controls-meta">
                <span className="slide-counter" aria-live="polite">
                  <span className="counter-prefix">Slide </span>
                  {currentState.slideIndex + 1} / {totalSlides}
                </span>

                {currentSlide.states.length > 1 && (
                  <div className="step-dots" role="group" aria-label="Étapes de cette diapositive">
                    {currentSlide.states.map((st, stepIdx) => {
                      const isCurrent = stepIdx === currentState.step;
                      const isPast = stepIdx < currentState.step;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          className={`step-dot-btn${isCurrent ? ' is-current' : isPast ? ' is-past' : ''}`}
                          aria-label={`Étape ${stepIdx + 1} sur ${currentSlide.states.length}`}
                          aria-current={isCurrent ? 'step' : undefined}
                          onClick={() => {
                            suppressAutoScrollRef.current = false;
                            nav.goTo(slideStartIndex + stepIdx);
                          }}
                        >
                          <span className="step-dot" />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <button
                type="button"
                className="ctrl-btn ctrl-fs-btn"
                onClick={onEnterProjection}
                title="Plein écran (F)"
                aria-label="Passer en plein écran (touche F)"
              >
                <svg
                  viewBox="0 0 20 20"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="square"
                  aria-hidden="true"
                >
                  <path d="M3 8V3h5M17 8V3h-5M3 12v5h5M17 12v5h-5" />
                </svg>
                <span className="ctrl-fs-label">Plein écran</span>
              </button>
            </div>
          </div>
        </section>

        {/* Right column: synchronized script + expandable inline references + bibliography */}
        <main ref={scriptPaneRef} className="reader-script-col" aria-label="Texte synchronisé de l’intervention">
          <nav className="script-part-bar" aria-label="Parties de l’intervention">
            {PARTS.map((part) => {
              const active = part.id === activePartId;
              return (
                <button
                  key={part.id}
                  type="button"
                  className={`part-pill-btn${active ? ' is-active' : ''}`}
                  aria-current={active ? 'true' : undefined}
                  onClick={() => handlePartJump(part.startSlideKey)}
                >
                  {part.navLabel}
                </button>
              );
            })}
          </nav>

          <div className="script-inner">
            {PARTS.map((part, partIdx) => {
              const partSlides = SCRIPT_SLIDES.filter((s) => s.partId === part.id);
              return (
                <section key={part.id} className={`script-part${partIdx === 0 ? ' is-first' : ''}`}>
                  <h2 className="part-heading">
                    {part.headingNum ? (
                      <>
                        <span className="heading-num">{part.headingNum}</span>
                        <span className="heading-dash"> — </span>
                        {part.headingTitle}
                      </>
                    ) : (
                      part.headingTitle
                    )}
                  </h2>

                  {partSlides.map((scriptSlide) => {
                    const slideDef = lookups.slideByKey.get(scriptSlide.slideKey);
                    const slideNumber = lookups.slideNumberByKey.get(scriptSlide.slideKey) ?? 0;
                    const slideTitle =
                      typeof slideDef?.title === 'string' && slideDef.title.trim().length > 0
                        ? slideDef.title
                        : scriptSlide.fallbackTitle ?? '';
                    const isActiveSlide = currentSlide.key === scriptSlide.slideKey;
                    const paddedNum = String(slideNumber).padStart(2, '0');

                    return (
                      <Fragment key={scriptSlide.slideKey}>
                        {scriptSlide.subsection && (
                          <h3 className="sub-heading">
                            <span className="heading-num">{scriptSlide.subsection.num}</span>{' '}
                            {scriptSlide.subsection.title}
                          </h3>
                        )}

                        <div className={`slide-block${isActiveSlide ? ' is-active-slide' : ''}`}>
                          <div className="slide-block-head">
                            <span className="slide-block-num">{paddedNum}</span>
                            {slideTitle && <span className="slide-block-title">{slideTitle}</span>}
                          </div>

                          <div className="slide-block-segments">
                            {scriptSlide.segments.map((seg) => {
                              const stateIndex = lookups.stateIndexById.get(seg.stateId);
                              if (stateIndex === undefined) return null;
                              const isActiveSeg = nav.index === stateIndex;
                              const segClass = [
                                'script-segment',
                                isActiveSeg ? 'is-active' : '',
                                seg.kind === 'divider' ? 'is-divider' : '',
                                seg.kind === 'pause' ? 'is-pause' : '',
                              ]
                                .filter(Boolean)
                                .join(' ');

                              return (
                                <div
                                  key={seg.stateId}
                                  ref={(el) => registerSegmentRef(stateIndex, el)}
                                  className={segClass}
                                  data-state-index={stateIndex}
                                  onClick={() => handleSegmentClick(stateIndex)}
                                >
                                  {seg.blocks.map((block, bIdx) => (
                                    <SegmentBlock
                                      key={bIdx}
                                      block={block}
                                      baseKey={`s${stateIndex}-b${bIdx}`}
                                      openRefs={openRefs}
                                      onToggleRef={toggleRef}
                                      onCloseRef={closeRef}
                                    />
                                  ))}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </Fragment>
                    );
                  })}
                </section>
              );
            })}

            {/* Complete numbered bibliography */}
            <section className="biblio-section" id="bibliographie" aria-labelledby="biblio-title">
              <h2 id="biblio-title" className="part-heading">
                Bibliographie
              </h2>
              <ol className="biblio-list">
                {REFERENCES.map((ref) => (
                  <li key={ref.id} id={`note-${ref.id}`} className="biblio-item">
                    <span className="biblio-num">{ref.id}</span>
                    <p className="biblio-text">
                      <ReferenceBody reference={ref} />
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Discreet editorial footer */}
            <footer className="reader-footer">
              <p>
                Travailler avec l’IA · 17 décembre 2026 ·{' '}
                <a className="footer-mail" href="mailto:antton@amontlabs.com">
                  antton@amontlabs.com
                </a>
              </p>
            </footer>
          </div>
        </main>
    </div>
  );
}

interface SegmentBlockProps {
  block: ScriptBlock;
  baseKey: string;
  openRefs: Record<string, number[]>;
  onToggleRef: (blockKey: string, refId: number) => void;
  onCloseRef: (blockKey: string, refId: number) => void;
}

function SegmentBlock({ block, baseKey, openRefs, onToggleRef, onCloseRef }: SegmentBlockProps) {
  if (block.type === 'p') {
    const activeIds = openRefs[baseKey] ?? [];
    return (
      <div className="seg-para-wrap">
        <p className="seg-p">
          <InlineText text={block.text} blockKey={baseKey} openRefs={activeIds} onToggleRef={onToggleRef} />
        </p>
        <ReferenceDrawer blockKey={baseKey} refIds={activeIds} onCloseRef={onCloseRef} />
      </div>
    );
  }

  if (block.type === 'ul') {
    return (
      <ul className="seg-ul">
        {block.items.map((item, i) => {
          const itemKey = `${baseKey}-i${i}`;
          const activeIds = openRefs[itemKey] ?? [];
          return (
            <li key={i} className="seg-li">
              <div className="seg-li-text">
                <InlineText text={item} blockKey={itemKey} openRefs={activeIds} onToggleRef={onToggleRef} />
              </div>
              <ReferenceDrawer blockKey={itemKey} refIds={activeIds} onCloseRef={onCloseRef} />
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ol className="seg-ol" start={block.start}>
      {block.items.map((item, i) => {
        const itemKey = `${baseKey}-i${i}`;
        const activeIds = openRefs[itemKey] ?? [];
        return (
          <li key={i} className="seg-li">
            <div className="seg-li-text">
              <InlineText text={item} blockKey={itemKey} openRefs={activeIds} onToggleRef={onToggleRef} />
            </div>
            <ReferenceDrawer blockKey={itemKey} refIds={activeIds} onCloseRef={onCloseRef} />
          </li>
        );
      })}
    </ol>
  );
}
