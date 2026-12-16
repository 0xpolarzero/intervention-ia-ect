# Repères pratiques

L'essentiel à garder sous la main après l'intervention : réglages de confidentialité, offres étudiantes, méthode de vérification, travail en prépa et candidatures.

## 1. Réglages et outils

### Confidentialité

Par défaut, la plupart des comptes personnels — gratuits comme payants standard — autorisent l'éditeur à utiliser vos conversations pour entraîner ses futurs modèles. Avant de coller une information intime, une donnée médicale qui vous identifie ou un document de stage, vérifiez ce réglage. Même une fois coupé, évitez d'y mettre ce que vous ne voudriez pas voir fuiter : cela réduit l'exposition sans signifier zéro conservation sur les serveurs, et des bugs ou fuites accidentelles arrivent.

Pour désactiver l'entraînement sur les principaux services (menus et conditions vérifiés en décembre 2026 ; si un intitulé a changé, fiez-vous aux pages d'aide ci-dessous) :

- **ChatGPT** : ouvrez `Paramètres` → `Gestion des données` (ou `Contrôles des données`) et désactivez « Améliorer le modèle pour tous ». Le *Chat éphémère* n'alimente pas l'entraînement, mais reste conservé jusqu'à 30 jours sur les serveurs d'OpenAI. Voir l'[aide OpenAI](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt).
- **Claude** : passez par `Paramètres` → `Confidentialité` pour désactiver « Aider à améliorer Claude », ou ouvrez le [réglage direct](https://claude.ai/settings/data-privacy-controls). Ce choix change aussi la durée de conservation : jusqu'à 5 ans si vous acceptez l'entraînement, contre 30 jours après suppression si vous le refusez, comme le précisent les [conditions d'Anthropic](https://www.anthropic.com/news/updates-to-our-consumer-terms).
- **Gemini** : passez par `Paramètres` → `Historique Gemini`, ou directement dans [Mon activité Google](https://myactivity.google.com/product/gemini). Google sépare désormais l'historique de l'entraînement : vérifiez bien l'interrupteur d'entraînement. Même hors historique, les échanges restent conservés jusqu'à environ deux mois, et les extraits relus par des réviseurs humains peuvent l'être jusqu'à 3 ans. Plus de détails sur l'[aide Google](https://support.google.com/gemini/answer/13594961).
- **Mistral Vibe** (ex-Le Chat) : même chez un acteur européen, l'entraînement est activé par défaut sur les comptes personnels. Coupez-le depuis Profil → `Paramètres` → `Confidentialité`, ou sur mobile via `Paramètres` → `Compte` → `Contrôles des données et du compte`. Deux exceptions subsistent : les avis envoyés avec un pouce haut ou bas et les modèles expérimentaux (*Labs / Public Preview*). Parcours complet sur l'[aide Mistral](https://help.mistral.ai/).

### Mode raisonnement et recherche web

Ce sont deux leviers indépendants, souvent confondus. Activer le mode raisonnement (*Thinking*) pousse le modèle à travailler par étapes dans un brouillon interne, très utile dès qu'un problème demande de la réflexion, mais il n'interroge pas internet pour autant : il travaille uniquement avec ce qu'il a déjà. Dès qu'une question dépend d'un fait précis, récent ou normatif (chiffre, date, texte de loi, règlement de concours), assurez-vous que la recherche web est active et que les pages citées existent vraiment, ou fournissez la source vous-même.

### Offres étudiantes et corpus fermé

- **Google AI Plus** offre 12 mois gratuits aux étudiants en France, à activer avant le **31 décembre 2026**. Il faut avoir au moins 18 ans, utiliser un compte Google personnel et non scolaire, faire valider son statut via SheerID et renseigner une carte bancaire. L'abonnement basculant ensuite en reconduction payante, posez tout de suite un rappel pour résilier avant la fin des 12 mois. En CPGE, si votre lycée n'est pas reconnu par SheerID, passez par votre inscription cumulative à l'université (adresse universitaire ou certificat de scolarité). Page officielle : [gemini.google/fr/students](https://gemini.google/fr/students).
- **Gemini Notebook** (ex-NotebookLM) est gratuit et particulièrement adapté aux révisions sur **corpus fermé** : vous y déposez vos cours, polycopiés, PDF ou textes de loi, et chaque réponse renvoie au passage exact de vos sources, ce qui permet de vérifier d'un clic. Accès : [notebook.google.com](https://notebook.google.com).
- **Mistral Vibe Pro Étudiant** revient à 5,99 € par mois pendant 12 mois au plus, avec une adresse e-mail universitaire : [chat.mistral.ai/upgrade/student](https://chat.mistral.ai/upgrade/student).
- **ChatGPT et Claude** ne proposent pas de tarif étudiant individuel en France. Inutile de payer un abonnement plein tarif en prépa alors que les versions gratuites, Gemini Notebook et l'offre Google couvrent déjà l'essentiel.

## 2. Méthode de travail

> Avant d'ouvrir l'outil, sachez comment vous vérifierez la sortie : contre votre cours ou un texte de référence, en refaisant le calcul à part, ou par votre propre jugement. Sans moyen de vérifier, il ne reste que la confiance aveugle.

### Étape 1 — Guider par le contenu

Inutile de commencer par une incantation du type « agis comme un expert en… » : sur une tâche factuelle ou structurée, elle ne change rien. Ce qui fait vraiment monter le niveau d'une réponse, c'est la précision de ce que vous mettez en entrée :

- votre but exact et l'usage auquel le résultat est destiné ;
- vos contraintes concrètes (format, longueur, niveau attendu, éléments à écarter) ;
- vos critères de validation, c'est-à-dire à quoi vous reconnaîtrez une sortie exploitable ;
- les sources précises à utiliser (cours, arrêt, texte de loi, données), en demandant de les croiser plutôt que de réciter de mémoire.

Si vous ne retenez qu'une habitude à cette étape, gardez **l'interview inversée** (*grill-me*). Avant de laisser le modèle rédiger quoi que ce soit, demandez-lui de vous poser les questions clés dont la réponse changerait vraiment sa sortie. Cet échange fait remonter vos attentes implicites avant qu'il ne parte sur une fausse piste ; il suffit ensuite de trancher et de lancer la consigne complète.

### Étape 2 — Repérer les six signaux d'alerte

Une réponse fluide ne prouve rien. Cherchez dans ce qui sort les signaux concrets qu'un maillon a lâché :

1. **Ton assuré (barème 0 / 0).** Le modèle tranche de façon fluide et catégorique sur un fait précis, rare ou récent, sans source vérifiable. Évalué sur des barèmes où s'abstenir rapporte zéro comme une erreur, il a toujours intérêt à deviner avec aplomb plutôt que de dire qu'il ne sait pas.
2. **Accord trop facile.** Il valide aussitôt votre hypothèse ou change d'avis sans résistance dès que vous demandez « tu es sûr ? ».
3. **Débordement de périmètre (*scope creep*).** La réponse s'allonge, glisse vers des sujets annexes ou retouche des passages que vous n'aviez pas demandé à modifier.
4. **Mensonge de façade.** Le modèle affirme « tout est vérifié » ou « tous les tests passent » alors que ses propres traces, quelques lignes plus haut, montrent le contraire.
5. **Signaux factuels et d'incohérence.** Une référence citée reste introuvable, des totaux ne tombent pas justes, ou deux essais séparés se contredisent.
6. **Énormités et impasses.** Une hypothèse absurde, un contresens sur une règle de cours ou une piste qui tourne en rond.

### Étape 3 — Diagnostiquer et repartir d'un fil vierge

Quand la réponse déraille, regardez ce que vous avez envoyé et ce qui est sorti, sans vous fier au brouillon interne affiché par le modèle, pour identifier laquelle des trois causes a lâché :

1. **Contexte.** Une information indispensable manque, une erreur s'est glissée en entrée et sert de fausse ancre à toute la suite, ou la question est noyée dans du bruit exact mais hors sujet.
2. **Objectif.** La consigne était trop floue ou vos vrais critères sont restés implicites : le modèle a optimisé ce qui se remplit le plus facilement, pas votre intention.
3. **Limites de l'outil.** Vous demandez une tâche hors de son terrain sans l'outil adapté : un calcul exact de tête, un fait récent sans recherche web ou un problème au-delà de ce que le modèle sait traiter.

Ne vous acharnez pas à corriger en boucle dans un fil pollué, où les premières hypothèses restent là et tirent la suite vers le bas. D'après les mesures de [Laban et al., ICLR 2026](https://arxiv.org/abs/2505.06120), livrer une consigne par morceaux au fil des échanges fait perdre en moyenne 39 % de performance par rapport à une consigne posée complète d'un coup. Traitez le premier essai comme un brouillon jetable pour clarifier ce qui manquait, fermez le fil et relancez votre consigne au propre dans une **nouvelle conversation**.

### Quand vous n'êtes pas encore expert du sujet

Sans maîtrise préalable du domaine, quatre garde-fous limitent la casse :

- Fermez le corpus sur vos propres documents (cours, polycopié, texte de loi, par exemple dans Gemini Notebook) en demandant de citer le passage exact, puis relisez ce passage.
- Forcez la symétrie : ne glissez pas votre avis dans la question, présentez les faits de manière neutre et demandez ce qui pourrait invalider la thèse.
- Décomposez le problème en étapes vérifiables une par une, et sortez tout calcul précis du texte brut (calculatrice, tableur ou code).
- Comparez plusieurs tirages indépendants en posant la même question dans deux ou trois conversations neuves : si les réponses divergent, vous venez d'attraper une erreur aléatoire.

Ces garde-fous repèrent bien les incohérences, beaucoup moins les erreurs systématiques et plausibles, comme une distinction de cours oubliée ou une règle de droit déformée qui revient identique à chaque essai. Face à celles-là, aucune astuce de consigne ne suffit : seule une source fiable tranche, qu'il s'agisse de votre cours, de Légifrance ou de votre professeur.

## 3. En prépa et aux concours

Apprendre demande de la friction : chercher, bloquer, structurer une idée, la retrouver de mémoire. Or les modèles sont entraînés pour la fluidité maximale. Leur déléguer un premier jet, un plan ou une fiche de cours donne le confort d'un texte propre tout en sautant l'effort précis qui crée la mémorisation durable. Sur un concours classant, cela vous expose aussi à des copies qui se ressemblent quand toute une promotion interroge les mêmes outils sur les mêmes sujets.

Les usages qui servent vraiment en prépa gardent cet effort de votre côté et mettent l'outil autour :

- affrontez le sujet seul d'abord : posez vos pistes, votre plan ou vos calculs *avant* d'ouvrir le chat ;
- servez-vous ensuite de l'outil pour vous faire interroger (QCM, variantes d'exercices, objections ou contre-exemples) ;
- réexpliquez un chapitre de mémoire avec vos propres mots, puis demandez ce qui manque, reste flou ou est faux ;
- travaillez autant que possible sur corpus fermé à partir de votre cours, afin de pouvoir vérifier chaque corrigé.

Aux concours, les écrits de la [BCE](https://www.concours-bce.com) et d'[Ecricome](https://www.ecricome.org) restent manuscrits, en présentiel et surveillés, sans IA ni appareil connecté ; aux oraux, vous tenez votre raisonnement en direct. S'entraîner en déléguant le fond pendant deux ans vous prépare mal au jour J. En cas de fraude avérée, le règlement des concours prévoit la nullité de l'épreuve, voire de la session, et des sanctions pouvant aller jusqu'à plusieurs années d'exclusion.

## 4. Candidatures et CV

Pour savoir ce qu'un logiciel de pré-tri récupère réellement de votre CV, faites un test en dix secondes : ouvrez votre PDF, sélectionnez tout avec `Ctrl+A` (`Cmd+A` sur Mac), copiez, puis collez dans un éditeur de texte brut comme le Bloc-notes ou TextEdit en mode texte. Ce qui sort donne une bonne idée de l'extraction automatique : si les rubriques se mélangent, si des colonnes sautent ou si des lignes disparaissent, simplifiez la mise en page. Le format le plus sûr reste un PDF en une seule colonne, à texte sélectionnable, sans texte piégé dans une image, sans tableaux imbriqués ni zones de texte flottantes.

N'utilisez jamais l'astuce du texte blanc ou des instructions cachées censées orienter un filtre IA. À l'extraction en texte brut, ces lignes remontent en clair sous les yeux d'un recruteur, beaucoup d'outils les repèrent déjà, et vous vous exposez à une élimination immédiate.

Dans le droit européen, l'article 22 du RGPD pose le principe du droit de ne pas faire l'objet d'une décision entièrement automatisée produisant un effet significatif : selon la [CNIL](https://www.cnil.fr/fr/le-recrutement), une validation humaine de pure forme ne suffit pas. L'*AI Act*, ou [règlement (UE) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj), classe en outre les outils de tri et d'évaluation de candidatures à haut risque dans son annexe III ; ces obligations entreront en application le 2 décembre 2027, après le report prévu par le [règlement (UE) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj).

Enfin, avec l'afflux de candidatures standardisées, l'entretien en direct devient un filtre de plus en plus décisif chez certains recruteurs : chaque ligne de votre CV doit pouvoir être expliquée et défendue à l'oral, sans béquille.

## 5. Repères de vocabulaire

- **Modèle.** ChatGPT, Claude ou Gemini sont des applications ; derrière, le modèle est un gros fichier de paramètres mathématiques entraîné sur des milliards de textes pour prédire la suite la plus probable d'une phrase. Ce n'est pas une base de données où il irait consulter des fiches.
- **Token.** Une petite unité de texte (mot, fragment de mot ou ponctuation) que le modèle prédit une par une, avec une part de hasard. C'est ce qui explique qu'une même question puisse donner deux réponses différentes.
- **Hallucination.** Un fait, une référence ou une règle inventés avec un aplomb parfait, simplement parce que la tournure sonne plausible. Le modèle ne cherche pas à tromper : il optimise le vraisemblable, pas le vrai.
- **Contexte.** Tout le texte envoyé d'un bloc au modèle au moment où il répond : votre question, l'historique de la discussion et vos fichiers joints. Comme le modèle n'apprend rien pendant l'échange, c'est le seul levier que vous contrôlez directement au moment de la réponse.
