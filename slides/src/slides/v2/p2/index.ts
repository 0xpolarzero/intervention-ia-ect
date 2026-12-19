// Part 2 (v2), using AI and still learning (V11–V24): 14 slides, 30 states.
import type { SlideDef } from '../../../engine/types';
import { V11 } from './V11';
import { V12 } from './V12';
import { V13 } from './V13';
import { V14 } from './V14';
import { V15 } from './V15';
import { V16 } from './V16';
import { V17 } from './V17';
import { V18 } from './V18';
import { V19 } from './V19';
import { V20 } from './V20';
import { V20b } from './V20b';
import { V21 } from './V21';
import { V22 } from './V22';
import { V23 } from './V23';
import { V24 } from './V24';

const st = (...ids: string[]) => ids.map((id) => ({ id }));

export const V2_P2: SlideDef[] = [
  { key: 'V11', title: null, states: st('2·0'), Figure: V11 },
  { key: 'V12', title: 'Aller plus vite sur ce que vous savez déjà évaluer', states: st('2.1·a', '2.1·b'), Figure: V12 },
  { key: 'V13', title: 'Il génère bien plus vite qu’on ne peut vérifier', states: st('2.1·c'), Figure: V13, heroes: ['H3'] },
  { key: 'V14', title: 'Tout ce qui reste implicite dans votre demande', states: st('2.2·a', '2.2·b', '2.2·c'), Figure: V14 },
  { key: 'V15', title: 'Deux premiers réflexes', states: st('2.3·a', '2.3·b'), Figure: V15 },
  { key: 'V16', title: 'Réflexe 3 : repartir d’un fil vierge', states: st('2.3·c', '2.3·d'), Figure: V16, heroes: ['H4'] },
  { key: 'V17', title: 'Partager en groupe', states: st('2.3·e', '2.3·f'), Figure: V17 },
  { key: 'V18', title: 'Sans bases, double piège', states: st('2.4·a', '2.4·b', '2.4·c'), Figure: V18 },
  { key: 'V19', title: 'Oxford : qui repère une piste médicale pertinente ?', states: st('2.4·d', '2.4·e'), Figure: V19 },
  { key: 'V20', title: '20 questions de logique avec ChatGPT', states: st('2.4·f', '2.4·g'), Figure: V20 },
  { key: 'V20b', title: 'Comment se construisent de vraies bases', states: st('2.4·h', '2.4·i'), Figure: V20b },
  { key: 'V21', title: 'Vous êtes dans la pente raide de vos fondations', states: st('2.5·a', '2.5·b'), Figure: V21 },
  { key: 'V22', title: 'Apprendre demande de la friction', states: st('2.5·c', '2.5·d'), Figure: V22 },
  { key: 'V23', title: 'Wharton : chat libre vs mode tuteur', states: st('2.5·e', '2.5·f', '2.5·g'), Figure: V23 },
  { key: 'V24', title: 'Ce qui fait la différence en prépa', states: st('2.5·h', '2.5·i'), Figure: V24 },
];
