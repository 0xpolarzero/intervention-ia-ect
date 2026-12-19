// V04 · 1.1·a–c — an application wraps a model that continues text (a); the
// H1 clip cuts a sentence into tokens and predicts two plausible continuations
// (b); on H1's final frame, a brace joins both continuations and the
// consequence reads left to right below them: Plausible ≠ vrai → Hallucination (c).
import { useLayoutEffect, useRef, useState } from 'react';
import { HeroVideo } from '../../../engine/HeroVideo';
import { useMo } from '../../../engine/motion';
import { Arrow, Brace, Dotted, Ink, Line, Path, Scene, Txt, frameD, poly } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';
import { H1L, Token, inputMargin, rowStyle } from '../../../hero/h1';

const CX = 960;
const APP = { x: 360, y: 410, w: 1200, h: 390 };
const MODEL = { x: 560, y: 500, w: 800, h: 240 };
const accent = { color: 'var(--accent)' };

/** Step a: an unfinished sentence goes through Application ⊃ Modèle and comes out continued. */
function Pipeline() {
  return (
    <>
      <Ink>
        <Dotted d={poly([[1206, 292], [1330, 292]])} color="mute" w={6} gap={18} delay={0.22} dur={0.4} />
        <Arrow pts={[[CX, 330], [CX, MODEL.y - 8]]} w={3} delay={0.32} dur={0.45} head={14} />
        <Path d={frameD(APP.x, APP.y, APP.w, APP.h, { side: 'top', from: 390, to: 650 })} w={4} cap="butt" join="miter" delay={0.1} dur={0.75} />
        <Path d={frameD(MODEL.x, MODEL.y, MODEL.w, MODEL.h)} w={5} join="miter" delay={0.42} dur={0.65} />
        <Arrow pts={[[CX, MODEL.y + MODEL.h + 8], [CX, 836]]} w={3} delay={0.95} dur={0.38} head={14} />
      </Ink>
      <Txt x={610} y={262} size={44} delay={0.05}>
        Selon une étude, le télétravail
      </Txt>
      <Txt x={404} y={383} size={44} delay={0.14}>
        Application
      </Txt>
      <Txt x={404} y={440} size={34} color="mute" delay={0.2}>
        ChatGPT · Claude · Gemini
      </Txt>
      <Txt x={CX} y={516} align="center" size={52} delay={0.5}>
        Modèle
      </Txt>
      <Txt x={CX} y={596} align="center" size={34} color="mute" delay={0.6}>
        programme entraîné sur des milliards de textes
      </Txt>
      <Txt x={CX} y={646} align="center" size={34} color="mute" delay={0.68}>
        <span style={accent}>≠</span> une encyclopédie
      </Txt>
      <Txt x={CX} y={848} align="center" size={44} delay={1.15}>
        <span style={{ color: 'var(--mute)' }}>Selon une étude, le télétravail</span> augmente la productivité
      </Txt>
    </>
  );
}

/**
 * Step c, drawn over H1's final still. An invisible copy of the clip's last
 * row gives the exact right edge of the upper continuation, so the brace sits
 * right next to the fork; the consequence stays below y = 656, clear of the clip.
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
        <Brace x1={bx} y1={botY} x2={bx} y2={topY} depth={26} color="accent" w={4} show={show} delay={0.05} dur={0.45} />
        <Line x1={250} y1={SEP_Y} x2={1670} y2={SEP_Y} color="rule" w={2} show={show} delay={0.28} dur={0.45} />
        <Arrow pts={[[846, ROW_Y + 48], [954, ROW_Y + 48]]} color="accent" w={5} head={18} show={show} delay={0.62} dur={0.32} />
      </Ink>

      <Txt x={bx + 42} y={midY - 46} size={36} lh={1.22} color="accent" show={show} delay={0.22}>
        2 suites
        <br />
        plausibles
      </Txt>
      <Txt x={250} y={ROW_Y} size={84} style={{ letterSpacing: '-0.025em', lineHeight: 1.08 }} show={show} delay={0.42}>
        Plausible <span style={accent}>≠</span> vrai
      </Txt>
      <Txt x={990} y={ROW_Y - 4} size={64} style={{ letterSpacing: '-0.02em', lineHeight: 1.1 }} show={show} delay={0.8}>
        Hallucination
      </Txt>
      <Txt x={990} y={ROW_Y + 78} size={36} color="mute" show={show} delay={0.9}>
        fabriquer avec assurance ce qui sonne crédible
      </Txt>
    </>
  );
}

export function V04({ step }: SlideProps) {
  const mo = useMo();
  return (
    <Scene activeKey={step === 0 ? 'app' : 'tokens'}>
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
