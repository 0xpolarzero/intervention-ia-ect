// S05 · 1.1·a–c — the application wraps a model that continues text (C0); clean
// scene transition to H1 token-by-token prediction ending on two opposite
// continuations (C1); in direct continuity on that exact final frame, a copper
// brace links both continuations ("2 suites plausibles") leading straight into
// "Plausible ≠ vrai → Hallucination" (C2).
import { useLayoutEffect, useRef, useState } from 'react';
import { HeroVideo } from '../../engine/HeroVideo';
import { useMo } from '../../engine/motion';
import { Arrow, Brace, Dotted, Ink, Line, Path, Scene, Txt, frameD, poly } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';
import { H1L, Token, inputMargin, rowStyle } from '../../hero/h1';

const CX = 960;
const APP = { x: 440, y: 400, w: 1040, h: 380 };
const MODEL = { x: 700, y: 500, w: 520, h: 216 };

/** C0: an unfinished line goes through Application ⊃ Modèle and comes out continued. */
function Pipeline() {
  return (
    <>
      <Ink>
        <Dotted d={poly([[1196, 286], [1326, 286]])} color="mute" w={6} gap={18} delay={0.22} dur={0.4} />
        <Arrow pts={[[CX, 322], [CX, MODEL.y - 8]]} w={3} delay={0.32} dur={0.45} head={14} />
        <Path d={frameD(APP.x, APP.y, APP.w, APP.h, { side: 'top', from: 470, to: 724 })} w={4} cap="butt" join="miter" delay={0.1} dur={0.75} />
        <Path d={frameD(MODEL.x, MODEL.y, MODEL.w, MODEL.h)} w={5} join="miter" delay={0.42} dur={0.65} />
        <Arrow pts={[[CX, MODEL.y + MODEL.h + 8], [CX, 830]]} w={3} delay={0.95} dur={0.38} head={14} />
      </Ink>
      <Txt x={596} y={256} size={44} delay={0.05}>
        Selon une étude, le télétravail
      </Txt>
      <Txt x={484} y={373} size={44} delay={0.14}>
        Application
      </Txt>
      <Txt x={484} y={428} size={36} color="mute" delay={0.2}>
        ChatGPT · Claude · Gemini
      </Txt>
      <Txt x={CX} y={520} align="center" size={52} delay={0.5}>
        Modèle
      </Txt>
      <Txt x={CX} y={592} align="center" size={36} color="mute" delay={0.6}>
        paramètres mathématiques
      </Txt>
      <Txt x={CX} y={642} align="center" size={36} color="mute" delay={0.68}>
        <span style={{ color: 'var(--accent)' }}>≠</span> base de données
      </Txt>
      <Txt x={CX} y={846} align="center" size={44} delay={1.15}>
        <span style={{ color: 'var(--mute)' }}>Selon une étude, le télétravail</span> augmente la productivité
      </Txt>
    </>
  );
}

/**
 * C2: stays directly on H1's final frame (two opposite plausible continuations).
 * Measures the exact right edge of the upper continuation so the copper brace
 * lands pixel-tight next to the fork, then states the consequence in one
 * left-to-right reading: Plausible ≠ vrai → Hallucination.
 */
function Consequence({ show }: { show: boolean }) {
  const topRef = useRef<HTMLDivElement>(null);
  const [rightEdge, setRightEdge] = useState<number>(1594);

  useLayoutEffect(() => {
    const el = topRef.current;
    if (!el) return;
    const stage = el.closest('.stage') as HTMLElement | null;
    const k = stage ? stage.getBoundingClientRect().width / 1920 || 1 : 1;
    const stageLeft = stage ? stage.getBoundingClientRect().left : 0;
    const r = (el.getBoundingClientRect().right - stageLeft) / k;
    if (r > 1200 && r < 1760) setRightEdge(Math.round(r));
  }, []);

  const bx = rightEdge + 26;
  const topY = H1L.top - H1L.dy + 6;
  const botY = H1L.top + H1L.dy + H1L.lineH + 14;
  const midY = (topY + botY) / 2;
  const SEP_Y = 656;
  const ROW_Y = 736;

  return (
    <>
      {/* Invisible mirror of H1's final row to locate the exact right edge of the fork. */}
      <div style={{ ...rowStyle, color: 'transparent', pointerEvents: 'none' }} aria-hidden>
        {H1L.input.map(([t], i) => (
          <Token key={i} text={t} margin={inputMargin(i, 1)} />
        ))}
        <div style={{ position: 'relative', marginLeft: H1L.gap }}>
          <div ref={topRef} style={{ display: 'flex', transform: `translate(${H1L.dx}px, ${-H1L.dy}px)` }}>
            {H1L.cycles.map((c, k) => (
              <Token key={k} text={c.words[c.pick]} margin={k ? H1L.gap : 0} />
            ))}
          </div>
        </div>
      </div>

      <Ink>
        {/* Vertical copper brace closing right around both opposite continuations. */}
        <Brace x1={bx} y1={botY} x2={bx} y2={topY} depth={26} color="accent" w={4} show={show} delay={0.05} dur={0.45} />
        {/* Hairline separating the example from its direct consequence. */}
        <Line x1={250} y1={SEP_Y} x2={1670} y2={SEP_Y} color="rule" w={2} show={show} delay={0.28} dur={0.45} />
        {/* Direct logical link: Plausible ≠ vrai → Hallucination. */}
        <Arrow pts={[[846, ROW_Y + 48], [954, ROW_Y + 48]]} color="accent" w={5} head={18} show={show} delay={0.62} dur={0.32} />
      </Ink>

      <Txt x={bx + 42} y={midY - 46} size={36} lh={1.22} color="accent" show={show} delay={0.22}>
        2 suites
        <br />
        plausibles
      </Txt>

      <Txt x={250} y={ROW_Y} size={84} style={{ letterSpacing: '-0.025em', lineHeight: 1.08 }} show={show} delay={0.42}>
        Plausible <span style={{ color: 'var(--accent)' }}>≠</span> vrai
      </Txt>

      <Txt x={990} y={ROW_Y - 4} size={64} style={{ letterSpacing: '-0.02em', lineHeight: 1.1 }} show={show} delay={0.8}>
        Hallucination
      </Txt>
      <Txt x={990} y={ROW_Y + 78} size={36} color="mute" lh={1.26} show={show} delay={0.9}>
        Fait, référence ou règle inventée avec assurance
      </Txt>
    </>
  );
}

export function S05({ step }: SlideProps) {
  const mo = useMo();
  return (
    <Scene activeKey={step === 0 ? 'pipe' : 'tokens'}>
      {step === 0 ? (
        <Pipeline />
      ) : (
        <>
          <HeroVideo id="H1" show play={mo.fwd && step === 1} />
          <Consequence show={step >= 2} />
        </>
      )}
    </Scene>
  );
}
