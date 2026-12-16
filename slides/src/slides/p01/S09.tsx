// S09 · 1.3·c–d — a hidden draft, a final answer and a binary checker (C0);
// then the working hypothesis that follows from the two training methods (C1).
import { Arrow, Brace, Ink, Path, Scene, Txt, frameD } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';

// The whole figure sits 50 px lower than its coordinates, to balance the page.
const lower = { position: 'absolute', left: 0, top: 50, width: 1920, height: 1080 } as const;
const Y = 494;

function Chain() {
  return (
    <>
      <Ink>
        <Brace x1={520} y1={352} x2={160} y2={352} depth={26} w={3} delay={0.12} dur={0.42} />
        <Path d={frameD(160, 384, 360, 220)} color="mute" w={3} dash="14 10" cap="butt" delay={0.22} dur={0.55} />
        <Arrow pts={[[548, Y], [642, Y]]} w={3} delay={0.62} dur={0.26} head={14} />
        <Path d={frameD(670, 424, 220, 140)} w={4} join="miter" delay={0.76} dur={0.42} />
        {[0, 1, 2].map((i) => (
          <Path key={i} d={`M700 ${462 + i * 32} h${[160, 170, 110][i]}`} w={6} cap="butt" delay={0.9 + i * 0.05} dur={0.22} />
        ))}
        <Arrow pts={[[918, Y], [1012, Y]]} w={3} delay={1.08} dur={0.26} head={14} />
        <Path d={frameD(1040, 414, 320, 160)} w={4} join="miter" delay={1.22} dur={0.42} />
        <Path d={`M1360 ${Y} C1400 ${Y} 1412 430 1452 430`} color="accent" w={6} cap="butt" delay={1.52} dur={0.32} />
        <Path d={`M1360 ${Y} C1400 ${Y} 1412 558 1452 558`} color="mute" w={4} cap="butt" delay={1.58} dur={0.32} />
      </Ink>
      <Txt x={160} y={262} size={44} delay={0.05}>
        Mode raisonnement <span style={{ color: 'var(--mute)' }}>(Thinking)</span>
      </Txt>
      <Txt x={192} y={404} size={36} color="mute" delay={0.34}>essais</Txt>
      <Txt x={192} y={460} size={36} color="mute" delay={0.4}>calculs</Txt>
      <Txt x={192} y={516} size={36} color="mute" delay={0.46}>auto-contrôles</Txt>
      <Txt x={340} y={630} align="center" size={44} delay={0.52}>Brouillon interne</Txt>
      <Txt x={780} y={630} align="center" size={44} delay={0.95}>Réponse finale</Txt>
      <Txt x={1200} y={441} align="center" size={40} lh={1.2} delay={1.32}>
        Vérificateur
        <br />
        automatique
      </Txt>
      <Txt x={1474} y={402} size={44} color="accent" delay={1.7}>Validée</Txt>
      <Txt x={1474} y={530} size={44} color="mute" delay={1.76}>Rejetée</Txt>
    </>
  );
}

const L = 500;
const R = 1420;

function Hypothesis() {
  return (
    <>
      <Ink>
        <Path d="M960 330 V 740" color="rule" w={2} delay={0.08} dur={0.42} />
        <Arrow pts={[[L, 486], [L, 598]]} w={4} delay={0.45} dur={0.34} />
        <Arrow pts={[[R, 486], [R, 598]]} color="mute" w={4} dash="10 9" delay={0.78} dur={0.34} />
      </Ink>
      <Txt x={960} y={262} align="center" size={36} color="mute" delay={0.04}>
        Hypothèse de travail
      </Txt>
      <Txt x={L} y={338} align="center" size={52} delay={0.18}>Vérificateur automatique</Txt>
      <Txt x={L} y={414} align="center" size={40} color="mute" delay={0.28}>Code · Maths · Logique</Txt>
      <Txt x={L} y={622} align="center" size={52} color="accent" delay={0.68}>Tend à être plus fiable</Txt>
      <Txt x={R} y={338} align="center" size={52} delay={0.52}>Préférences humaines</Txt>
      <Txt x={R} y={414} align="center" size={40} color="mute" delay={0.62}>Dissertation · Conseil · Droit nuancé</Txt>
      <Txt x={R} y={622} align="center" size={52} delay={1.02}>Plus fluide et complaisant</Txt>
    </>
  );
}

export function S09({ step }: SlideProps) {
  return (
    <div style={lower}>
      <Scene activeKey={step === 0 ? 'chain' : 'hyp'}>
        {step === 0 ? <Chain /> : <Hypothesis />}
      </Scene>
    </div>
  );
}
