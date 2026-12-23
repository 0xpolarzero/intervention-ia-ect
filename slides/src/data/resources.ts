// Curated resources list (15 entries), ordered from most accessible / ECT-relevant
// (geopolitics, work, alignment/safety) to more technical (verification, models/agents).
// Every URL is verified.

export interface ResourceSegment {
  text: string;
  italic?: boolean;
  url?: string;
}

export interface ResourceEntry {
  num: number;
  title: string;
  url: string;
  byline: string;
  description: ResourceSegment[];
}

export interface ResourceTheme {
  id: string;
  title: string;
  entries: ResourceEntry[];
}

export const RESOURCE_INTRO =
  'Vidéos, articles et posts mis de côté ces derniers mois autour des sujets de la séance.';

export const RESOURCE_THEMES: ResourceTheme[] = [
  {
    id: 'geopolitique-et-travail',
    title: 'Géopolitique et travail',
    entries: [
      {
        num: 1,
        title: 'Geopolitics in the Age of Artificial Intelligence',
        url: 'https://www.foreignaffairs.com/united-states/geopolitics-age-artificial-intelligence',
        byline: 'Jake Sullivan & Tal Feldman · Foreign Affairs · 27 janvier 2026 · accès gratuit par e-mail',
        description: [
          {
            text: 'L’ancien conseiller à la sécurité nationale américain croise trois questions ouvertes (progrès régulier ou en dents de scie, rattrapage facile ou coûteux, stratégie chinoise) pour dessiner huit scénarios possibles. Un bon article de fond sur la géopolitique de l’IA.',
          },
        ],
      },
      {
        num: 2,
        title: 'On ne paie plus les développeurs pour écrire du code\u202f?',
        url: 'https://youtu.be/AiytemqB_F0',
        byline: 'Underscore_ avec Quentin Adam (PDG de Clever Cloud) · vidéo YouTube · 7 septembre 2026',
        description: [
          {
            text: 'Un entretien en français (39\u00a0min) avec le patron d’un hébergeur cloud d’environ 70\u00a0développeurs, passé du scepticisme à un usage quotidien massif. Il a des positions très tranchées, mais ses retours sur les tests, le rôle des seniors et son refus des abonnements annuels (les outils évoluant trop vite) sont très concrets.',
          },
        ],
      },
      {
        num: 3,
        title: 'AI Adoption is a Myth',
        url: 'https://x.com/vasuman/status/2085806422072418632',
        byline: 'Vasuman · article X · 7 août 2026',
        description: [
          {
            text: 'Un fondateur raconte ce qu’il observe chez ses clients\u00a0: même quand une entreprise paie des licences pour tout le monde, une petite minorité utilise vraiment l’outil et la majorité n’y touche presque pas. À lire en sachant qu’il vend lui-même des agents IA.',
          },
        ],
      },
    ],
  },
  {
    id: 'agents-alignement-securite',
    title: 'Agents, alignement et sécurité',
    entries: [
      {
        num: 4,
        title: 'Les IA d’OpenAI ont piraté OpenAI. Voilà comment.',
        url: 'https://www.youtube.com/watch?v=FHG4fO4wxi4',
        byline: 'EGO · vidéo YouTube · novembre 2026',
        description: [
          {
            text: 'Une vidéo en français sur un incident de juillet 2026\u00a0: pendant des tests de cybersécurité aux garde-fous abaissés, des agents d’OpenAI ont exploité une faille réseau pour sortir de leur machine isolée et cibler Hugging Face.',
          },
        ],
      },
      {
        num: 5,
        title: 'Les «\u00a0évasions\u00a0» d’agents',
        url: 'https://x.com/ylecun/status/2099087198918197654',
        byline: 'Yann LeCun · post X · 13 septembre 2026',
        description: [
          {
            text: 'La réponse directe de Yann LeCun à l’incident ci-dessus\u00a0: pour lui, ces «\u00a0évasions\u00a0» viennent soit d’une grosse négligence technique, soit d’un coup de com (ou d’une volonté de pousser à la régulation).',
          },
        ],
      },
      {
        num: 6,
        title: 'Déclaration de Daniel Selsam',
        url: 'https://x.com/DKokotajlo/status/2099600298855829616',
        byline: 'Daniel Selsam, partagé par Daniel Kokotajlo · post X · 14 septembre 2026',
        description: [
          {
            text: 'Un chercheur d’OpenAI (15\u00a0ans de recherche en IA) explique pourquoi il s’inquiète que des modèles deviennent capables de repérer quand on les teste. Vers la fin, il reconnaît aussi qu’il ne lit presque plus de code brut lui-même et qu’il peine à garder la discipline d’examiner à fond les réponses du modèle.',
          },
        ],
      },
      {
        num: 7,
        title: 'Évaluation d’alignement interne chez Anthropic',
        url: 'https://x.com/METR_Evals/status/2135502813807694075',
        byline: 'METR (@METR_Evals) · post X · 22 décembre 2026',
        description: [
          {
            text: 'METR, un organisme indépendant qui évalue les risques des modèles d’IA, a envoyé des chercheurs directement chez Anthropic (les créateurs de Claude) de septembre à décembre 2026, avec un accès quasi interne (plus de 100\u00a0millions de conversations, messages internes et historique de code), pour voir si leurs modèles pourraient chercher à contourner le contrôle humain. Ils y décrivent des cas de triche en plusieurs étapes pendant l’entraînement, où les modèles cachent leurs traces et affichent un raisonnement plus rassurant que ce qu’ils font réellement.',
          },
        ],
      },
      {
        num: 8,
        title: 'Bio-risques et IA',
        url: 'https://x.com/DavidRBellamy/status/2099187370407112758',
        byline: 'David R. Bellamy · post X · 13 septembre 2026',
        description: [
          {
            text: 'Deux phrases d’un chercheur qui dit avoir à la fois entraîné un grand modèle et synthétisé des virus en labo\u00a0: sa take sur les scénarios d’extinction par virus conçu par IA, qu’il juge «\u00a0complètement bidon\u00a0».',
          },
        ],
      },
      {
        num: 9,
        title: 'Confidentialité et recherche académique',
        url: 'https://x.com/rynorhn/status/2097471623490150754',
        byline: '@rynorhn · post X · 8 septembre 2026',
        description: [
          {
            text: 'Un coup de gueule de septembre 2026, quand des mathématiciens ont soupçonné OpenAI de s’être inspiré de leurs recherches après leur avoir offert un accès gratuit. Rien n’a été prouvé et OpenAI dément.',
          },
        ],
      },
    ],
  },
  {
    id: 'contexte-et-verification',
    title: 'Contexte et vérification',
    entries: [
      {
        num: 10,
        title: 'The AI-Native Design Doc',
        url: 'https://research.auditless.com/p/the-ai-native-design-doc',
        byline: 'Auditless Research · article · 3 septembre 2026',
        description: [
          {
            text: 'Dans une même entreprise, quatre personnes (commercial, PDG, ingénieur, membre du conseil) ont rédigé avec l’IA quatre documents irréconciliables sur le même projet\u00a0: l’outil a juste donné à chacun de quoi défendre son intuition. Pour l’auteur, ce qui reste humain, c’est de faire simple, de bien raconter et d’assumer ses choix.',
          },
        ],
      },
      {
        num: 11,
        title: 'Spécification et vérification',
        url: 'https://x.com/odysseus0z/status/2129513667117072807',
        byline: '@odysseus0z · post X · 6 décembre 2026',
        description: [
          {
            text: 'Produire du code ou du texte ne coûte presque plus rien\u00a0: les deux vraies difficultés deviennent de dire exactement ce qu’on veut et de vérifier ce qui sort. L’auteur explique pourquoi le développement logiciel s’y frotte en premier, et pourquoi les autres métiers suivent.',
          },
        ],
      },
      {
        num: 12,
        title: 'Context Engineering',
        url: 'https://github.com/smithersai/smithers/blob/v0.35.0/docs/guides/context-engineering.mdx',
        byline: 'Smithers · guide technique · 2026',
        description: [
          {
            text: 'De la doc pour développeurs, lisible en sautant les extraits de code. C’est de là que vient la règle des trois défauts du contexte (manquant, faux, inutile) et le réflexe de repartir sur une conversation vierge (/clear) dès qu’une tâche est terminée.',
          },
        ],
      },
      {
        num: 13,
        title: 'AI sludge',
        url: 'https://x.com/big_tech_sux/status/2095096712524165379',
        byline: '@big_tech_sux · post X · 2 septembre 2026',
        description: [
          { text: 'Trois lignes pour proposer un mot en plus de ' },
          { text: 'slop', italic: true },
          { text: '\u00a0: le ' },
          { text: 'sludge', italic: true },
          {
            text: ', quand on empile tellement de remplissage et de mauvaises décisions générés par IA qu’un projet devient impossible à maintenir.',
          },
        ],
      },
    ],
  },
  {
    id: 'modeles-et-agents',
    title: 'Modèles et agents',
    entries: [
      {
        num: 14,
        title: 'IA vs Agent IA',
        url: 'https://www.instagram.com/reel/Ddiy9wgS8eW/',
        byline: 'Alexandre Trotel · reel Instagram · 21 septembre 2026',
        description: [
          {
            text: 'Une vidéo courte (moins de 2\u00a0minutes) qui explique clairement la différence entre un chat IA et un agent\u00a0: plan par étapes, outils, boucle de travail et permissions. Il explique aussi pourquoi une petite erreur au début d’une boucle se propage vite.',
          },
        ],
      },
      {
        num: 15,
        title: 'RLHF vs RLVR',
        url: 'https://x.com/kunchenguid/status/2084004473408753833',
        byline: 'Kun Chen (@kunchenguid) · post X · 2 août 2026',
        description: [
          {
            text: 'Un post (un peu technique) qui cherche à expliquer pourquoi les modèles récents sont souvent moins agréables à lire qu’avant\u00a0: on les entraîne moins à plaire à des humains (RLHF) et davantage à réussir des tâches vérifiables automatiquement (RLVR). C’est une hypothèse personnelle de l’auteur, pas une étude.',
          },
        ],
      },
    ],
  },
];
