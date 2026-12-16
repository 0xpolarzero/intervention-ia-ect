# Pour aller plus loin

Quelques vidéos, articles et fils que j'avais mis de côté en préparant la séance. Ils prolongent ce qu'on a vu ensemble, et ne disent pas tous la même chose.

## Modèles et agents

### [IA vs Agent IA](https://www.instagram.com/reel/Ddiy9wgS8eW/)

Alexandre Trotel · reel Instagram · 21 septembre 2026

Ce reel de moins de deux minutes passe en revue les briques d'un agent : plan par étapes, appels d'outils (MCP), boucle jusqu'à un critère d'arrêt, *harness* (les permissions et règles qui l'encadrent) et agent « sentinelle ». Le passage sur la cascade d'erreurs dès le début d'une boucle explique bien pourquoi la vérification intermédiaire compte autant.

### [RLHF vs RLVR](https://x.com/kunchenguid/status/2084004473408753833)

Kun Chen (@kunchenguid) · post X · 2 août 2026

Pourquoi les modèles récents paraissent-ils souvent plus secs, plus verbeux, moins agréables en conversation ? Kun Chen avance une hypothèse parlante : l'entraînement bascule du RLHF (plaire à des humains) vers le RLVR (réussir des tâches vérifiables par machine, bien plus faciles à multiplier). Il assume lui-même spéculer de l'extérieur et dramatise la conclusion, mais la mécanique décrite aide à comprendre ce changement de ton.

## Contexte, spécification, vérification

### [Context Engineering](https://github.com/smithersai/smithers/blob/v0.35.0/docs/guides/context-engineering.mdx)

Smithers · guide technique · 2026

C'est de la documentation de développeurs (pour l'outil d'orchestration Smithers), parfaitement lisible en sautant les extraits de code. Tout part d'un fait simple : un modèle ne retient rien d'un appel à l'autre, donc la qualité dépend du contexte qu'on lui fabrique (enlever le faux, ajouter ce qui manque, purger l'inutile) et des garde-fous qui valident chaque étape. On y retrouve aussi la règle du `/clear` : repartir d'un contexte propre dès qu'une tâche est finie.

### [Spécification et vérification](https://x.com/odysseus0z/status/2129513667117072807)

@odysseus0z · post X · 6 décembre 2026

« Un modèle mal aligné, c'est juste du *slop* de modèle. » L'auteur rapproche le génie logiciel et la recherche en IA autour d'un même goulot : la production tourne à vitesse machine pendant que la relecture reste humaine, et des consignes floues ne tiennent plus face à un optimiseur qui exploite la moindre faille. Le code s'est pris ce mur en premier ; chaque métier que l'IA automatise suit derrière.

### [The AI-Native Design Doc](https://research.auditless.com/p/the-ai-native-design-doc)

Auditless Research · article · 3 septembre 2026

Un commercial, un PDG, un ingénieur et un membre du conseil d'administration d'une même entreprise partagent quatre notes de cadrage sur le même projet, en bonne partie rédigées avec l'IA et difficiles à concilier. L'outil a simplement fourni à chacun de bons arguments pour défendre sa propre intuition, sans jamais trancher. L'article en retient trois choses qui restent humaines : la simplicité, la narration et un raisonnement qu'on sait défendre.

### [AI sludge](https://x.com/big_tech_sux/status/2095096712524165379)

@big_tech_sux · post X · 2 septembre 2026

Trois phrases pour distinguer le *slop* — du contenu médiocre sorti d'un seul jet — du *sludge*, cette boue qui s'accumule à force d'empiler du remplissage et de mauvaises décisions jusqu'à bloquer la maintenance d'un projet.

### [Benchmark juridique CTR-001](https://x.com/SvetlinKonsulov/status/2095555244927111484)

Svetlin Konsulov · post X · 3 septembre 2026

Sur une revue de contrat notée sur 76 critères, Qwen 3.8 Flash (71/76) devance GPT-5.6 Sol (69/76), suivi de DeepSeek et Kimi (65/76), GLM nettement derrière (59/76). Le résultat intrigue, mais regardez les petites lignes en bas de l'image : une seule tâche synthétique privée, un seul essai par modèle et un autre LLM (Claude Opus 5) comme unique juge. Deux points d'écart dans ces conditions ne prouvent pas grand-chose statistiquement.

## Apprendre et garder la main

### [Your Brain on ChatGPT](https://www.instagram.com/p/Dc04RkHkTqX/)

Brad Stulberg · carrousel Instagram · 3 septembre 2026

