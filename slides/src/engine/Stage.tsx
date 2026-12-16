import { useLayoutEffect, useState, type ReactNode } from 'react';
import { layout } from '../theme/tokens';

/** Scales the 1920 × 1080 canvas to fit the window, centred, letterboxed in white. */
export function Stage({ children }: { children: ReactNode }) {
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / layout.W, window.innerHeight / layout.H));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  return (
    <div className="viewport">
      <div className="stage" style={{ transform: `scale(${scale}) translate(-50%, -50%)` }}>
        {children}
      </div>
    </div>
  );
}
