// Part 3 of the v2 deck: Q&R pause after Part 2 (V25), chapter divider (V26),
// working world, mini-tools & closing wisdom (V27–V33).
import type { SlideDef } from '../../../engine/types';
import { V25 } from './V25';
import { V26 } from './V26';
import { V27 } from './V27';
import { V28 } from './V28';
import { V29 } from './V29';
import { V30 } from './V30';
import { V31 } from './V31';
import { V32 } from './V32';
import { V33 } from './V33';

const st = (...ids: string[]) => ids.map((id) => ({ id }));

export const V2_P3: SlideDef[] = [
  { key: 'V25', title: null, states: st('2·q'), Figure: V25 },
  { key: 'V26', title: null, states: st('3·0'), Figure: V26 },
  { key: 'V27', title: 'Filtrer le bruit', states: st('3.1·a', '3.1·b'), Figure: V27 },
  { key: 'V28', title: 'Ce qui se resserre : la porte d’entrée en CDI', states: st('3.1·c', '3.1·d'), Figure: V28 },
  { key: 'V29', title: 'Où va la valeur humaine', states: st('3.2·a', '3.2·b'), Figure: V29 },
  { key: 'V30', title: 'CV et tri automatique', states: st('3.3·a', '3.3·b'), Figure: V30, heroes: ['H5'] },
  { key: 'V31', title: 'Ce qui change dans le recrutement', states: st('3.3·c', '3.3·d'), Figure: V31 },
  { key: 'V32', title: 'Créer un mini-outil, sans savoir coder', states: st('3.4·a', '3.4·b', '3.4·c'), Figure: V32 },
  { key: 'V33', title: 'Pour la suite', states: st('3.5·a', '3.5·b', '3.5·c'), Figure: V33 },
];
