import { useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { layout, type as T } from '../theme/tokens';
import { REVEAL, SLIDE_IN, SLIDE_OUT, useMo } from './motion';
import type { SlideDef } from './types';

/**
 * One slide: the figure for the current step, and the title on top of it.
 * No chrome: no kicker, no footer, no slide number. The title keeps one line
 * by shrinking from 84 to 76 px, and wraps onto two balanced lines past that
 * (set higher, ending near y = 235: a figure under a wrapped title starts at 300 px or lower).
 */
export function SlideFrame({ slide, step }: { slide: SlideDef; step: number }) {
  const mo = useMo();
  const Figure = slide.Figure;
  return (
    <motion.div
      className="slide"
      data-slide={slide.key}
      data-step={step}
      initial={mo.from({ opacity: 0 })}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: SLIDE_OUT }}
      transition={mo.t(SLIDE_IN)}
    >
      <Figure step={step} />
      {slide.title ? <Title>{slide.title}</Title> : null}
    </motion.div>
  );
}

function Title({ children }: { children: SlideDef['title'] }) {
  const mo = useMo();
  const ref = useRef<HTMLHeadingElement>(null);
  const [fit, setFit] = useState<{ size: number; wrap: boolean }>({ size: T.title, wrap: false });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Measure the natural one-line width at full size, then pick the largest size that fits.
    el.style.fontSize = `${T.title}px`;
    el.classList.remove('wrap');
    const probe = document.createRange();
    probe.selectNodeContents(el);
    const w = probe.getBoundingClientRect().width / scaleOf(el);
    const size = Math.floor(Math.min(T.title, (T.title * layout.titleMax) / w));
    setFit(size >= T.titleMin ? { size, wrap: false } : { size: T.titleMin, wrap: true });
  }, [children]);

  return (
    <motion.h1
      ref={ref}
      className={'title' + (fit.wrap ? ' wrap' : '')}
      style={{ top: fit.wrap ? layout.titleTopWrapped : layout.titleTop, fontSize: fit.size }}
      initial={mo.from({ opacity: 0, y: 6 })}
      animate={{ opacity: 1, y: 0 }}
      transition={mo.t({ ...REVEAL, duration: 0.36 }, 0.02)}
    >
      {children}
    </motion.h1>
  );
}

/** Current scale of the stage, to turn screen pixels back into canvas pixels. */
function scaleOf(el: HTMLElement) {
  const stage = el.closest('.stage') as HTMLElement | null;
  if (!stage) return 1;
  return stage.getBoundingClientRect().width / layout.W || 1;
}
