// V07 · 1.3·a–c — the two ways a model is trained into an assistant: human
// preferences, which reward complacency (a); automatic verification, where a
// machine checks the result (b); then the rule this gives for each subject (c).
import { Arc, Circle, Ink, Line, Txt } from '../../../engine/primitives';
import type { SlideProps } from '../../../engine/types';

const LX = 140;
const RX = 1010;
const accent = { color: 'var(--accent)' };

export function V07({ step }: SlideProps) {
  const b = step >= 1;
  const c = step >= 2;
  return (
    <>
      <Ink>
        <Circle cx={250} cy={535} r={86} color="rule" w={10} delay={0.4} dur={0.5} />
        <Arc cx={250} cy={535} r={86} to={0.48} color="accent" w={10} delay={0.75} dur={0.6} />
        <Line x1={960} y1={296} x2={960} y2={750} color="rule" w={2} show={b} delay={0.02} dur={0.45} />
        <Line x1={RX} y1={590} x2={RX + 120} y2={590} color="accent" w={5} show={b} delay={0.6} dur={0.35} />
        <Line x1={LX} y1={784} x2={1780} y2={784} color="ink" w={2} show={c} delay={0.02} dur={0.55} />
      </Ink>

      {/* 1 · Human preferences */}
      <Txt x={LX} y={290} size={48} delay={0.05}>
        1 · Préférences humaines
      </Txt>
      <Txt x={LX} y={362} size={36} color="mute" delay={0.2}>
        agréable à lire · rassurant · <span style={accent}>complaisance</span>
      </Txt>
      <Txt x={250} y={512} w={170} align="center" size={46} className="num" color="accent" delay={0.9}>
        48 %
      </Txt>
      <Txt x={380} y={474} size={36} delay={1.0}>
        donne raison aux 2 camps
      </Txt>
      <Txt x={380} y={518} size={36} delay={1.05}>
        d’un même conflit
      </Txt>
      <Txt x={380} y={570} size={32} color="mute" delay={1.1}>
        Stanford
      </Txt>
      <Txt x={LX} y={650} size={34} delay={1.3}>
        « tu es sûr ? » → peut suffire à le faire changer d’avis
      </Txt>
      <Txt x={LX} y={706} size={34} color="mute" delay={1.45}>
        services commerciaux (choix éditoriaux)
      </Txt>

      {/* 2 · Automatic verification */}
      <Txt x={RX} y={290} size={48} show={b} delay={0.1}>
        2 · Vérification automatique
      </Txt>
      <Txt x={RX} y={362} w={770} size={36} color="mute" show={b} delay={0.25}>
        là où une machine contrôle objectivement si c’est juste ou faux
      </Txt>
      <Txt x={RX} y={500} size={56} show={b} delay={0.45}>
        Maths · Calcul · Code
      </Txt>
      <Txt x={RX} y={612} size={34} color="mute" show={b} delay={0.75}>
        récompensé seulement si ça passe le contrôle
      </Txt>

      {/* Rule for the students' subjects — aligned directly under each training column. */}
      <Txt x={960} y={800} align="center" size={34} color="accent" show={c} delay={0.2}>
        Règle simple pour vos matières
      </Txt>
      <Txt x={LX} y={862} size={36} color="mute" show={c} delay={0.35}>
        Dissertation · Droit · Management
      </Txt>
      <Txt x={LX} y={914} size={38} color="accent" show={c} delay={0.5}>
        agréable à lire, et plus complaisant
      </Txt>
      <Txt x={RX} y={862} size={36} color="mute" show={c} delay={0.65}>
        Maths · Calcul · Code
      </Txt>
      <Txt x={RX} y={912} size={42} show={c} delay={0.8}>
        tend à être plus fiable
      </Txt>
    </>
  );
}
