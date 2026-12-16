// Part 2, verification (S11–S19): 9 slides, 21 states.
import type { SlideDef } from '../../engine/types';
import { S11 } from './S11';
import { S12 } from './S12';
import { S13 } from './S13';
import { S14 } from './S14';
import { S15 } from './S15';
import { S16 } from './S16';
import { S17 } from './S17';
import { S18 } from './S18';
import { S19 } from './S19';

const st = (...ids: string[]) => ids.map((id) => ({ id }));

export const P2_SLIDES: SlideDef[] = [
  { key: 'S11', title: 'La fiabilité varie même entre deux tâches proches', states: st('2.1·a', '2.1·b'), Figure: S11 },
  { key: 'S12', title: 'L’IA est un gain net quand vérifier coûte moins cher', states: st('2.1·c', '2.1·d', '2.1·e'), Figure: S12, heroes: ['H3'] },
  { key: 'S13', title: 'Le critère peut passer au vert sans répondre à l’intention', states: st('2.2·a', '2.2·b'), Figure: S13 },
  { key: 'S14', title: 'Une vérification annoncée reste à prouver', states: st('2.2·c', '2.2·d'), Figure: S14 },
  { key: 'S15', title: 'Guider, repérer, recommencer vous rend la main', states: st('2.3·a', '2.3·b', '2.3·c'), Figure: S15 },
  { key: 'S16', title: 'Clarifier ensemble, exécuter dans un fil neuf', states: st('2.3·d', '2.3·e', '2.3·f'), Figure: S16, heroes: ['H4'] },
  { key: 'S17', title: 'Le résultat est pondéré par votre expertise', states: st('2.4·a', '2.4·b'), Figure: S17 },
  { key: 'S18', title: 'Qui repère une piste médicale pertinente ?', states: st('2.4·c', '2.4·d'), Figure: S18 },
  { key: 'S19', title: '20 questions de logique avec ChatGPT', states: st('2.4·e', '2.4·f'), Figure: S19 },
];
