import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { layout } from '../theme/tokens';

interface StageProps {
  children: ReactNode;
  /** 'fullscreen' fills the viewport (projection mode); 'embedded' fits its parent 16:9 container. */
  mode?: 'fullscreen' | 'embedded';
}

/** Scales the 1920 × 1080 canvas to fit its container, centred, letterboxed in white. */
export function Stage({ children, mode = 'fullscreen' }: StageProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const fit = () => {
      const { width, height } = el.getBoundingClientRect();
      if (width > 0 && height > 0) {
        setScale(Math.min(width / layout.W, height / layout.H));
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener('resize', fit);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, [mode]);

  return (
    <div ref={boxRef} className={mode === 'fullscreen' ? 'viewport' : 'stage-embedded'}>
      <div className="stage" style={{ transform: `scale(${scale}) translate(-50%, -50%)` }}>
        {children}
      </div>
    </div>
  );
}
