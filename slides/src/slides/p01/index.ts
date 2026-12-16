// Introduction (quiet cover S01 + 4-part roadmap S02) and Part 1, how an answer is generated (S05–S10).
import type { SlideDef } from '../../engine/types';
import { S01 } from './S01';
import { S04 } from './S04';
import { S05 } from './S05';
import { S06 } from './S06';
import { S07 } from './S07';
import { S08 } from './S08';
import { S09 } from './S09';
import { S10 } from './S10';

const st = (...ids: string[]) => ids.map((id) => ({ id }));

export const P01_SLIDES: SlideDef[] = [
  { key: 'S01', title: null, states: st('0·a'), Figure: S01 },
  { key: 'S02', title: 'La vérification est au cœur du problème', states: st('0·b'), Figure: S04 },
  { key: 'S05', title: 'Le modèle prédit la suite la plus probable', states: st('1.1·a', '1.1·b', '1.1·c'), Figure: S05, heroes: ['H1'] },
  { key: 'S06', title: 'Ce barème encourage le modèle à deviner', states: st('1.1·d'), Figure: S06 },
  { key: 'S07', title: 'L’application renvoie le contexte à un modèle figé', states: st('1.2·a', '1.2·b'), Figure: S07, heroes: ['H2'] },
  { key: 'S08', title: 'Nos préférences récompensent la complaisance', states: st('1.3·a', '1.3·b'), Figure: S08 },
  { key: 'S09', title: 'Un vérificateur automatique change ce qu’il apprend', states: st('1.3·c', '1.3·d'), Figure: S09 },
  { key: 'S10', title: 'Réfléchir plus longtemps n’apporte aucune source nouvelle', states: st('1.4·a', '1.4·b'), Figure: S10 },
];
