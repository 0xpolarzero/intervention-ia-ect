// S10 · 1.4·a–b — inside the application, two independent levers: thinking
// longer ≠ searching the web (C0); zooming out, the application runs on third-
// party servers and three kinds of content stop on the user's side (C1).
import { Arrow, Box, Dot, Ink, Line, Path, Place, Reveal, Txt, arcD, frameD, onCircle } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';

// The title wraps here, so the whole figure sits 34 px lower than its coordinates.
const layer = { position: 'absolute', inset: 0 } as const;
const lower = { position: 'absolute', left: 0, top: 34, width: 1920, height: 1080 } as const;
const LOOP = { cx: 560, cy: 520, r: 78, t0: 0.1, t1: 0.94 };
const loopEnd = onCircle(LOOP.cx, LOOP.cy, LOOP.r, LOOP.t1);
const WEB_Y = 520;
const KEPT = [
  ['Intime', 430],
  ['Médical identifiant', 560],
  ['Confidentiel en stage', 690],
] as const;

function Levers({ show }: { show: boolean }) {
  return (
    <Reveal show={show} rise={0} style={layer}>
      <Ink>
        <Arrow
          d={arcD(LOOP.cx, LOOP.cy, LOOP.r, LOOP.t0, LOOP.t1)}
          end={{ x: loopEnd[0], y: loopEnd[1], angle: 2 * Math.PI * LOOP.t1 }}
          w={5}
          delay={0.35}
          dur={0.65}
        />
        {[488, 520, 552].map((y, i) => (
          <Line key={y} x1={1650} y1={y} x2={1650 + [110, 92, 120][i]} y2={y} color="mute" w={6} delay={0.72 + i * 0.05} dur={0.25} />
        ))}
        <Arrow pts={[[1626, WEB_Y], [1384, WEB_Y]]} w={5} delay={0.9} dur={0.45} />
        <Dot cx={1362} cy={WEB_Y} r={11} color="ink" delay={1.25} />
      </Ink>
      <Txt x={240} y={360} size={36} color="mute" delay={0.14}>Consignes · Mémoire · Outils</Txt>
      <Txt x={LOOP.cx} y={640} align="center" size={48} delay={0.5}>Mode raisonnement</Txt>
      <Txt x={LOOP.cx} y={704} align="center" size={40} color="mute" delay={0.6}>Réfléchir</Txt>
      <Txt x={960} y={436} align="center" size={170} className="num" color="accent" delay={0.75} rise={0}>≠</Txt>
      <Txt x={1705} y={428} align="center" size={34} color="mute" delay={0.72}>Web</Txt>
      <Txt x={1362} y={640} align="center" size={48} delay={1.08}>Recherche web</Txt>
      <Txt x={1362} y={704} align="center" size={40} color="mute" delay={1.18}>Injecter des sources</Txt>
    </Reveal>
  );
}

function Privacy({ show }: { show: boolean }) {
  return (
    <>
      <Ink>
        <Path d={frameD(1040, 300, 760, 520, { side: 'top', from: 1064, to: 1386 })} w={3} cap="butt" join="miter" show={show} delay={0.42} dur={0.7} />
        <Line x1={900} y1={380} x2={900} y2={740} color="accent" w={10} show={show} delay={0.85} dur={0.4} />
        {KEPT.map(([, y], i) => (
          <Line key={y} x1={790} y1={y} x2={880} y2={y} w={4} show={show} delay={0.68 + i * 0.09} dur={0.28} />
        ))}
      </Ink>
      <Txt x={1080} y={273} size={44} show={show} delay={0.52}>Serveurs tiers</Txt>
      {KEPT.map(([label, y], i) => (
        <Txt key={label} x={760} y={y - 27} align="right" size={44} show={show} delay={0.64 + i * 0.09}>
          {label}
        </Txt>
      ))}
    </>
  );
}

export function S10({ step }: SlideProps) {
  const c1 = step >= 1;
  return (
    <div style={lower}>
      <Ink>
        {/* Wait 140 ms for Levers to fade out cleanly, then zoom the Application box smoothly into Serveurs tiers. */}
        <Box x={c1 ? 1180 : 200} y={c1 ? 470 : 280} w={c1 ? 480 : 1360} h={c1 ? 220 : 560} sw={4} dur={0.75} glideDelay={c1 ? 0.12 : 0} />
      </Ink>
      <Place x={c1 ? 1306 : 240} y={c1 ? 553 : 304} delay={c1 ? 0.12 : 0}>
        <Txt x={0} y={0} size={44}>Application</Txt>
      </Place>
      <Levers show={!c1} />
      <Privacy show={c1} />
    </div>
  );
}
