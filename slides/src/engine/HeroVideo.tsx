import { useEffect, useRef, useState } from 'react';
import { HEROES, type HeroId } from '../hero/heroes';

const BASE = import.meta.env.BASE_URL;

/** Media URLs of a clip, relative to the built page so the deck runs from any folder. */
export function heroMedia(id: HeroId) {
  const s = HEROES[id].slug;
  return { mp4: `${BASE}media/${s}.mp4`, webm: `${BASE}media/${s}.webm`, still: `${BASE}media/${s}-end.png` };
}

interface HeroVideoProps {
  id: HeroId;
  /** True only when the hero state was just entered by a forward gesture. */
  play: boolean;
  /** Called once the final image is on screen (at once when not playing). */
  onFinal?: () => void;
  /** false keeps the clip loaded but invisible (mount it one state early). */
  show?: boolean;
}

/**
 * Play-once clip covering the whole canvas, under the title. A forward entry
 * plays it once and settles on the final still; any other arrival, a later
 * state, or a playback failure shows the still at once. The clip and the still
 * share the page's white, so nothing flashes when one replaces the other.
 */
export function HeroVideo({ id, play, onFinal, show = true }: HeroVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<'playing' | 'final'>(play ? 'playing' : 'final');
  const { mp4, webm, still } = heroMedia(id);
  const spec = HEROES[id];

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (!play) {
      v.pause();
      setPhase('final');
      return;
    }
    setPhase('playing');
    try {
      v.currentTime = 0;
    } catch {
      /* not seekable yet: playback starts at 0 anyway */
    }
    const p = v.play();
    if (p) p.catch(() => setPhase('final'));
    // A stalled decoder must never leave the figure empty.
    const guard = window.setTimeout(() => setPhase('final'), (spec.frames / spec.fps) * 1000 + 1500);
    return () => window.clearTimeout(guard);
  }, [play, spec.frames, spec.fps]);

  useEffect(() => {
    if (show && phase === 'final') onFinal?.();
  }, [show, phase, onFinal]);

  const box = { position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, pointerEvents: 'none' } as const;
  return (
    <>
      <video
        ref={ref}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        onEnded={() => setPhase('final')}
        style={{ ...box, visibility: show && phase === 'playing' ? 'visible' : 'hidden' }}
      >
        <source src={mp4} type="video/mp4" />
        {/* the last source failing means no playable clip: fall back to the still */}
        <source src={webm} type="video/webm" onError={() => setPhase('final')} />
      </video>
      <img src={still} alt="" draggable={false} style={{ ...box, visibility: show && phase === 'final' ? 'visible' : 'hidden' }} />
    </>
  );
}

/** Warms the browser cache for clips about to play (hidden, never shown). */
export function HeroPreload({ ids }: { ids: HeroId[] }) {
  return (
    <div style={{ display: 'none' }} aria-hidden>
      {ids.map((id) => {
        const m = heroMedia(id);
        return (
          <div key={id}>
            <video muted preload="auto" playsInline>
              <source src={m.mp4} type="video/mp4" />
              <source src={m.webm} type="video/webm" />
            </video>
            <img src={m.still} alt="" />
          </div>
        );
      })}
    </div>
  );
}
