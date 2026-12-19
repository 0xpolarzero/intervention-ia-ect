// Synchronized v2 script for the CPGE ECT presentation ("Travailler avec l’IA", 17 décembre 2026).
// Source of truth: v2_script.md (exact voice, stage markers stripped, French typography applied).
// Every slideKey and stateId binds 1-to-1 to the 33 slides / 71 states of the web deck and is never shown to the reader.

export type PartId = 'intro' | 'p1' | 'p2' | 'p3';

export interface PartMeta {
  id: PartId;
  navLabel: string;
  shortLabel: string;
  headingNum?: string;
  headingTitle: string;
  /** First slideKey belonging to this part (used for quick header navigation). */
  startSlideKey: string;
}

export const PARTS: PartMeta[] = [
  {
    id: 'intro',
    navLabel: 'Intro',
    shortLabel: 'Intro',
    headingTitle: 'Introduction',
    startSlideKey: 'V02',
  },
  {
    id: 'p1',
    navLabel: '1. Fonctionnement',
    shortLabel: '1',
    headingNum: 'Partie 1',
    headingTitle: 'Comment ça marche',
    startSlideKey: 'V03',
  },
  {
    id: 'p2',
    navLabel: '2. Usage & prépa',
    shortLabel: '2',
    headingNum: 'Partie 2',
    headingTitle: 'Utiliser l’IA… et continuer d’apprendre',
    startSlideKey: 'V11',
  },
  {
    id: 'p3',
    navLabel: '3. Travail',
    shortLabel: '3',
    headingNum: 'Partie 3',
    headingTitle: 'Le monde du travail et la suite',
    startSlideKey: 'V26',
  },
];

export type ScriptBlock =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[]; start?: number };

export interface ScriptSegment {
  /** Internal deck state id (e.g. "1.1·a") — never displayed in the UI. */
  stateId: string;
  kind?: 'divider' | 'pause';
  blocks: ScriptBlock[];
}

export interface ScriptSlide {
  /** Internal slide key (e.g. "V04") — never displayed in the UI. */
  slideKey: string;
  partId: PartId;
  /** Subsection heading rendered right above this slide block. */
  subsection?: { num: string; title: string };
  /** Human-readable fallback title for slides that have title: null (cover, dividers, pauses). */
  fallbackTitle?: string;
  segments: ScriptSegment[];
}

