// S24 · 4.1·a–c — the title wraps, so the figure starts at y ≥ 300. One area
// holds in turn: the question that filters the noise between two opposite
// poles (C0); INSEE adoption as two bars on one 0–100 % scale (C1); the Klarna
// timeline, a single company case without extrapolation (C2).
import { Arrow, Dot, Ink, Line, Scene, Txt } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';

const acc = { color: 'var(--accent)' } as const;

/* C0 ------------------------------------------------------------------- */
const AXIS_Y = 620;
const POLES = [400, 1520];

function Filter() {
  return (
    <>
      <Ink>
        <Line x1={960} y1={492} x2={960} y2={AXIS_Y - 18} color="rule" w={3} delay={0.22} dur={0.22} />
        <Dot cx={960} cy={AXIS_Y} r={9} color="ink" delay={0.36} />
        <Arrow pts={[[930, AXIS_Y], [POLES[0], AXIS_Y]]} color="mute" w={3} delay={0.44} dur={0.42} />
        <Arrow pts={[[990, AXIS_Y], [POLES[1], AXIS_Y]]} color="mute" w={3} delay={0.44} dur={0.42} />
      </Ink>
      <Txt x={960} y={390} align="center" size={64} delay={0.04}>
        Qui gagne quoi à dire quoi&#8239;?
      </Txt>
      <Txt x={POLES[0]} y={AXIS_Y + 36} align="center" size={44} delay={0.76}>
        Hype · promesses
      </Txt>
      <Txt x={POLES[0]} y={AXIS_Y + 98} align="center" size={36} color="mute" delay={0.86}>
        → marchés
      </Txt>
      <Txt x={POLES[1]} y={AXIS_Y + 36} align="center" size={44} delay={0.76}>
        Peur
      </Txt>
      <Txt x={POLES[1]} y={AXIS_Y + 98} align="center" size={36} color="mute" delay={0.86}>
        → attention
      </Txt>
    </>
  );
}

/* C1 ------------------------------------------------------------------- */
const X0 = 300;
const PX = 12.6; // px per percentage point: 100 % ends at x = 1560
const BARS = [
  { label: 'Entreprises ≥ 10 salariés', v: 18, y: 548 },
  { label: 'Grandes entreprises (≥ 250 sal.)', v: 58, y: 716 },
];

function Insee() {
  return (
    <>
      <Ink>
        {BARS.map((b, i) => (
          <g key={b.label}>
            <Line x1={X0} y1={b.y} x2={X0 + 100 * PX} y2={b.y} color="rule" w={2} delay={0.16 + i * 0.08} dur={0.42} />
            <Line x1={X0} y1={b.y} x2={X0 + b.v * PX} y2={b.y} color="accent" w={44} delay={0.38 + i * 0.3} dur={0.42 + i * 0.24} />
          </g>
        ))}
      </Ink>
      <Txt x={X0} y={312} size={40} delay={0.04}>
        Entreprises utilisant ≥&#8239;1 technologie d’IA
      </Txt>
      <Txt x={X0} y={366} size={34} color="mute" delay={0.1}>
        INSEE · 2025 · secteurs marchands hors agriculture et finance
      </Txt>
      {BARS.map((b, i) => (
        <div key={b.label}>
          <Txt x={X0} y={b.y - 92} size={40} delay={0.22 + i * 0.3}>
            {b.label}
          </Txt>
          <Txt
            x={X0 + b.v * PX + 18}
            y={b.y - 44}
            size={96}
            className="num"
            delay={0.62 + i * 0.4}
            style={{ background: 'var(--paper)', padding: '0 14px' }}
          >
            {b.v}
            <span className="u">&#8239;%</span>
          </Txt>
        </div>
      ))}
      <Txt x={X0} y={830} size={48} delay={1.38}>
        Utilisation <span style={acc}>≠</span> gain de productivité mesuré
      </Txt>
    </>
  );
}

/* C2 ------------------------------------------------------------------- */
const TL_Y = 560;
const EVENTS = [
  { x: 380, date: 'Fév. 2024', text: '« Charge équivalente\nà 700 agents »', note: 'après un gel des embauches', color: 'ink' as const },
  { x: 960, date: '2025', text: 'Baisse de qualité\nreconnue', note: null, color: 'accent' as const },
  { x: 1540, date: null, text: 'Réembauches\nmodèle hybride', note: null, color: 'ink' as const },
];

function Klarna() {
  return (
    <>
      <Ink>
        <Arrow pts={[[EVENTS[0].x + 24, TL_Y], [EVENTS[1].x - 24, TL_Y]]} w={3} delay={0.48} dur={0.38} />
        <Arrow pts={[[EVENTS[1].x + 24, TL_Y], [EVENTS[2].x - 24, TL_Y]]} w={3} delay={1.04} dur={0.38} />
        {EVENTS.map((e, i) => (
          <Dot key={e.x} cx={e.x} cy={TL_Y} r={12} color={e.color} delay={0.2 + i * 0.56} />
        ))}
      </Ink>
      <Txt x={960} y={330} align="center" size={48} delay={0.04}>
        Klarna
      </Txt>
      {EVENTS.map((e, i) => (
        <div key={e.x}>
          {e.date && (
            <Txt x={e.x} y={TL_Y - 84} align="center" size={40} color="mute" delay={0.24 + i * 0.56}>
              {e.date}
            </Txt>
          )}
          <Txt x={e.x} y={TL_Y + 38} align="center" size={44} lh={1.2} color={e.color} delay={0.32 + i * 0.56} style={{ whiteSpace: 'pre' }}>
            {e.text}
          </Txt>
          {e.note && (
            <Txt x={e.x} y={TL_Y + 160} align="center" size={34} color="mute" delay={0.44 + i * 0.56}>
              {e.note}
            </Txt>
          )}
        </div>
      ))}
    </>
  );
}

export function S24({ step }: SlideProps) {
  return (
    <Scene activeKey={step}>
      {step === 0 ? <Filter /> : step === 1 ? <Insee /> : <Klarna />}
    </Scene>
  );
}
