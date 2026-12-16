// S30 · 4.4·c–d — the title wraps, so the figure starts at y ≥ 300. A dense,
// uniform pile of applications done at a distance raises one question, with
// two plain ISE figures (C0). Then the two answers some recruiters try, side
// by side: live, in-person assessment (linked in copper to colles and
// admission orals) and supervised tests with AI allowed (C1).
import { Arrow, Ink, Line, Scene, Txt } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';

/* C0 ------------------------------------------------------------------- */
const PILE = { x: 160, w: 380, top: 330, n: 26, pitch: 13 };

function Saturation() {
  return (
    <>
      <Ink>
        {Array.from({ length: PILE.n }, (_, i) => {
          const y = PILE.top + (PILE.n - 1 - i) * PILE.pitch;
          return <Line key={i} x1={PILE.x} y1={y} x2={PILE.x + PILE.w} y2={y} color="rule" w={6} delay={0.06 + i * 0.018} dur={0.15} />;
        })}
      </Ink>
      <Txt x={PILE.x} y={680} size={40} delay={0.38}>
        Candidatures nombreuses
      </Txt>
      <Txt x={PILE.x} y={734} size={40} delay={0.46}>
        Exercices à distance
      </Txt>
      <Txt x={PILE.x} y={830} size={56} delay={0.82}>
        Qui a fait le travail&#8239;?
      </Txt>

      <Txt x={810} y={330} size={34} color="mute" delay={0.6}>
        ISE 2026 · recrutement de jeunes diplômés · Royaume-Uni
      </Txt>
      <Txt x={810} y={420} size={120} className="num" delay={0.9}>
        141<span className="u">&#8239;/ offre</span>
      </Txt>
      <Txt x={816} y={566} size={36} color="mute" delay={0.98}>
        candidatures
      </Txt>
      <Txt x={1310} y={420} size={120} className="num" delay={1.18}>
        92<span className="u">&#8239;%</span>
      </Txt>
      <Txt x={1316} y={566} size={36} color="mute" lh={1.25} delay={1.26}>
        des employeurs soupçonnent
        <br />
        ou constatent triche
        <br />
        ou inconduite, dont IA
      </Txt>
    </>
  );
}

/* C1 ------------------------------------------------------------------- */
const LX = 500;
const RX = 1420;

function Live() {
  return (
    <>
      <Ink>
        <Line x1={960} y1={320} x2={960} y2={900} color="rule" w={2} dur={0.42} />
        <Arrow pts={[[LX, 690], [LX, 790]]} color="accent" w={5} delay={0.84} dur={0.3} />
      </Ink>
      <Txt x={LX} y={320} align="center" size={44} delay={0.1}>
        Présentiel &amp; mises en situation
      </Txt>
      <Txt x={LX} y={410} align="center" size={120} className="num" delay={0.34}>
        41<span className="u">&#8239;%</span>
        <span style={{ fontSize: 56, letterSpacing: '-0.012em' }}>&#8239;&#8239;(+9&#8239;pts)</span>
      </Txt>
      <Txt x={LX} y={548} align="center" size={34} color="mute" lh={1.25} delay={0.48}>
        des entreprises recrutant des cadres
        <br />
        APEC · France · depuis 2022
      </Txt>
      <Txt x={LX} y={810} align="center" size={48} color="accent" delay={1.06}>
        Colles &amp; oraux d’admission
      </Txt>

      <Txt x={RX} y={320} align="center" size={44} delay={0.62}>
        Épreuves supervisées avec IA
      </Txt>
      <Txt x={RX} y={470} align="center" size={48} lh={1.3} delay={0.8}>
        Guider l’outil
        <br />
        &amp; repérer ses erreurs
        <br />
        en direct
      </Txt>
    </>
  );
}

export function S30({ step }: SlideProps) {
  return (
    <Scene activeKey={step === 0 ? 'sat' : 'live'}>
      {step === 0 ? <Saturation /> : <Live />}
    </Scene>
  );
}