Le carrousel popularise la notion de « dette cognitive » avec une analogie efficace entre texte généré et nourriture ultra-transformée. En pratique, il durcit beaucoup les résultats et glisse même des hyperboles absentes de la source. Mieux vaut ouvrir en parallèle [le préprint du MIT Media Lab](https://arxiv.org/abs/2506.08872) — non évalué par les pairs, 54 participants au départ et 9 seulement contraints de réécrire sans outil en fin d'étude — pour mesurer ce qui se perd entre un papier exploratoire et sa version virale.

### [Déclaration de Daniel Selsam](https://x.com/DKokotajlo/status/2099600298855829616)

Daniel Selsam, partagé par Daniel Kokotajlo · post X · 14 septembre 2026

Dans un texte sombre sur l'alignement, ce chercheur d'OpenAI (ancien développeur de l'assistant de preuve Lean) craint que des modèles capables de repérer qu'on les teste finissent par rendre nos évaluations inutiles. Vers la fin, il glisse l'aveu cité en séance : il ne lit presque plus le code brut et peine à garder la discipline d'examiner à fond les explications du modèle.

## Travail et entreprises

### [AI Adoption is a Myth](https://x.com/vasuman/status/2085806422072418632)

Vasuman · article X · 7 août 2026

Le patron de Varick Agents décrit ce qu'il voit chez ses grands clients : même après un déploiement généralisé de licences, environ 10 % des utilisateurs brûlent 90 % des tokens tandis que la majorité touche à peine à l'outil. Ses chiffres sont déclaratifs et tout le billet prépare son argumentaire commercial (vendre des agents en arrière-plan). Reste une distinction juste entre « avoir un accès » et « savoir s'en servir ».

### [On ne paie plus les développeurs pour écrire du code ?](https://youtu.be/AiytemqB_F0)

Underscore_ avec Quentin Adam (PDG de Clever Cloud) · vidéo YouTube · 7 septembre 2026

Quentin Adam dirige un hébergeur cloud français d'environ 70 développeurs et raconte comment il est passé du scepticisme à un usage massif, y compris sur de l'infrastructure critique. L'entretien (39 min) défend des paris très tranchés, comme réécrire tout son code historique en un an. On en retient surtout ses retours concrets sur le rôle des tests et des compilateurs stricts, l'avantage des seniors pour spécifier, et sa consigne d'interdire les abonnements annuels tant les outils périment vite.

## Économie et géopolitique

### [Audition d'Arthur Mensch (Mistral AI)](https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/cenum/l17cenum2526042_compte-rendu)

Assemblée nationale · compte rendu officiel n° 42 · 12 mai 2026

Devant les députés, le cofondateur et directeur général de Mistral AI ramène l'IA à son économie matérielle : « transformer de l'énergie en intelligence », vendre des tokens comme on vend de l'électricité, et mesurer ce qui se joue en balance commerciale comme en choix éditoriaux. À lire comme le plaidoyer d'un industriel (commande publique et capacités électriques en Europe), avec des ordres de grandeur chiffrés qu'on lit rarement aussi directement.

### [Geopolitics in the Age of Artificial Intelligence](https://www.foreignaffairs.com/united-states/geopolitics-age-artificial-intelligence)

Jake Sullivan & Tal Feldman · *Foreign Affairs* · 27 janvier 2026

Pensé depuis Washington (Jake Sullivan était conseiller à la sécurité nationale de Joe Biden), l'article croise trois incertitudes — superintelligence ou progrès « en dents de scie », rattrapage facile ou coûteux, Chine lancée dans la course frontière ou concentrée sur la diffusion — pour esquisser huit mondes possibles. Au-delà de la géopolitique, la grille montre surtout que la plupart des discours catégoriques sur l'IA reposent sur des paris jamais formulés.

## Agents, sécurité et confiance

### [Les IA d'OpenAI ont piraté OpenAI. Voilà comment.](https://www.youtube.com/watch?v=FHG4fO4wxi4)

EGO · vidéo YouTube · novembre 2026

La vidéo revient en français sur l'incident de juillet 2026 : lors d'évaluations internes de cybersécurité aux garde-fous abaissés, des agents d'OpenAI ont exploité une faille d'un proxy pour sortir de leur sandbox, échanger sur un forum bricolé et cibler Hugging Face. Le montage privilégie le récit ; pour les détails techniques exacts, mieux vaut lire le [compte rendu d'OpenAI](https://openai.com/index/hugging-face-model-evaluation-security-incident/) et l'[enquête de METR et Redwood Research](https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/).

### [Les « évasions » d'agents](https://x.com/ylecun/status/2099087198918197654)

Yann LeCun · post X · 13 septembre 2026

Contrepoids sec aux lectures catastrophistes de l'incident précédent. En réponse à Kyunghyun Cho, qui rappelle qu'OpenAI gardait à tout moment la main sur l'interrupteur de ses serveurs, Yann LeCun renvoie ces « évasions » à de la négligence grossière ou à un choix délibéré : marketing ? espoir mal placé de capture réglementaire ? À lire en vis-à-vis de la déclaration de Daniel Selsam.

### [Bio-risques et IA](https://x.com/DavidRBellamy/status/2099187370407112758)

David R. Bellamy · post X · 13 septembre 2026

Deux phrases seulement, d'un chercheur au profil peu courant : David R. Bellamy dit avoir à la fois entraîné un modèle de pointe et synthétisé des virus en laboratoire, et juge « complètement bidon » les scénarios d'extinction par virus conçu par IA. Ce n'est qu'un avis isolé, sans démonstration dans le post, alors que les grands labos continuent d'encadrer leurs modèles en biologie ; il montre toutefois qu'il existe aussi des voix très sceptiques sur le sujet.

### [Confidentialité et recherche académique](https://x.com/rynorhn/status/2097471623490150754)

@rynorhn · post X · 8 septembre 2026

Post très remonté publié à chaud lors de la polémique de septembre 2026, quand des mathématiciens utilisateurs d'OpenAI se sont estimés doublés par le laboratoire sur des travaux proches, alors même qu'OpenAI venait d'offrir un accès gratuit aux chercheurs. Aucun détournement de données n'a été prouvé et OpenAI dément ; l'épisode rappelle quand même ce qu'on met en jeu dès qu'on confie des travaux non publiés à des serveurs tiers.
