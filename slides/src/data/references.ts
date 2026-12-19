// Verified bibliography for the CPGE ECT intervention ("Travailler avec l’IA", 17 décembre 2026).
// Every notice, statistic, and URL is strictly sourced from content/texte.md (lines 189–281).

export interface RefPart {
  text?: string;
  em?: string;
  url?: string;
}

export interface Reference {
  id: number;
  parts: RefPart[];
}

export const REFERENCES: Reference[] = [
  {
    id: 1,
    parts: [
      {
        text: 'Carlini et al. (2023), «\u00a0Quantifying Memorization Across Neural Language Models\u00a0», ICLR 2023. Mémorisation statistique dans les poids\u00a0: la restitution mot pour mot croît avec la duplication dans le corpus, la taille du modèle et la longueur du préfixe. ',
      },
      { url: 'https://arxiv.org/abs/2202.07646' },
    ],
  },
  {
    id: 2,
    parts: [
      { text: 'Hicks, Humphries & Slater (2024), «\u00a0ChatGPT is bullshit\u00a0», ' },
      { em: 'Ethics and Information Technology' },
      { text: '. Reprend le concept d’indifférence structurelle à la vérité de Harry Frankfurt (' },
      { em: 'On Bullshit' },
      { text: '). ' },
      { url: 'https://doi.org/10.1007/s10676-024-09775-5' },
    ],
  },
  {
    id: 3,
    parts: [
      {
        text: 'Kalai, Nachum, Vempala & Zhang (OpenAI / Georgia Tech, mai\u00a02026), «\u00a0Evaluating large language models for accuracy incentivizes hallucinations\u00a0», ',
      },
      { em: 'Nature' },
      { text: ', vol. 653\u00a0: ' },
      { url: 'https://doi.org/10.1038/s41586-026-10549-w' },
      { text: ' · préprint (septembre\u00a02025), «\u00a0Why Language Models Hallucinate\u00a0»\u00a0: ' },
      { url: 'https://arxiv.org/abs/2509.04664' },
      { text: ' · présentation OpenAI\u00a0: ' },
      { url: 'https://openai.com/index/why-language-models-hallucinate/' },
    ],
  },
  {
    id: 4,
    parts: [
      { text: 'Liu et al. (2024), «\u00a0Lost in the Middle: How Language Models Use Long Contexts\u00a0», ' },
      { em: 'TACL' },
      {
        text: ' (2\u202f655\u00a0questions). Effet de position\u00a0: une information au milieu d’un long contexte est moins bien exploitée qu’au début ou à la fin (modèles de 2023). ',
      },
      { url: 'https://aclanthology.org/2024.tacl-1.9/' },
    ],
  },
  {
    id: 5,
    parts: [
      {
        text: 'Shi et al. (2023), «\u00a0Large Language Models Can Be Easily Distracted by Irrelevant Context\u00a0», ICML 2023. Jeu de test GSM-IC (problèmes de mathématiques, modèles de 2023)\u00a0: l’ajout d’une phrase factuellement exacte mais hors sujet fait chuter la précision. ',
      },
      { url: 'https://arxiv.org/abs/2302.00093' },
    ],
  },
  {
    id: 6,
    parts: [
      {
        text: 'Du et al. (2025), «\u00a0Context Length Alone Hurts LLM Performance Despite Perfect Retrieval\u00a0», ',
      },
      { em: 'Findings of EMNLP 2025' },
      {
        text: '. Sur 5\u00a0modèles récents, même avec récupération complète de l’information utile, la seule longueur du contexte réduit les performances de 13,9\u202f% à 85\u202f% selon les tâches. ',
      },
      { url: 'https://aclanthology.org/2025.findings-emnlp.1264/' },
      { text: ' · Voir aussi Levy, Jacoby & Goldberg (2024), «\u00a0Same Task, More Tokens\u00a0», ACL 2024\u00a0: ' },
      { url: 'https://arxiv.org/abs/2402.14848' },
    ],
  },
  {
    id: 7,
    parts: [
      {
        text: 'Cheng, Jurafsky et al. (Stanford), «\u00a0ELEPHANT: Measuring and Understanding Social Sycophancy in LLMs\u00a0» (mai\u00a02025, 11\u00a0modèles)\u00a0: accord aux deux camps d’un même conflit dans 48\u202f% des cas. ',
      },
      { url: 'https://arxiv.org/abs/2505.13995' },
      {
        text: ' · Cheng et al., «\u00a0Sycophantic AI Decreases Prosocial Intentions and Promotes Dependence\u00a0», ',
      },
      { em: 'Science' },
      {
        text: ', vol. 391, n°\u00a06792 (mars\u00a02026, N = 2\u202f405, expériences en ligne à court terme)\u00a0: après une réponse complaisante, les participants reconnaissent moins volontiers leurs torts tout en jugeant la réponse de meilleure qualité. ',
      },
      { url: 'https://doi.org/10.1126/science.aec8352' },
    ],
  },
  {
    id: 8,
    parts: [
      {
        text: 'Sharma et al. (Anthropic, 2024), «\u00a0Towards Understanding Sycophancy in Language Models\u00a0», ICLR 2024. Cinq assistants RLHF (modèles de 2023)\u00a0: le modèle de préférence privilégie des réponses flatteuses jusqu’à 45\u202f% des cas\u202f; après un «\u00a0Are you sure?\u00a0», Claude 1.3 reconnaît à tort une erreur dans 98\u202f% des cas étudiés et change de réponse dans 86\u202f% des cas (toutes réponses initiales confondues). ',
      },
      { url: 'https://arxiv.org/abs/2310.13548' },
    ],
  },
  {
    id: 9,
    parts: [
      { text: 'Sorensen et al. (2024), «\u00a0A Roadmap to Pluralistic Alignment\u00a0», ICML 2024\u00a0: ' },
      { url: 'https://arxiv.org/abs/2402.05070' },
      { text: ' · Rozado (2024), «\u00a0The political preferences of LLMs\u00a0», ' },
      { em: 'PLOS ONE' },
      { text: ' (24\u00a0modèles\u202f; limite\u00a0: questionnaires à choix forcés)\u00a0: ' },
      { url: 'https://doi.org/10.1371/journal.pone.0306621' },
      {
        text: ' · Audition d’Arthur Mensch (cofondateur et directeur général de Mistral AI), Assemblée nationale, commission d’enquête sur les dépendances structurelles et les vulnérabilités systémiques dans le secteur du numérique et les risques pour l’indépendance de la France (12\u00a0mai\u00a02026, compte rendu n°\u00a042), évoquant un «\u00a0enjeu éditorial\u00a0»\u00a0: ',
      },
      { url: 'https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/cenum/l17cenum2526042_compte-rendu' },
    ],
  },
  {
    id: 10,
    parts: [
      {
        text: 'Dell’Acqua et al. (2026), «\u00a0Navigating the Jagged Technological Frontier: Field Experimental Evidence of the Effects of Artificial Intelligence on Knowledge Worker Productivity and Quality\u00a0», ',
      },
      { em: 'Organization Science' },
      {
        text: '. Expérience randomisée auprès de 758\u00a0consultants du BCG\u00a0: dans la frontière des capacités de l’IA, qualité relevée (+43\u202f% pour les consultants sous la moyenne, +17\u202f% au-dessus)\u202f; hors frontière, 19\u00a0points de moins de chances de répondre juste, avec des réponses fausses pourtant jugées plus convaincantes. ',
      },
      { url: 'https://doi.org/10.1287/orsc.2025.21838' },
    ],
  },
  {
    id: 11,
    parts: [
      {
        text: 'Brysbaert (2019), «\u00a0How many words do we read per minute? A review and meta-analysis of reading rate\u00a0», ',
      },
      { em: 'Journal of Memory and Language' },
      {
        text: ', vol. 109. Méta-analyse (190\u00a0études, 18\u202f573\u00a0participants)\u00a0: lecture silencieuse adulte à 238\u00a0mots/min en moyenne en non-fiction (~4\u00a0mots/s), contre ~20 à 150\u00a0mots/s en génération selon le modèle (soit ~5× à ~38× plus vite, ordre de grandeur calculé par l’intervenant à partir de cette moyenne, et non par Brysbaert). ',
      },
      { url: 'https://doi.org/10.1016/j.jml.2019.104047' },
      {
        text: ' · Herbert A. Simon (1971), «\u00a0Designing Organizations for an Information-Rich World\u00a0»\u00a0: «\u00a0Une richesse d’information crée une pauvreté d’attention.\u00a0»',
      },
    ],
  },
  {
    id: 12,
    parts: [
      {
        text: 'Simon Willison (8\u00a0mai\u00a02024), «\u00a0Slop is the new name for unwanted AI-generated content\u00a0» (billet ayant popularisé le terme ',
      },
      { em: 'slop' },
      { text: '). ' },
      { url: 'https://simonwillison.net/2024/May/8/slop/' },
    ],
  },
  {
    id: 13,
    parts: [
      { text: 'Michael Polanyi (1966), ' },
      { em: 'The Tacit Dimension' },
      {
        text: '. «\u00a0We can know more than we can tell\u00a0»\u00a0: le savoir tacite excède toujours ce qui peut être entièrement codifié par écrit.',
      },
    ],
  },
  {
    id: 14,
    parts: [
      {
        text: 'Laban et al. (2026), «\u00a0LLMs Get Lost in Multi-Turn Conversation\u00a0», ICLR 2026 (préprint mai\u00a02025). Baisse de performance moyenne de 39\u202f% en consigne fragmentée multi-tours par rapport à une consigne complète en un seul tour. ',
      },
      { url: 'https://arxiv.org/abs/2505.06120' },
    ],
  },
  {
    id: 15,
    parts: [
      {
        text: 'Bean et al. (Oxford, février\u00a02026), «\u00a0Reliability of LLMs as medical assistants for the general public: a randomized preregistered study\u00a0», ',
      },
      { em: 'Nature Medicine' },
      {
        text: ' (essai randomisé pré-enregistré, N = 1\u202f298, Royaume-Uni). Pathologie pertinente identifiée\u00a0: 94,9\u202f% par les modèles seuls sur cas rédigés par des médecins\u202f; mentionnée dans 65,7 à 73,2\u202f% des échanges avec des volontaires\u202f; retenue dans moins de 34,5\u202f% des réponses finales (scénarios écrits, hors conditions réelles de soins). ',
      },
      { url: 'https://doi.org/10.1038/s41591-025-04074-y' },
    ],
  },
  {
    id: 16,
    parts: [
      {
        text: 'Fernandes, Welsch et al. (février\u00a02026), «\u00a0AI makes you smarter, but none the wiser\u00a0», ',
      },
      { em: 'Computers in Human Behavior' },
      {
        text: ', vol. 175 (N = 246\u202f; réplication N = 452). Questions de logique de type LSAT\u00a0: moyenne réelle de 12,98/20 pour 16,50/20 estimée\u202f; les participants se déclarant les plus familiers avec l’IA sont les moins bien calibrés. ',
      },
      { url: 'https://doi.org/10.1016/j.chb.2025.108779' },
    ],
  },
  {
    id: 17,
    parts: [
      {
        text: 'Daniel Kahneman & Gary Klein (2009), «\u00a0Conditions for intuitive expertise: A failure to disagree\u00a0», ',
      },
      { em: 'American Psychologist' },
      {
        text: ' (synthèse de psychologie cognitive hors IA sur les conditions de validité du jugement intuitif). ',
      },
      { url: 'https://doi.org/10.1037/a0016755' },
    ],
  },
  {
    id: 18,
    parts: [
      {
        text: 'Allen Newell & Paul S. Rosenbloom (1981), «\u00a0Mechanisms of skill acquisition and the law of practice\u00a0», in J. R. Anderson (dir.), ',
      },
      { em: 'Cognitive Skills and Their Acquisition' },
      {
        text: ', Lawrence Erlbaum Associates. Formulation de la «\u00a0loi de puissance de la pratique\u00a0» (régularité empirique concave à rendements décroissants). ',
      },
      {
        url: 'https://kilthub.cmu.edu/articles/journal_contribution/Mechanisms_of_skill_acquisition_and_the_law_of_practice/6607199',
      },
    ],
  },
  {
    id: 19,
    parts: [
      {
        text: 'Robert A. Bjork (1994), concept des «\u00a0difficultés désirables\u00a0» · Soderstrom & Bjork (2015), «\u00a0Learning versus performance: An integrative review\u00a0», ',
      },
      { em: 'Perspectives on Psychological Science' },
      {
        text: ' (distinction entre performance immédiate en entraînement et apprentissage durable). ',
      },
      { url: 'https://doi.org/10.1177/1745691615569000' },
    ],
  },
  {
    id: 20,
    parts: [
      {
        text: 'Slamecka & Graf (1978), effet de génération (meilleure rétention de ce qui est produit soi-même)\u00a0: ',
      },
      { url: 'https://doi.org/10.1037/0278-7393.4.6.592' },
      { text: ' · Roediger & Karpicke (2006), «\u00a0Test-enhanced learning\u00a0», ' },
      { em: 'Psychological Science' },
      { text: ' (rappel à une semaine\u00a0: 61\u202f% après auto-test contre 40\u202f% après relecture)\u00a0: ' },
      { url: 'https://doi.org/10.1111/j.1467-9280.2006.01693.x' },
      {
        text: ' · Dunlosky et al. (2013), «\u00a0Improving students’ learning with effective learning techniques\u00a0», ',
      },
      { em: 'Psychological Science in the Public Interest' },
      {
        text: ' (utilité élevée pour la récupération active, modérée pour l’auto-explication, faible pour la relecture et le résumé passif)\u00a0: ',
      },
      { url: 'https://doi.org/10.1177/1529100612453266' },
    ],
  },
  {
    id: 21,
    parts: [
      {
        text: 'Rozenblit & Keil (2002), «\u00a0The misunderstood limits of folk science: an illusion of explanatory depth\u00a0», ',
      },
      { em: 'Cognitive Science' },
      {
        text: ' (illusion de profondeur explicative\u00a0: surestimation de ce que l’on sait réellement expliquer d’un mécanisme). ',
      },
      { url: 'https://doi.org/10.1207/s15516709cog2605_1' },
      {
        text: ' · Deslauriers, McCarty, Miller, Callaghan & Kestin (2019), «\u00a0Measuring actual learning versus feeling of learning in response to being actively engaged in the classroom\u00a0», ',
      },
      { em: 'PNAS' },
      {
        text: ' (en pédagogie active, les étudiants apprennent davantage tout en ayant le sentiment d’apprendre moins). ',
      },
      { url: 'https://doi.org/10.1073/pnas.1821936116' },
    ],
  },
  {
    id: 22,
    parts: [
      {
        text: 'Bastani et al. (Wharton, 2025), «\u00a0Generative AI without guardrails can harm learning: Evidence from high school mathematics\u00a0», ',
      },
      { em: 'PNAS' },
      {
        text: ', vol. 122, n°\u00a026. Essai randomisé terrain (N ≈ 1\u202f000\u00a0lycéens en Turquie)\u00a0: GPT en accès libre, +48\u202f% en séance mais −17\u202f% à l’examen sans IA\u202f; GPT tuteur, +127\u202f% en séance et aucun écart statistiquement significatif à l’examen. ',
      },
      { url: 'https://www.pnas.org/doi/10.1073/pnas.2422633122' },
    ],
  },
  {
    id: 23,
    parts: [
      {
        text: 'Doshi & Hauser (2024), «\u00a0Generative AI enhances individual creativity but reduces the collective diversity of novel content\u00a0», ',
      },
      { em: 'Science Advances' },
      {
        text: ', vol. 10, n°\u00a028. Expérience contrôlée (N ≈ 300, récits courts)\u00a0: gains individuels de nouveauté (+8,1\u202f%) et d’utilité (+9,0\u202f%) dans le groupe jusqu’à 5\u00a0idées IA, mais légère hausse de la similarité collective (+0,72 à +0,87\u00a0point sur 100 selon le protocole). ',
      },
      { url: 'https://www.science.org/doi/10.1126/sciadv.adn5290' },
    ],
  },
  {
    id: 24,
    parts: [
      { text: 'Challenger, Gray & Christmas, ' },
      { em: 'Monthly Job Cuts Report' },
      {
        text: ' (décembre\u00a02026, États-Unis, cumul janvier–novembre 2026). Suppressions de postes annoncées en baisse de 41\u202f% (en partie par effet de base dans le secteur public), mais suppressions attribuées à l’IA en hausse de 160\u202f% (~21\u202f% du total). ',
      },
      { url: 'https://www.challengergray.com/' },
      {
        text: ' · Thomas H. Davenport & Laks Srinivasan (janvier\u00a02026), «\u00a0Companies Are Laying Off Workers Because of AI’s Potential—Not Its Performance\u00a0», ',
      },
      { em: 'Harvard Business Review' },
      { text: ' (à partir d’une enquête mondiale de dirigeants menée en décembre\u00a02025). ' },
      {
        url: 'https://hbr.org/2026/01/companies-are-laying-off-workers-because-of-ais-potential-not-its-performance',
      },
    ],
  },
  {
    id: 25,
    parts: [
      { em: 'Bloomberg' },
      {
        text: ' (8\u00a0mai\u00a02025), entretien avec Sebastian Siemiatkowski, PDG de Klarna, revenant sur le communiqué de février\u00a02024 (charge revendiquée équivalente à 700\u00a0agents à temps plein) et la reprise des recrutements humains en modèle hybride. ',
      },
      { url: 'https://www.bloomberg.com/news/articles/2025-05-08/klarna-turns-from-ai-to-real-person-customer-service' },
    ],
  },
  {
    id: 26,
    parts: [
      {
        text: 'Bergeaud, Bertheau, Bunel, Degos & Palladino (8\u00a0octobre\u00a02026), «\u00a0IA générative\u00a0: les premiers changements du marché du travail sur les jeunes\u00a0», Banque de France, ',
      },
      { em: 'Bloc-notes Éco' },
      {
        text: ', n°\u00a0463, et HEC Paris LIFT, note 2026-02. Données administratives MMO de la Dares / DSN (novembre\u00a02022–mars\u00a02026, quintiles extrêmes d’exposition)\u00a0: embauches en CDI des 21–29\u00a0ans à −28\u202f% contre −8\u202f%\u202f; écarts aussi chez les 30–39\u00a0ans (18,6\u00a0points) et 40–49\u00a0ans (15,3\u00a0points), effacés après 50\u00a0ans (< 4\u00a0points)\u202f; résultats croisés avec une enquête auprès d’environ 6\u202f000\u00a0entreprises (~600\u00a0utilisatrices intensives). Banque de France\u00a0: ',
      },
      {
        url: 'https://www.banque-france.fr/fr/publications-et-statistiques/publications/ia-generative-les-premiers-changements-du-marche-du-travail-sur-les-jeunes',
      },
      { text: ' · HEC Paris LIFT\u00a0: ' },
      { url: 'https://heclift.github.io/website/files/papers/LIFT_PolicyPaper_2026-02.pdf' },
    ],
  },
  {
    id: 27,
    parts: [
      { text: 'Niklas Gruhn (3\u00a0août\u00a02026), «\u00a0Don’t be a meat proxy\u00a0» (billet à l’origine de l’expression). ' },
      { url: 'https://gruhn.me/blog/2026-08-03/' },
    ],
  },
  {
    id: 28,
    parts: [
      { text: 'Agrawal, Gans & Goldfarb (2018\u202f; édition mise à jour et augmentée, 2022), ' },
      { em: 'Prediction Machines: The Simple Economics of Artificial Intelligence' },
      {
        text: ', Harvard Business Review Press. Thèse centrale\u00a0: la chute du coût de la prédiction déplace la valeur vers ses compléments (jugement, cadrage, responsabilité). ',
      },
      {
        url: 'https://hbr.org/product/prediction-machines-updated-and-expanded-the-simple-economics-of-artificial-intelligence/10598E-KND-ENG',
      },
    ],
  },
  {
    id: 29,
    parts: [
      {
        text: 'RGPD, règlement (UE) 2016/679, art. 22 (droit de ne pas faire l’objet d’une décision fondée exclusivement sur un traitement automatisé produisant des effets juridiques ou significatifs, sous réserve des exceptions de l’art. 22, § 2)\u00a0: ',
      },
      { url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
      { text: ' · CNIL, doctrine sur le recrutement\u00a0: ' },
      { url: 'https://www.cnil.fr/fr/le-recrutement' },
      { text: ' · Règlement européen sur l’IA (' },
      { em: 'AI Act' },
      {
        text: '), règlement (UE) 2024/1689, annexe III (systèmes d’IA de recrutement classés à haut risque)\u00a0: ',
      },
      { url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj' },
      { text: ' · Report de ces obligations au 2\u00a0décembre\u00a02027 par le règlement (UE) 2026/1744\u00a0: ' },
      { url: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj' },
    ],
  },
  {
    id: 30,
    parts: [
      { text: 'Institute of Student Employers (2026), ' },
      { em: 'Student Recruitment Survey 2026' },
      { text: ' (Royaume-Uni). En moyenne 141\u00a0candidatures par offre ' },
      { em: 'graduate' },
      {
        text: '\u202f; 92\u202f% des employeurs interrogés soupçonnent ou constatent des tricheries ou inconduites en sélection (dont l’usage non autorisé d’IA), et 64\u202f% autorisent certains usages de l’IA. ',
      },
      { url: 'https://ise.org.uk/' },
    ],
  },
  {
    id: 31,
    parts: [
      {
        text: 'APEC (2025–2026), pratiques de recrutement des cadres. 41\u202f% des entreprises recrutant des cadres évaluent les compétences comportementales par des tests ou mises en situation (+9\u00a0points depuis 2022). ',
      },
      {
        url: 'https://corporate.apec.fr/home/actus-medias/toutes-nos-actualites/recrutement-de-cadres-les-pratiques-evoluent-a-l%27heure-de-l%27ia-sur-un-marche-moins-tendu.html',
      },
      { text: ' · ' },
      { em: 'Axios' },
      { text: ' (12\u00a0août\u00a02025, d’après le ' },
      { em: 'Wall Street Journal' },
      { text: ')\u00a0: retour d’entretiens en présentiel chez Google, Cisco et McKinsey. ' },
      { url: 'https://www.axios.com/2025/08/12/in-person-job-interview-artificial-intelligence' },
    ],
  },
  {
    id: 32,
    parts: [
      { em: 'The Irish Times' },
      {
        text: ' (14\u00a0janvier\u00a02026)\u00a0: pilote de McKinsey évaluant des candidats en direct avec son outil d’IA interne («\u00a0Lilli\u00a0»). ',
      },
      {
        url: 'https://www.irishtimes.com/business/2026/01/14/mckinsey-challenges-graduates-to-use-ai-chatbot-in-recruitment-overhaul/',
      },
    ],
  },
  {
    id: 33,
    parts: [
      {
        text: 'Auditless Research (2026), «\u00a0The AI-Native Design Doc\u00a0». Retour d’expérience\u00a0: quatre membres d’une même entreprise obtiennent de l’IA quatre documents irréconciliables sur un même projet\u202f; plaidoyer pour la simplicité, la narration et le raisonnement assumé. ',
      },
      { url: 'https://research.auditless.com/p/the-ai-native-design-doc' },
    ],
  },
];

export const REFERENCE_BY_ID: ReadonlyMap<number, Reference> = new Map(REFERENCES.map((r) => [r.id, r]));

export function prettyUrl(u: string): string {
  let s = u.replace(/^https?:\/\//, '').replace(/\/$/, '');
  try {
    s = decodeURI(s)
      .replace(/%28/gi, '(')
      .replace(/%29/gi, ')')
      .replace(/%3C/gi, '<')
      .replace(/%3E/gi, '>')
      .replace(/%27/g, '’');
  } catch {
    // Keep the encoded form when it cannot be decoded.
  }
  return s;
}
