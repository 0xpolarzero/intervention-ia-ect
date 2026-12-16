// Part 3, learning in prépa (S20–S23), part 4, the working world (S24–S32),
// and the closing slide with resources and questions (S33).
import type { SlideDef } from '../../engine/types';
import { S20 } from './S20';
import { S21 } from './S21';
import { S22 } from './S22';
import { S23 } from './S23';
import { S24 } from './S24';
import { S25 } from './S25';
import { S26 } from './S26';
import { S27 } from './S27';
import { S28 } from './S28';
import { S29 } from './S29';
import { S30 } from './S30';
import { S31 } from './S31';
import { S32 } from './S32';
import { S33 } from './S33';

const st = (...ids: string[]) => ids.map((id) => ({ id }));

export const P34_SLIDES: SlideDef[] = [
  { key: 'S20', title: 'Produire vite peut masquer une stagnation', states: st('3.1·a', '3.1·b'), Figure: S20 },
  { key: 'S21', title: 'Réussir avec l’IA ne garantit pas de réussir seul', states: st('3.2·a', '3.2·b'), Figure: S21 },
  { key: 'S22', title: 'Gardez l’effort qui fait retenir', states: st('3.3·a', '3.3·b'), Figure: S22 },
  { key: 'S23', title: 'Il voulait que je devienne un meilleur ingénieur', states: st('3.3·c', '3.3·d'), Figure: S23 },
  { key: 'S24', title: 'Utiliser l’IA ne prouve pas encore un gain de productivité', states: st('4.1·a', '4.1·b', '4.1·c'), Figure: S24 },
  { key: 'S25', title: 'Embauches en CDI : l’écart selon l’âge', states: st('4.2·a', '4.2·b'), Figure: S25 },
  { key: 'S26', title: 'Comprimer les tâches juniors menace la relève experte', states: st('4.2·c', '4.2·d'), Figure: S26 },
  { key: 'S27', title: 'Les prévisions de productivité varient d’un facteur dix', states: st('4.3·a', '4.3·b'), Figure: S27 },
  { key: 'S28', title: 'La valeur se déplace vers ce que l’IA n’assume pas', states: st('4.3·c'), Figure: S28 },
  { key: 'S29', title: 'Le texte caché d’un CV peut remonter en clair', states: st('4.4·a', '4.4·b'), Figure: S29, heroes: ['H5'] },
  { key: 'S30', title: 'Certains recruteurs observent le raisonnement en direct', states: st('4.4·c', '4.4·d'), Figure: S30 },
  { key: 'S31', title: 'Les outils se rattrapent plus vite que le métier', states: st('4.5·a'), Figure: S31 },
  { key: 'S32', title: 'Votre jugement se forge aussi au contact des autres', states: st('4.5·b', '4.5·c'), Figure: S32 },
  { key: 'S33', title: 'Ressources, quatre fiches & vos questions', states: st('Q·a'), Figure: S33 },
];
