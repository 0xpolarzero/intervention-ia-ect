// v2 deck, introduction and Part 1 (how it works): V02–V10.
import type { SlideDef } from '../../../engine/types';
import { V02 } from './V02';
import { V03 } from './V03';
import { V04 } from './V04';
import { V05 } from './V05';
import { V06 } from './V06';
import { V07 } from './V07';
import { V08 } from './V08';
import { V09 } from './V09';
import { V10 } from './V10';

const st = (...ids: string[]) => ids.map((id) => ({ id }));

export const V2_P01: SlideDef[] = [
  { key: 'V02', title: 'Trois étapes pour cette séance', states: st('0·b', '0·c', '0·d', '0·e'), Figure: V02 },
  { key: 'V03', title: null, states: st('1·0'), Figure: V03 },
  { key: 'V04', title: 'Un modèle devine la suite la plus probable', states: st('1.1·a', '1.1·b', '1.1·c'), Figure: V04, heroes: ['H1'] },
  { key: 'V05', title: 'Pourquoi il devine au lieu de dire « je ne sais pas »', states: st('1.1·d', '1.1·e'), Figure: V05 },
  { key: 'V06', title: 'Le modèle est figé : tout passe par le contexte', states: st('1.2·a', '1.2·b', '1.2·c', '1.2·d'), Figure: V06, heroes: ['H2'] },
  { key: 'V07', title: 'Deux façons d’en faire un assistant', states: st('1.3·a', '1.3·b', '1.3·c'), Figure: V07 },
  { key: 'V08', title: 'D’un simple chat à un agent', states: st('1.4·a', '1.4·b'), Figure: V08 },
  { key: 'V09', title: 'Tout part sur des serveurs extérieurs', states: st('1.5·a', '1.5·b'), Figure: V09 },
  { key: 'V10', title: null, states: st('1·q'), Figure: V10 },
];
