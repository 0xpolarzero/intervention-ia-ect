// S16 · 2.3·d–f — a failed answer opens onto exactly three causes (C0); the H4
// clip contrasts correcting in a loop around a false anchor with a complete
// instruction pasted into a blank thread (C1); two independent tries then
// repeat the same plausible error, the limit of the loop (C2).
import { HeroVideo } from '../../engine/HeroVideo';
import { useMo } from '../../engine/motion';
import { Arrow, Brace, Ink, Line, Path, Place, Scene, Txt, frameD } from '../../engine/primitives';
import type { SlideProps } from '../../engine/types';

/* ------------------------------------------------------------- C0 -- */

const DOC = { x: 420, y: 440, w: 240, h: 200 };
const FROM = { x: 684, y: 540 };
const TIP = 1048;
const CAUSES = [
  ['Contexte', 'ce que j’ai donné', 380],
  ['Objectif', 'ce que j’ai demandé', 540],
  ['Limites de l’outil', 'ce qu’il peut faire', 700],
] as const;

function Diagnosis() {
  return (
    <>
      <Ink>
        <Path d={frameD(DOC.x, DOC.y, DOC.w, DOC.h)} w={4} join="miter" delay={0.06} dur={0.48} />
        {[480, 520, 560, 600].map((y, i) => (
          <Line
            key={y}
            x1={DOC.x + 32}
            y1={y}
            x2={DOC.x + 32 + [170, 150, 176, 110][i]}
            y2={y}
            color={i === 2 ? 'accent' : 'ink'}
            w={i === 2 ? 8 : 6}
            delay={0.22 + i * 0.05}
            dur={0.24}
          />
        ))}
        {CAUSES.map(([, , y], i) => (
          <Arrow
            key={y}
            d={`M${FROM.x} ${FROM.y} C${FROM.x + 170} ${FROM.y} ${TIP - 200} ${y} ${TIP} ${y}`}
            end={{ x: TIP, y, angle: 0 }}
            w={3}
            head={15}
            delay={0.55 + i * 0.12}
            dur={0.42}
          />
        ))}
      </Ink>
      <Txt x={DOC.x + DOC.w / 2} y={DOC.y + DOC.h + 24} align="center" size={44} delay={0.32}>
        Réponse ratée
      </Txt>
      {CAUSES.map(([label, sub, y], i) => (
        <div key={label}>
          <Txt x={TIP + 34} y={y - 50} size={52} delay={0.82 + i * 0.12}>
            {label}
          </Txt>
          <Txt x={TIP + 34} y={y + 16} size={36} color="mute" delay={0.9 + i * 0.12}>
            {sub}
          </Txt>
        </div>
      ))}
    </>
  );
}

/* ------------------------------------------------------------- C2 -- */

const SHEET = { w: 300, h: 300 };
const TRY_Y = 330;
const TRIES = [560, 1060] as const;
const ROWS = [380, 422, 464, 506, 548, 590].map((y) => y - TRY_Y);
const LENS = [220, 196, 236, 214, 228, 150];
/** The same row is wrong in both tries: plausible, so it looks like the others. */
const WRONG = 3;

function Sheet({ delay }: { delay: number }) {
  return (
    <Ink w={SHEET.w + 8} h={SHEET.h + 8}>
      <Path d={frameD(4, 4, SHEET.w, SHEET.h)} w={4} join="miter" delay={delay} dur={0.45} />
      {ROWS.map((y, i) => (
        <Line
          key={y}
          x1={36}
          y1={y + 4}
          x2={36 + LENS[i]}
          y2={y + 4}
          color={i === WRONG ? 'accent' : 'ink'}
          w={i === WRONG ? 8 : 6}
          delay={delay + 0.18 + i * 0.04}
          dur={0.22}
        />
      ))}
    </Ink>
  );
}

function Tries() {
  return (
    <>
      {/* One fresh instruction, run twice: the second try glides out of the first. */}
      <Place x={TRIES[0] - 4} y={TRY_Y - 4}>
        <Sheet delay={0.06} />
      </Place>
      <Place x={TRIES[1] - 4} y={TRY_Y - 4} delay={0.48} from={{ x: TRIES[0] - 4, opacity: 0 }}>
        <Sheet delay={0.48} />
      </Place>
      <Ink>
        <Brace x1={TRIES[0]} y1={668} x2={TRIES[1] + SHEET.w} y2={668} color="accent" w={4} depth={30} delay={1.06} dur={0.48} />
      </Ink>
      <Txt x={TRIES[0] + SHEET.w / 2} y={262} align="center" size={40} color="mute" delay={0.18}>
        Essai 1
      </Txt>
      <Txt x={TRIES[1] + SHEET.w / 2} y={262} align="center" size={40} color="mute" delay={0.62}>
        Essai 2
      </Txt>
      <Txt x={960} y={736} align="center" size={56} color="accent" delay={1.32}>
        Erreur systématique et plausible
      </Txt>
      <Txt x={960} y={818} align="center" size={36} color="mute" delay={1.44}>
        ex. distinction oubliée en économie
      </Txt>
    </>
  );
}

export function S16({ step }: SlideProps) {
  const mo = useMo();
  return (
    <Scene activeKey={step}>
      {step === 0 ? <Diagnosis /> : step === 1 ? <HeroVideo id="H4" show play={mo.fwd && step === 1} /> : <Tries />}
    </Scene>
  );
}