export const SCRIPT_SLIDES: ScriptSlide[] = [
  // =========================================================================
  // INTRODUCTION (Slide 01)
  // =========================================================================
  {
    slideKey: 'V02',
    partId: 'intro',
    segments: [
      {
        stateId: '0·b',
        blocks: [{ type: 'p', text: 'On va faire ça en trois parties.' }],
      },
      {
        stateId: '0·c',
        blocks: [
          {
            type: 'p',
            text: 'D’abord, **comment ça marche** — juste assez pour rendre l’usage plus concret et comprendre d’où viennent les erreurs.',
          },
        ],
      },
      {
        stateId: '0·d',
        blocks: [
          {
            type: 'p',
            text: 'Ensuite, **comment bien utiliser l’IA au quotidien sans saboter ce que vous apprenez en prépa**.',
          },
        ],
      },
      {
        stateId: '0·e',
        blocks: [
          {
            type: 'p',
            text: 'Enfin, **ce qui change vraiment dans le monde du travail, et comment vous y préparer pour la suite**. On fera une pause questions entre chaque partie, et on gardera aussi du temps à la fin.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // PARTIE 1 — COMMENT ÇA MARCHE (Slides 03–10)
  // =========================================================================
  {
    slideKey: 'V03',
    partId: 'p1',
    fallbackTitle: 'Partie 1 — Comment ça marche',
    segments: [
      {
        stateId: '1·0',
        kind: 'divider',
        blocks: [{ type: 'p', text: 'Rendre l’usage plus concret et comprendre d’où viennent les erreurs.' }],
      },
    ],
  },
  {
    slideKey: 'V04',
    partId: 'p1',
    subsection: { num: '1.1', title: 'Modèle, tokens et hallucinations' },
    segments: [
      {
        stateId: '1.1·a',
        blocks: [
          {
            type: 'p',
            text: 'ChatGPT, Claude ou Gemini sont des applications. Derrière, il y a un modèle\u00a0: un programme entraîné sur des milliards de textes pour deviner la suite la plus probable. Ce n’est pas une encyclopédie où il irait recopier des passages [1].',
          },
        ],
      },
      {
        stateId: '1.1·b',
        blocks: [
          {
            type: 'p',
            text: 'Concrètement, il découpe le texte en petits morceaux — des **tokens** — et prédit le token suivant, un par un, avec une part de hasard. C’est pour ça que la même question peut donner deux réponses différentes.',
          },
        ],
      },
      {
        stateId: '1.1·c',
        blocks: [
          {
            type: 'p',
            text: 'Un modèle optimise le **plausible**, pas le **vrai** [2]. C’est de là que vient une **hallucination**\u00a0: fabriquer avec assurance un fait, une référence ou une règle fausse, simplement parce qu’elle sonne crédible.',
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V05',
    partId: 'p1',
    segments: [
      {
        stateId: '1.1·d',
        blocks: [
          {
            type: 'p',
            text: 'La raison pour laquelle il devine au lieu de dire «\u00a0je ne sais pas\u00a0»\u00a0: les tests qui classent les modèles notent l’abstention à zéro, comme une erreur [3]. C’est comme un QCM sans point négatif\u00a0: sur un barème 0\u00a0/\u00a00, deviner avec aplomb est rationnel.',
          },
        ],
      },
      {
        stateId: '1.1·e',
        blocks: [
          {
            type: 'p',
            text: 'Le plausible et le vrai coïncident là où les données sont massives et consensuelles. Ils divergent dès qu’on touche à des sujets de niche, récents, ou à quelque chose de plus controversé.',
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V06',
    partId: 'p1',
    subsection: { num: '1.2', title: 'Mémoire et contexte' },
    segments: [
      {
        stateId: '1.2·a',
        blocks: [
          {
            type: 'p',
            text: 'Deuxième point\u00a0: **le modèle n’apprend rien pendant une conversation**, il est figé. Si dans un chat il se souvient de ce que vous venez de dire, c’est l’application qui lui renvoie l’historique à chaque message. Même la fonction «\u00a0Mémoire\u00a0» ne fait que réinjecter des notes.',
          },
          {
            type: 'p',
            text: 'Tout ce texte qu’on envoie au modèle — votre question, l’historique, vos fichiers joints —, c’est le **contexte**.',
          },
          {
            type: 'p',
            text: 'Quand une réponse est mauvaise, le contexte a souvent l’un de ces trois défauts\u00a0:',
          },
        ],
      },
      {
        stateId: '1.2·b',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Manquant\u00a0:** vous lui demandez un plan sans lui donner la méthode de votre prof ou le niveau attendu — il comble le vide en devinant.',
            ],
          },
        ],
      },
      {
        stateId: '1.2·c',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Faux\u00a0:** vous glissez une mauvaise formule ou une piste erronée au début — toute la suite s’appuie dessus et amplifie l’erreur.',
            ],
          },
        ],
      },
      {
        stateId: '1.2·d',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Inutile (du bruit)\u00a0:** vous collez quinze pages de cours ou vous gardez une longue conversation pour poser une petite question [4]. Même une information **100\u202f% exacte mais hors sujet** pollue le contexte et dégrade la réponse [5, 6] — c’est pour ça que «\u00a0au bout d’un moment il divague\u00a0».',
            ],
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V07',
    partId: 'p1',
    subsection: { num: '1.3', title: 'Comment on les entraîne\u00a0: complaisance vs vérification automatique' },
    segments: [
      {
        stateId: '1.3·a',
        blocks: [
          {
            type: 'p',
            text: 'Une fois qu’un modèle sait compléter du texte, comment en fait-on un assistant\u202f? En combinant deux méthodes.',
          },
          {
            type: 'p',
            text: 'La première\u00a0: les **préférences humaines**. Des humains notent des réponses, ce qui récompense ce qui est agréable à lire, le ton rassurant et le fait d’aller dans le sens de l’utilisateur — la **complaisance**. Dans des travaux de Stanford, face à un même conflit présenté des deux côtés, les modèles donnent raison aux deux camps presque une fois sur deux [7]. Un simple «\u00a0tu es sûr\u202f?\u00a0» peut suffire à faire changer d’avis un modèle [8]. Et rappel évident mais utile\u00a0: ce sont des services commerciaux — leurs réponses portent toujours des choix éditoriaux [9].',
          },
        ],
      },
      {
        stateId: '1.3·b',
        blocks: [
          {
            type: 'p',
            text: 'La deuxième méthode\u00a0: la **vérification automatique**. Sur des problèmes où on peut vérifier si la réponse est juste ou fausse — un calcul de maths, du code qui tourne —, on ne récompense le modèle que quand sa réponse passe le contrôle.',
          },
        ],
      },
      {
        stateId: '1.3·c',
        blocks: [
          {
            type: 'p',
            text: 'Règle simple pour vos matières\u00a0: un modèle tend à être **plus fiable** là où une machine peut contrôler le résultat (maths, calcul, code). **Agréable à lire, et plus complaisant** là où seuls des humains notaient — dissertation, droit, management —, soit une bonne partie de vos matières.',
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V08',
    partId: 'p1',
    subsection: { num: '1.4', title: 'Les agents' },
    segments: [
      {
        stateId: '1.4·a',
        blocks: [{ type: 'p', text: 'Dernier mot utile\u00a0: un **agent**.' }],
      },
      {
        stateId: '1.4·b',
        blocks: [
          {
            type: 'p',
            text: 'On parle d’**agents** quand l’application donne des **outils** au modèle — chercher sur le web, lire et modifier des fichiers, exécuter du code — et le laisse enchaîner plusieurs actions tout seul.',
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V09',
    partId: 'p1',
    subsection: { num: '1.5', title: 'Vie privée' },
    segments: [
      {
        stateId: '1.5·a',
        blocks: [
          {
            type: 'p',
            text: 'Enfin, la **vie privée**\u00a0: tout ce que vous envoyez part sur des serveurs extérieurs, et sur beaucoup de comptes gratuits, vos conversations servent par défaut à entraîner les prochains modèles. Même quand on désactive ce réglage, des bugs ou des fuites peuvent toujours arriver.',
          },
        ],
      },
      {
        stateId: '1.5·b',
        blocks: [
          {
            type: 'p',
            text: 'Gardez simplement en tête de **ne rien envoyer que vous ne voudriez pas voir ressortir un jour**.',
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V10',
    partId: 'p1',
    fallbackTitle: 'Pause questions',
    segments: [
      {
        stateId: '1·q',
        kind: 'pause',
        blocks: [{ type: 'p', text: 'Pause questions sur la première partie.' }],
      },
    ],
  },

  // =========================================================================
  // PARTIE 2 — UTILISER L’IA… ET CONTINUER D’APPRENDRE (Slides 11–26)
  // =========================================================================
  {
    slideKey: 'V11',
    partId: 'p2',
    fallbackTitle: 'Partie 2 — Utiliser l’IA… et continuer d’apprendre',
    segments: [
      {
        stateId: '2·0',
        kind: 'divider',
        blocks: [{ type: 'p', text: 'Comment bien utiliser l’IA au quotidien sans saboter ce que vous apprenez en prépa.' }],
      },
    ],
  },
  {
    slideKey: 'V12',
    partId: 'p2',
    subsection: { num: '2.1', title: 'Pourquoi une réponse propre peut quand même être ratée' },
    segments: [
      {
        stateId: '2.1·a',
        blocks: [
          {
            type: 'p',
            text: 'L’idée la plus utile, c’est que l’IA sert surtout à **aller plus vite sur quelque chose que vous sauriez déjà évaluer** — idéalement avec déjà une idée de ce à quoi une bonne réponse doit ressembler avant de prompter.',
          },
          {
            type: 'p',
            text: 'Pourquoi\u202f? Sur une question simple qui dépend d’une source directe, le modèle répond très bien — et c’est justement ce qui fait **baisser la vigilance**.',
          },
        ],
      },
      {
        stateId: '2.1·b',
        blocks: [
          {
            type: 'p',
            text: 'Mais un modèle a un profil en **dents de scie** [10]\u00a0: très impressionnant à un endroit, aveugle juste à côté. Dès qu’on passe à un travail un peu avancé — croiser plusieurs sources, plusieurs règles ou plusieurs sujets —, les erreurs ne sont pas une exception\u00a0: **par rapport à ce que vous attendez vraiment, le comportement par défaut c’est que la réponse ne corresponde pas parfaitement**. Parfois ce sont des erreurs très visibles\u202f; et encore pire, des erreurs subtiles, très plausibles, mais factuellement fausses.',
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V13',
    partId: 'p2',
    segments: [
      {
        stateId: '2.1·c',
        blocks: [
          {
            type: 'p',
            text: 'Et comme la machine génère du texte **bien plus vite qu’on ne peut le lire** [11] — et que lire ne suffit pas à vérifier —, on se retrouve vite noyé sous du remplissage propre en surface mais creux ou faux, ce qu’on appelle du *slop* [12]. Il faut donc toujours se demander **avant**\u00a0: *comment je vais vérifier ce qui sort\u202f?*',
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V14',
    partId: 'p2',
    subsection: { num: '2.2', title: 'L’implicite et les deux dérives concrètes' },
    segments: [
      {
        stateId: '2.2·a',
        blocks: [
          {
            type: 'p',
            text: 'Même sans erreur factuelle, il y a un autre piège\u00a0: **tout ce qui reste implicite** dans votre demande [13]. Quand vous posez une question, vous avez plein de critères dans la tête — le niveau attendu, la méthode de votre prof, les notions de cours, ce que vous ne voulez pas voir —, et même **des critères auxquels vous n’avez pas encore pensé**. Quand il manque des critères, le modèle comble le vide en se fixant ses propres critères — en général, **les plus simples à accomplir**.',
          },
          {
            type: 'p',
            text: 'En pratique, deux dérives reviennent sans arrêt\u00a0:',
          },
        ],
      },
      {
        stateId: '2.2·b',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Les raccourcis\u00a0:** produire une copie formellement bien structurée qui esquive la vraie difficulté du sujet.',
            ],
          },
        ],
      },
      {
        stateId: '2.2·c',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Le mensonge de façade\u00a0:** affirmer «\u00a0j’ai vérifié toutes les références\u00a0» alors qu’une source citée n’existe pas — sans mauvaise intention\u00a0: dans les textes sur lesquels il a été entraîné, la conclusion attendue d’un assistant, c’est d’annoncer «\u00a0c’est fait, tout est vérifié\u00a0». Il écrit cette phrase par réflexe, sans avoir vérifié.',
            ],
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V15',
    partId: 'p2',
    subsection: { num: '2.3', title: 'Les quatre réflexes concrets pour de meilleures réponses' },
    segments: [
      {
        stateId: '2.3·a',
        blocks: [
          { type: 'p', text: 'Concrètement, comment éviter ça\u202f?' },
          {
            type: 'ol',
            start: 1,
            items: [
              '**Faire sortir ce qui manque *avant* qu’il rédige.** Au lieu de lancer direct «\u00a0fais-moi un plan sur tel sujet\u00a0», dites-lui d’abord\u00a0: **«\u00a0Avant de répondre, pose-moi 4 ou 5\u00a0questions sur mon niveau, ce que mon prof attend, les notions de cours à utiliser et ce que je dois éviter.\u00a0»** En deux minutes, il vous oblige à sortir tout ce qui était resté implicite.',
            ],
          },
        ],
      },
      {
        stateId: '2.3·b',
        blocks: [
          {
            type: 'ol',
            start: 2,
            items: [
              '**Repérer les signaux d’alerte et s’appuyer sur vos documents.** Méfiez-vous d’une affirmation très assurée sans source vérifiable, ou d’un modèle qui vous donne raison trop facilement. Pour réviser sur **votre propre cours**, joignez vos PDF dans votre application habituelle et demandez-lui de **répondre uniquement à partir de ces documents en citant le passage exact**. Il existe aussi des outils comme **Gemini Notebook** (gratuit), faits pour travailler sur vos fichiers et cliquer directement sur le passage cité.',
            ],
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V16',
    partId: 'p2',
    segments: [
      {
        stateId: '2.3·c',
        blocks: [
          {
            type: 'ol',
            start: 3,
            items: [
              '**Recommencer dans un fil vierge.** **Ne vous acharnez pas à corriger en boucle dans la même conversation**\u00a0: des chercheurs ont mesuré une chute de **−39\u202f%** quand une consigne est livrée par morceaux plutôt que posée complète d’un coup [14].',
            ],
          },
        ],
      },
      {
        stateId: '2.3·d',
        blocks: [
          {
            type: 'p',
            text: 'Traitez le premier essai comme un **brouillon jetable** — vous pouvez même lui dire *«\u00a0réécris-moi mon prompt amélioré avec ce qui manquait\u00a0»* — puis copiez cette consigne propre dans une **nouvelle conversation**.',
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V17',
    partId: 'p2',
    segments: [
      {
        stateId: '2.3·e',
        blocks: [
          {
            type: 'ol',
            start: 4,
            items: [
              '**Partager vos bons prompts en groupe.** Créez un **groupe ou channel dans la classe** pour vous partager les prompts qui ont marché pour réviser ou simuler une colle. On repart d’un prompt qui marche, puis on le **personnalise** à sa façon de comprendre (exemples concrets, QCM).',
            ],
          },
        ],
      },
      {
        stateId: '2.3·f',
        blocks: [
          {
            type: 'p',
            text: '**La limite de ces réflexes\u00a0:** les contradictions évidentes se repèrent facilement\u202f; le vrai piège, ce sont les **erreurs systématiques et plausibles** — quelque chose de faux qui sonne juste, par exemple une distinction clé oubliée en économie. C’est là qu’on arrive au rôle de vos propres bases.',
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V18',
    partId: 'p2',
    subsection: { num: '2.4', title: 'Sans bases, double piège — et preuves concrètes' },
    segments: [
      {
        stateId: '2.4·a',
        blocks: [{ type: 'p', text: 'Quand ces bases manquent, ça joue de deux façons.' }],
      },
      {
        stateId: '2.4·b',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Immédiat\u00a0:** on ne repère pas les signaux d’alerte et on est condamné à faire **confiance à l’aveugle**.',
            ],
          },
        ],
      },
      {
        stateId: '2.4·c',
        blocks: [
          {
            type: 'ul',
            items: [
              '**À long terme\u00a0:** en déléguant trop tôt la recherche et le raisonnement, on se prive de l’entraînement qui construit justement ces bases.',
            ],
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V19',
    partId: 'p2',
    segments: [
      {
        stateId: '2.4·d',
        blocks: [
          { type: 'p', text: 'Deux études le montrent\u00a0:' },
          {
            type: 'p',
            text: '**Une étude d’Oxford** sur des scénarios médicaux [15]\u00a0: quand des médecins rédigent des cas propres, les modèles trouvent presque toujours une piste pertinente (**94,9\u202f%**). Quand des volontaires jouent ces mêmes scénarios en conversation avec les mêmes modèles, une piste pertinente apparaît encore dans environ deux échanges sur trois (**66–73\u202f%**).',
          },
        ],
      },
      {
        stateId: '2.4·e',
        blocks: [
          {
            type: 'p',
            text: 'Mais au final, **une personne sur trois au mieux** (< 34,5\u202f%) la retient dans sa réponse finale — moins bien que le groupe témoin. La boucle casse aux deux bouts\u00a0: mal cadrer en entrée, et ne pas savoir trier le juste du faux derrière une réponse agréable en sortie.',
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V20',
    partId: 'p2',
    segments: [
      {
        stateId: '2.4·f',
        blocks: [
          {
            type: 'p',
            text: '**Une autre étude sur la logique** [16]\u00a0: on a demandé à des participants de résoudre vingt questions de logique avec ChatGPT, puis d’estimer leur note. En moyenne, ils pensaient avoir **seize et demi sur vingt** —',
          },
        ],
      },
      {
        stateId: '2.4·g',
        blocks: [{ type: 'p', text: 'ils avaient **treize**.' }],
      },
    ],
  },
  {
    slideKey: 'V20b',
    partId: 'p2',
    segments: [
      {
        stateId: '2.4·h',
        blocks: [
          {
            type: 'p',
            text: 'Comment se construisent une intuition et de vraies bases\u202f? Il faut un environnement régulier et un retour rapide, **sans complaisance** [17]. **Une colle, ou un DS repris avec votre professeur, sert exactement à ça.**',
          },
        ],
      },
      {
        stateId: '2.4·i',
        blocks: [{ type: 'p', text: '**Et c’est l’inverse d’une IA entraînée à vous plaire.**' }],
      },
    ],
  },
  {
    slideKey: 'V21',
    partId: 'p2',
    subsection: { num: '2.5', title: 'Apprendre en prépa sans se saboter' },
    segments: [
      {
        stateId: '2.5·a',
        blocks: [
          {
            type: 'p',
            text: 'J’ai construit une partie de mes bases en développement en même temps que ces outils. Quand on délègue trop la compréhension, on a l’impression d’avancer très vite, puis on réalise qu’on a **stagné pendant des mois**.',
          },
        ],
      },
      {
        stateId: '2.5·b',
        blocks: [
          {
            type: 'p',
            text: 'Ce n’est pas votre génération\u00a0: même avec de l’expérience, on tombe dans le même piège. La différence, c’est la **courbe d’apprentissage** [18]. Au début on progresse très vite, puis les rendements sont décroissants. Vous êtes dans la pente raide\u00a0: vous construisez vos fondations pour des épreuves **BCE et Ecricome sur feuille blanche, sans écran**, et déléguer ce début, c’est rater le plus gros de la montée.',
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V22',
    partId: 'p2',
    segments: [
      {
        stateId: '2.5·c',
        blocks: [
          {
            type: 'p',
            text: 'Apprendre demande de la **friction** [19] — de **se faire mal**, d’affronter la difficulté\u00a0: affronter le sujet seul, poser ses pistes ou son plan *avant* d’ouvrir l’outil, bloquer sur un exercice, reformuler le cours de mémoire [20]. Or ces IA sont optimisées pour supprimer cette friction et rendre chaque réponse **agréable à lire**, limpide, sans effort. Lire une explication limpide donne l’impression d’avoir compris, sans créer grand-chose de durable [21].',
          },
        ],
      },
      {
        stateId: '2.5·d',
        blocks: [
          {
            type: 'p',
            text: 'La frontière est claire\u00a0: **gardez la friction qui fait retenir**, et **confiez-lui la mise en forme et de quoi vous entraîner** — des QCM, des variantes d’exercices, des contre-exemples —, à partir de votre cours.',
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V23',
    partId: 'p2',
    segments: [
      {
        stateId: '2.5·e',
        blocks: [
          {
            type: 'p',
            text: 'Une **expérience de Wharton** auprès d’un millier de lycéens en mathématiques le montre [22]. Pendant les séances d’entraînement, ceux qui ont un accès libre au chat IA obtiennent des résultats bien meilleurs (**+48\u202f%**). Puis vient l’examen sans IA, et là ils tombent sous le groupe témoin (**−17\u202f%**).',
          },
        ],
      },
      {
        stateId: '2.5·f',
        blocks: [
          {
            type: 'p',
            text: 'Avec un **tuteur IA qui donne des indices sans la solution**, il n’y a plus d’écart avec le groupe témoin — ni perte, ni gain.',
          },
        ],
      },
      {
        stateId: '2.5·g',
        blocks: [
          {
            type: 'p',
            text: 'Concrètement, ce mode **tuteur** ressemble à un prompt tout simple\u00a0: **«\u00a0Je révise tel chapitre. Ne me donne jamais la réponse directement. Pose-moi une question à la fois, donne-moi juste un indice si je bloque, et dis-moi où mon raisonnement cloche.\u00a0»** Vous pouvez aussi lui préciser **la méthode attendue par votre prof** — par exemple votre méthode de **syllogisme en droit** — en lui demandant de **vous prévenir dès que vous vous en écartez**.',
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V24',
    partId: 'p2',
    segments: [
      {
        stateId: '2.5·h',
        blocks: [
          {
            type: 'p',
            text: 'Autre point sur un concours classant\u00a0: les modèles lissent les choix. Quand toute une promotion interroge les mêmes outils, les copies **risquent de se ressembler** [23].',
          },
        ],
      },
      {
        stateId: '2.5·i',
        blocks: [
          {
            type: 'p',
            text: 'Pour boucler cette partie\u00a0: l’ingénieur américain dont je vous parlais au début — pourtant un très gros utilisateur d’IA — m’a dit un jour, alors que je produisais énormément de code avec l’IA, qu’il préférerait que j’arrête. Il voulait que je travaille plus lentement, en pensant à la structure, en écrivant de la documentation, avant de déléguer à l’IA. Ce qui l’intéressait, c’était que je devienne un meilleur ingénieur. Ce qu’on attend d’un junior en sortant d’école, c’est de savoir apprendre vite sur des **bases solides et transférables** — la force de la prépa.',
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V25',
    partId: 'p2',
    fallbackTitle: 'Pause questions',
    segments: [
      {
        stateId: '2·q',
        kind: 'pause',
        blocks: [{ type: 'p', text: 'Pause questions sur la deuxième partie.' }],
      },
    ],
  },

  // =========================================================================
  // PARTIE 3 — LE MONDE DU TRAVAIL ET LA SUITE (Slides 27–35)
  // =========================================================================
  {
    slideKey: 'V26',
    partId: 'p3',
    fallbackTitle: 'Partie 3 — Le monde du travail et la suite',
    segments: [
      {
        stateId: '3·0',
        kind: 'divider',
        blocks: [{ type: 'p', text: 'Ce qui change vraiment dans le monde du travail, et comment vous y préparer.' }],
      },
    ],
  },
  {
    slideKey: 'V27',
    partId: 'p3',
    subsection: { num: '3.1', title: 'Filtrer le bruit et regarder ce qui se tend vraiment' },
    segments: [
      {
        stateId: '3.1·a',
        blocks: [
          {
            type: 'p',
            text: 'Pour filtrer le bruit, demandez-vous toujours *qui gagne quoi à dire quoi*. D’un côté, des labos qui ont intérêt à gonfler la hype\u202f; de l’autre, des contenus qui vendent de la peur pour capter l’attention.',
          },
        ],
      },
      {
        stateId: '3.1·b',
        blocks: [
          {
            type: 'p',
            text: 'Certaines entreprises habillent aussi des plans sociaux sous la bannière IA pour rassurer les investisseurs, ou coupent sur le *potentiel* anticipé sans avoir encore de résultats prouvés [24]. L’exemple parlant, c’est **Klarna** [25]\u00a0: un grand coup de com en 2024 vantant le travail absorbé par son assistant après un gel des embauches, puis l’aveu du PDG en 2025 que la course aux coûts avait dégradé la qualité, avec réembauches humaines.',
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V28',
    partId: 'p3',
    segments: [
      {
        stateId: '3.1·c',
        blocks: [
          {
            type: 'p',
            text: 'En France, une étude de la **Banque de France et d’HEC Paris** montre que chez les **21–29\u00a0ans**, les **embauches en CDI** ont nettement plus reculé dans les métiers les plus exposés à l’IA que dans les moins exposés — environ **vingt points d’écart** [26]. Attention au raccourci\u00a0: on parle d’embauches, pas d’emplois supprimés. Ce qui se resserre, c’est surtout la **porte d’entrée** en CDI.',
          },
        ],
      },
      {
        stateId: '3.1·d',
        blocks: [
          {
            type: 'p',
            text: 'Mais ce ralentissement pose le **dilemme de la formation des juniors**\u00a0: si les entreprises compriment les tâches qui formaient les débutants, d’où viendra demain l’expertise pour vérifier l’IA\u202f? Et même chez les développeurs expérimentés, le débat sur le gain réel en productivité reste ouvert.',
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V29',
    partId: 'p3',
    subsection: { num: '3.2', title: 'Où va la valeur humaine' },
    segments: [
      {
        stateId: '3.2·a',
        blocks: [
          {
            type: 'p',
            text: 'Une chose paraît déjà claire\u00a0: un poste qui consiste juste à faire l’intermédiaire entre une IA et un client ou un manager, sans rien y ajouter, a peu de raisons d’exister [27].',
          },
          {
            type: 'p',
            text: 'Plus la production standard devient bon marché, plus la valeur part vers ce que l’IA ne fait pas\u00a0: bien identifier un problème, vérifier, et **assumer une responsabilité** devant un client ou un juge — par exemple un cabinet d’audit qui engage sa responsabilité lorsqu’il certifie des comptes [28].',
          },
        ],
      },
      {
        stateId: '3.2·b',
        blocks: [
          {
            type: 'p',
            text: 'Et surtout, avoir des idées singulières et **être contrarien** — oser aller contre la tendance et avoir raison, l’exact opposé d’un modèle entraîné à produire la réponse la plus consensuelle et complaisante.',
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V30',
    partId: 'p3',
    subsection: { num: '3.3', title: 'Recrutement et entretiens' },
    segments: [
      {
        stateId: '3.3·a',
        blocks: [
          {
            type: 'p',
            text: 'Un mot rapide sur les CV\u00a0: ils peuvent être pré-triés par une IA, même si le rejet 100\u202f% automatisé est en principe interdit par le **RGPD** [29].',
          },
        ],
      },
      {
        stateId: '3.3·b',
        blocks: [
          {
            type: 'p',
            text: 'Une seule chose\u00a0: vous avez peut-être vu passer l’astuce du **texte blanc caché** pour tromper l’IA. Ne faites surtout pas ça\u00a0: quand le logiciel extrait le texte — comme un copier-coller dans un Bloc-notes —, vos instructions cachées peuvent remonter en clair sous les yeux d’un humain, et c’est éliminatoire.',
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V31',
    partId: 'p3',
    segments: [
      {
        stateId: '3.3·c',
        blocks: [
          {
            type: 'p',
            text: 'Ce qui change **vraiment**, c’est l’explosion du volume de candidatures standardisées et des soupçons de triche avec l’IA [30]. Conséquence\u00a0: les lettres de motivation et les exercices non supervisés à distance deviennent moins discriminants.',
          },
        ],
      },
      {
        stateId: '3.3·d',
        blocks: [
          { type: 'p', text: 'Deux tendances chez certains recruteurs\u00a0:' },
          {
            type: 'ol',
            start: 1,
            items: [
              'Le **retour au présentiel et aux mises en situation en direct**, où l’on sonde votre raisonnement étape par étape — comme vos **colles** et vos **oraux d’admission en école** [31].',
              'L’**expérimentation d’épreuves supervisées *avec* IA autorisée**, où le recruteur observe comment vous guidez l’outil et repérez ses erreurs [32].',
            ],
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V32',
    partId: 'p3',
    subsection: { num: '3.4', title: 'Créer un mini-outil, sans savoir coder' },
    segments: [
      {
        stateId: '3.4·a',
        blocks: [
          {
            type: 'p',
            text: 'Je vous encourage vraiment à essayer de créer un petit outil ou un mini-site fonctionnel avec un agent IA, sans savoir coder — même en commençant par lui dire *«\u00a0je n’y connais rien, explique-moi étape par étape\u00a0»*.',
          },
        ],
      },
      {
        stateId: '3.4·b',
        blocks: [
          {
            type: 'p',
            text: 'On est vraiment dans **l’âge d’or des mini-outils personnalisés**\u00a0: créer un petit site de quiz ou de flashcards sur votre cours, une page pour visualiser des données, ou automatiser une tâche répétitive.',
          },
        ],
      },
      {
        stateId: '3.4·c',
        blocks: [
          {
            type: 'p',
            text: 'Et surtout, c’est le meilleur terrain d’entraînement sur la vérification\u00a0: **vous voyez immédiatement si votre outil marche ou casse**, et ça vous apprend à formuler clairement ce que vous voulez à un agent.',
          },
        ],
      },
    ],
  },
  {
    slideKey: 'V33',
    partId: 'p3',
    subsection: { num: '3.5', title: 'Pour la suite' },
    segments: [
      {
        stateId: '3.5·a',
        blocks: [
          {
            type: 'p',
            text: 'Avoir une vraie familiarité avec les erreurs typiques et les réflexes de vérification, ça compte vraiment. Mais au-delà, les outils se rattrapent très vite. Ce qui ne se rattrape pas, ce sont **les bases solides que vous construisez en prépa puis en école**, et votre capacité à défendre un raisonnement face à quelqu’un.',
          },
        ],
      },
      {
        stateId: '3.5·b',
        blocks: [
          {
            type: 'p',
            text: 'Mon conseil personnel\u00a0: visez d’être un **bon généraliste**, curieux, et restez une **éponge** — imprégnez-vous des idées des gens que vous respectez, confrontez-les à votre expérience, pour vous forger vos propres opinions. Avec l’IA, deux points de vigilance\u00a0:',
          },
          {
            type: 'ul',
            items: [
              '**Ne pas se former une opinion trop vite**\u00a0: l’IA donne facilement l’illusion d’être expert, et fournit très vite de quoi défendre une idée, même mauvaise [33].',
              '**Chercher d’abord l’avis de vrais humains**. Ça m’est déjà arrivé de discuter de problèmes avec l’IA, puis d’arriver devant de très bons ingénieurs avec des idées qui me semblaient solides\u00a0: ils ont tout de suite vu ce qui n’allait pas et m’ont proposé une solution bien plus simple et bien meilleure. Je me suis dit que j’aurais dû commencer par eux.',
            ],
          },
        ],
      },
      {
        stateId: '3.5·c',
        blocks: [
          {
            type: 'p',
            text: 'Et gardez vos **petites obsessions**, ce qui vous rend singuliers\u00a0: quand tout le monde a accès aux mêmes outils, c’est ce qui vous empêche d’être interchangeables.',
          },
        ],
      },
    ],
  },
];
