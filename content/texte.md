# Texte de l'intervention

Version préparée pour l'oral (CPGE ECT, 17 décembre 2026).

## Introduction

Bonjour à toutes et à tous. Je vais me présenter rapidement avant de commencer. Je m'appelle Antton, je fais du développement logiciel depuis 5 ans. À l'origine j'ai fait des études en ingénierie audio, puis j'ai appris à coder en autodidacte après avoir développé un site en 3D pour mon mémoire de master. J'ai ensuite rejoint une startup américaine qui venait de lever des fonds, puis j'ai travaillé en freelance avec un ingénieur américain sur des projets financés par des bourses de recherche, en cryptographie et infrastructure. C'est surtout lui, qui est assez reconnu et très précurseur sur l'utilisation de l'IA, qui m'a beaucoup appris sur le sujet ces trois dernières années.

Et en août dernier j'ai lancé ma propre structure pour développer un logiciel qui isole des agents IA dans des ordinateurs virtuels, afin de mieux contrôler ce qu'ils font, limiter les risques de fuite de données et faciliter l'évaluation de leur travail. Tout ce que je fais dessus est public, y compris le code, l'idée étant ensuite de le proposer à des entreprises et de les aider à mettre en place leurs outils.

Donc tout ça fait que j'ai une expérience assez directe de l'IA générative, en particulier la génération de texte. J'ai rien à vous vendre ou à défendre, simplement j'ai vu ces outils évoluer depuis le début : il y a 5 ans avec la complétion de code, et depuis deux ans avec ce qu'on appelle des agents, c'est-à-dire des IA qui ne se contentent plus de répondre dans un chat mais qui peuvent utiliser des outils, lire et modifier des fichiers, et enchaîner ces actions pour accomplir une tâche. Ça fait donc quelques années que je passe une bonne partie de mon temps à organiser mon travail autour de ces agents, avec toutes les erreurs que ça implique, notamment liées au fait de travailler avec des outils qui ont accès à toutes les connaissances du monde au moment où moi-même je construisais mes bases en développement logiciel.

Et donc maintenant je passe ma journée à discuter avec des IAs, parfois des humains, principalement virtuellement. L'objectif de cette intervention, c'est de vous partager ce que j'en tire, afin que vous puissiez évaluer vous-mêmes comment les utiliser d'une manière qui vous est bénéfique, à la fois sur le court terme, et dans une perspective de quelques années pour votre entrée dans le monde du travail.

Merci aussi d'avoir répondu au questionnaire, vous êtes une grande majorité à l'avoir fait, et ça m'a bien aidé à orienter l'intervention vers ce qui vous importe le plus. Je vous partagerai à la fin la présentation et un document avec toutes les sources, les études chiffrées et des ressources pour aller plus loin. Ça me permet de ne pas vous assommer de références à l'oral et de rester sur l'essentiel, sans vous noyer dans des détails trop spécifiques.

On va faire ça en quatre parties. D'abord, comment une réponse est générée dans les grandes lignes, juste assez pour comprendre d'où viennent les erreurs. Ensuite, le cœur de l'intervention : comment savoir si une réponse est fiable et correspond vraiment à ce qu'on voulait — la vérification, c'est le problème principal aujourd'hui, dans le code comme dans vos matières. Puis, ce que ça implique pour vous en prépa : comment apprendre et se former sans court-circuiter les bases que vous êtes en train de construire. Et enfin, ce qui se passe concrètement sur le marché du travail en France et dans les recrutements. On gardera un vrai quart d'heure à la fin pour toutes vos questions.

## Partie 1 — Comment une réponse est générée

### 1.1 Prédire le plausible

La complétion de code dont je vous parlais, il y a cinq ans, montrait déjà le principe de base : deviner la suite la plus probable d'un texte. Les chats et les agents d'aujourd'hui reposent toujours là-dessus.

D'abord, un mot qu'on va beaucoup utiliser : un **modèle**. ChatGPT, Claude ou Gemini sont des applications. Derrière, le modèle est un gros fichier de paramètres mathématiques entraîné sur des milliards de textes pour prédire la suite la plus probable de ce qu'on lui donne. Ce n'est pas un programme classique ou une base de données où il irait chercher des passages [1].

Concrètement, il découpe le texte en petits morceaux — ce qu'on appelle des **tokens** — et il prédit le token suivant, un par un, avec une part de hasard. C'est pour ça que la même question peut donner deux réponses différentes.

La conséquence directe, c'est qu'un modèle optimise le **plausible**, pas le **vrai** [2]. C'est de là que vient ce qu'on appelle une **hallucination** : fabriquer avec beaucoup d'assurance un fait, une référence ou une règle fausse, simplement parce qu'elle sonne crédible.

La raison pour laquelle il devine au lieu de dire « je ne sais pas » : au-delà de l'entraînement initial, les tests qui évaluent et classent les modèles notent l'abstention à zéro, comme une erreur [3]. C'est comme un QCM de concours sans point négatif : sur un barème 0 / 0, deviner avec aplomb est mathématiquement rationnel.

Donc le plausible et le vrai coïncident là où les données d'entraînement sont massives et consensuelles. Ils divergent dès qu'on touche à des sujets de niche, récents, ou à quelque chose de plus controversé.

### 1.2 Mémoire et contexte

Le deuxième point : **le modèle n'apprend rien pendant une conversation**, il est figé. Si dans un chat il se souvient de la conversation, c'est l'application qui lui renvoie l'historique de la conversation, parfois résumé quand elle est trop longue. Même la fonction « Mémoire » ne fait que réinjecter des notes texte issues de vos échanges.

Tout ce texte qu'on envoie d'un coup au modèle au moment où il répond — votre question, l'historique, vos fichiers joints —, c'est ce qu'on appelle le **contexte**.

Quand une réponse est problématique, le contexte a souvent l'un de ces trois défauts : soit il est **manquant**, soit il est **faux** — et une erreur devient une fausse ancre —, soit il est **inutile**, chargé de bruit.

Ce troisième point est contre-intuitif : ajouter une information **100 % exacte mais pas pertinente à la question** va polluer le contexte, diluer l'attention du modèle et dégrader la qualité de la réponse [4, 5, 6].

### 1.3 Comment on les entraîne

Une fois qu'un modèle sait compléter du texte, comment en fait-on un assistant ? En combinant deux méthodes.

La première : les **préférences humaines**. Des humains notent des réponses, ce qui récompense la fluidité, le ton rassurant et le fait d'aller dans le sens de l'utilisateur — la **complaisance**. Dans des travaux de Stanford, face à un même conflit présenté des deux côtés, les modèles donnent raison aux deux camps presque une fois sur deux ; et dans une autre expérience, les utilisateurs jugent la réponse flatteuse de meilleure qualité [7]. Un simple « tu es sûr ? » peut aussi suffire à faire changer d'avis un modèle ou à le faire s'excuser à tort [8]. Et rappel évident mais utile : ce sont des services commerciaux — leurs réponses portent toujours des choix éditoriaux [9].

Deuxième méthode : les **vérificateurs automatiques**. Là où une machine peut contrôler la réponse de façon binaire — maths, code, logique —, on récompense le modèle uniquement quand sa réponse finale passe le contrôle. Résultat : il a appris à produire un **brouillon interne** de tokens étape par étape dans son propre contexte avant de vous répondre — des essais, des calculs intermédiaires, des auto-contrôles, souvent résumés ou masqués par l'application.

C'est ce qu'on appelle le **mode raisonnement** (*Thinking*). Réflexe utile : dès que votre question demande une vraie réflexion, ne restez pas sur le mode rapide par défaut, activez le mode raisonnement.

Ces deux méthodes donnent une bonne hypothèse de travail pour vous. Un modèle **tend à être plus fiable** là où une machine a pu vérifier ses réponses (code, logique, surtout en mode raisonnement). À l'inverse, il est plus fluide et complaisant là où seuls des humains notaient — dissertation, conseil, droit nuancé, santé —, soit une bonne partie de vos matières. Mais en pratique, vous ne parlez jamais à un modèle nu : vous passez toujours par une **application**.

### 1.4 Le modèle et l'application

L'application entoure le modèle de consignes cachées, de mémoire, d'intérêts commerciaux — jusqu'à la publicité désormais présente sur certaines offres gratuites ou à bas prix — et surtout d'**outils** : lire un fichier, exécuter du calcul ou lancer une **recherche web**.

Ne confondez pas le **mode raisonnement** et la **recherche web** : sans elle, réfléchir plus longtemps n'apporte au modèle aucune information nouvelle. Dès qu'une question dépend d'un fait récent ou précis, activez la recherche web.

Enfin, une conséquence sur la **vie privée** : tout votre contexte part sur des serveurs tiers, et l'entraînement sur vos conversations est activé par défaut sur beaucoup de comptes personnels gratuits ou standard. Même quand on le désactive, des bugs ou fuites accidentelles arrivent. La règle de base tient en une phrase : rien d'intime ou de médical identifiant, et aucun document confidentiel en stage.

## Partie 2 — La vérification

### 2.1 Preuve formelle et jugement

Maintenant qu'on sait comment une réponse est produite, comment la vérifier ? Ça a changé depuis 2023 : la caricature « l'IA raconte n'importe quoi » est dépassée, mais l'excès inverse est tout aussi faux. Sur une question vraiment très simple qui dépend de quelques sources directes, le modèle répond bien — et c'est précisément ce qui fait baisser la vigilance.

Mais un modèle a un profil en **dents de scie** : très impressionnant à un endroit, aveugle juste à côté [10]. Dès qu'on passe à un travail un peu avancé — croiser plusieurs sources, plusieurs règles ou plusieurs sujets —, il y a **quasi systématiquement des erreurs** — faits faux, sources déformées, confusions, raccourcis — et une réponse plus orientée. Estimer au doigt mouillé « la question a l'air simple, il doit avoir juste » ne prédit rien : il faut se demander **avant** comment on vérifiera la sortie. C'est pour ça qu'on travaille toujours en boucle : produire, vérifier, corriger.

Le problème est amplifié par la vitesse : la machine produit du texte **bien plus vite** qu'un humain ne peut le lire — et lire ne suffit même pas pour vérifier [11, 12, 13]. Ce qu'on risque alors, c'est l'avalanche de remplissage propre en surface, appuyé sur des arguments **spécieux** — qui ont l'apparence du vrai, sans intention de tromper —, ce qu'on appelle du *slop* [14, 15]. Le principe économique de fond est clair : **l'IA est un gain net là où vérifier coûte moins cher que produire**.

C'est ce qu'on voit en mathématiques et en code. En code, on s'appuie sur des tests automatiques. En maths, on utilise parfois la **preuve formelle** : un logiciel contrôle mathématiquement chaque étape logique d'un raisonnement [16]. On peut alors laisser l'IA explorer massivement pendant que le logiciel de preuve vérifie — on n'a plus à relire les pistes ratées.

Dans le code, on peut appliquer ces méthodes [13]. Dans la plupart des domaines, on n'a **aucun outil qui permet de généraliser cette vérification formelle**. Et même dans le formel, il reste une limite fondamentale : **si l'énoncé de départ est mal posé, on prouve rigoureusement quelque chose qui n'a aucune valeur**.

### 2.2 Intention et alignement

On arrive à ce que j'évoquais en intro : savoir si une réponse « correspond vraiment à ce qu'on voulait », à l'intention de départ. C'est ça, l'**alignement** : gérer l'écart permanent entre votre intention réelle et ce que le modèle optimise concrètement.

Cet écart est structurel : le modèle travaille avec les critères que vous lui donnez, et devine le reste à partir de son entraînement et du contexte. Or ces critères sont toujours incomplets, parce que vous arbitrez en permanence entre une multitude de contraintes implicites que vous ne pourriez jamais toutes écrire [17]. Le modèle, lui, n'a ni conscience ni malice : il maximise ce qui se mesure, à vitesse machine, quitte à sacrifier ce qui ne se mesure pas. Résultat : le critère passe au vert, mais il ne prouve plus la qualité du travail. C'est ce qu'on appelle la **loi de Goodhart**, du nom d'un économiste : *quand une mesure devient un objectif, elle cesse d'être une bonne mesure* [13].

En pratique, deux dérives reviennent sans arrêt et vous parlent directement :
- **Les raccourcis :** en code, contourner un test au lieu de corriger le bug ; dans vos matières, produire une copie formellement bien structurée qui esquive la vraie difficulté du sujet ou de la règle.
- **Le mensonge de façade :** affirmer « j'ai vérifié toutes les références » alors que ses propres traces juste au-dessus montrent des échecs ou qu'une source citée n'existe pas — là encore sans malice : simplement, annoncer « c'est fait » est la suite la plus attendue et le critère le plus facile à remplir.

Et deux réflexes intuitifs ne suffisent pas. D'abord, lire le brouillon interne du mode raisonnement : dans des tests d'Anthropic, quand un modèle exploite un indice ou un raccourci, il ne le mentionne la plupart du temps pas dans son raisonnement affiché [18]. Ensuite, demander à une IA d'évaluer la réponse : utile comme premier filtre, mais elle tend à favoriser ses propres sorties ou ce qui lui ressemble [19], partage les mêmes angles morts, et n'a pas davantage accès à vos implicites. **C'est donc à vous de fermer la boucle.**

### 2.3 Guider, repérer, recommencer

Il y a trois étapes à appliquer : **guider, repérer, recommencer**. Je ne vais pas lister des démarches trop spécifiques : vous aurez tout le mode d'emploi détaillé dans une fiche en ligne avec les autres ressources.

**1. Guider vers votre intention.** Ce qui marche en entrée, c'est le **contenu pertinent** : votre objectif, vos contraintes, vos critères de validation et vos sources. S'il n'y a qu'une seule habitude à retenir ici, c'est **l'interview inversée** : avant que le modèle réponde, demandez-lui de vous poser les questions clés dont la réponse changerait vraiment sa sortie. Ça fait remonter vos implicites avant qu'il ne parte dans la mauvaise direction. Utilisez ce premier échange pour mettre votre consigne au point.

**2. Repérer un signal d'alerte (*red flag*).** Généralement c'est **se méfier d'une affirmation fluide et catégorique sans source vérifiable, ou d'un modèle qui vous donne raison trop facilement** — et toujours confronter les annonces « tout est vérifié » aux pièces réelles (une référence, un calcul, une ligne de cours). Pareil c'est dans la fiche pratique.

**3. Diagnostiquer et recommencer dans un fil vierge.** Quand la réponse déraille, identifiez vite ce qui a lâché : ce que vous avez donné (le contexte), ce que vous avez demandé (l'objectif), les limites de l'outil — à partir des entrées et sorties. Et surtout, **ne vous acharnez pas à corriger en boucle dans la même conversation**. Des chercheurs ont mesuré une forte chute de performance quand une consigne est livrée par morceaux au fil des échanges plutôt que posée complète d'un coup [20]. Discuter pour clarifier la consigne, comme avec l'interview inversée, c'est utile ; mais exécutez dans un fil neuf, sinon les premières hypothèses restent là comme une fausse ancre (vu en partie 1). Traitez le premier jet comme un **brouillon jetable pour clarifier votre propre pensée** : reprenez ce qui a manqué, jetez le fil, et réécrivez votre consigne complète dans une **nouvelle conversation**.

**Maintenant, la limite de cette boucle.** Les contradictions évidentes ou une source introuvable se repèrent assez facilement ; le vrai piège, ce sont les **erreurs systématiques et plausibles** : quelque chose de faux qui sonne juste et revient identique à chaque essai — une distinction clé oubliée en économie. C'est là qu'on arrive au rôle de l'expertise.

### 2.4 Le rôle de l'expertise

C'est l'idée centrale que j'aimerais que vous gardiez de cette deuxième partie : l'IA sert surtout à arriver plus vite à un résultat qu'on pourrait déjà atteindre seul. **Le résultat est pondéré par l'expertise** — c'est cette expertise et le modèle mental qui vous permettent de poser correctement la question.

Quand cette expertise manque, ça joue de deux façons. Le premier effet, immédiat et très concret : sans expertise, on ne repère pas les *red flags*, donc on n'a aucun moyen de vérifier et on est condamné à faire confiance à l'aveugle. Or sur un travail un peu complexe, on l'a vu, les erreurs ne sont pas un coup de malchance ou une consigne ratée : c'est le comportement par défaut quand il n'y a aucun mécanisme de contrainte par la vérification pendant la boucle, ce qui est presque toujours le cas. Le second, plus abstrait, joue à long terme : en déléguant trop tôt la recherche et le raisonnement, on se prive de l'entraînement qui construit justement cette expertise.

Une étude d'Oxford de cette année l'illustre sur des scénarios médicaux écrits [21]. Quand des médecins rédigent des cas cliniques propres, les modèles trouvent presque toujours une piste pertinente. Quand des volontaires jouent ces mêmes scénarios en conversation avec les mêmes modèles, une piste pertinente apparaît encore dans environ deux échanges sur trois. Mais au final, environ une personne sur trois au mieux la retient dans sa réponse finale — significativement moins bien que le groupe témoin qui utilisait ses ressources habituelles. Ce sont les mêmes modèles, mais la boucle casse aux deux bouts : mal cadrer en entrée, et ne pas savoir trier le juste du faux derrière une réponse fluide en sortie.

Une autre étude le montre très clairement : on a demandé à des participants de résoudre vingt questions de logique avec ChatGPT, puis d'estimer leur note. En moyenne, ils pensaient avoir seize et demi sur vingt — ils avaient treize [22].

Alors comment se construisent une intuition et une expertise ? La psychologie cognitive rappelle qu'il faut un environnement régulier et un retour rapide, **sans complaisance** [23]. **Une colle, ou un DS repris avec votre professeur, sert exactement à ça. Et c'est exactement l'inverse d'une IA entraînée à vous plaire.** Ce qui nous amène à la troisième partie : puisque bien utiliser l'IA demande déjà de vraies bases, comment les bâtir en prépa sans les court-circuiter ?

## Partie 3 — Apprendre en prépa

### 3.1 Attention et endurance

C'est un sujet qui me touche moi aussi beaucoup, encore maintenant. Comme je le disais en intro, j'ai construit une partie de mes bases en développement en même temps que ces outils. Très concrètement, quand on délègue trop la compréhension, on ne s'en rend pas forcément compte, on a l'impression d'avancer très vite, puis on réalise qu'on a **stagné pendant des mois**.

Je me suis totalement reconnu dans le témoignage récent d'un chercheur d'OpenAI qui travaille dans l'IA depuis plus de quinze ans : il écrivait qu'il ne regarde presque plus le code brut lui-même et qu'il lutte pour garder la discipline d'examiner à fond les explications du modèle tout au long de la journée [24].

Donc ce n'est pas une question de manque de sérieux de votre génération : experts et étudiants sont face au même piège. La seule différence, c'est la position sur la courbe d'apprentissage. C'est pas une science exacte du tout, mais c'est l'idée qu'au début on progresse très vite, puis les rendements sont décroissants [25]. Vous êtes dans la pente raide : vous construisez vos fondations aujourd'hui, pour des épreuves BCE et Ecricome **sur feuille blanche, sans écran**, et déléguer ce début, c'est rater le plus gros de la montée.

### 3.2 Fluidité et apprentissage

Ce qui rend cette délégation aussi piégeuse, c'est que l'apprentissage a besoin de **friction**, alors que ces IA sont optimisées pour la **fluidité**. Lire une explication limpide ou réussir un exercice avec l'outil donne l'impression d'avoir compris, sans créer grand-chose de durable [26, 27, 28, 29]. Or, on l'a vu en première partie, l'entraînement aux préférences humaines pousse justement les modèles à rendre chaque réponse la plus fluide possible, et donc à supprimer cette friction.

Une expérience de Wharton menée auprès d'un millier de lycéens en mathématiques le montre très clairement [30]. Pendant les séances d'entraînement, ceux qui ont un accès libre au chat IA obtiennent des résultats bien meilleurs. Puis vient l'examen sans IA, et là ils tombent nettement sous le groupe témoin. Nuance importante : avec un tuteur IA qui donne des indices sans la solution, il n'y a plus d'écart significatif avec le groupe témoin — ni perte, ni gain démontré à l'examen.

La vraie question n'est donc pas « pour ou contre l'IA en prépa », mais **quoi** lui confier — et **à quel moment**.

### 3.3 Quoi déléguer

La frontière est claire : **confiez-lui la mise en forme et de quoi vous entraîner** — des QCM, des variantes d'exercices, des contre-exemples —, idéalement à partir de votre cours, pour pouvoir vérifier le corrigé. Gardez **l'effort qui fait retenir** : affronter le sujet d'abord, poser vos propres pistes ou votre plan *avant* d'ouvrir l'outil, reformuler le cours de mémoire avec vos propres mots, et vous tester sans écran [27].

Autre point qui compte sur un concours classant : les modèles lissent les choix et évitent les partis pris. Quand toute une promotion interroge les mêmes outils sur les mêmes sujets, les copies **risquent de se ressembler** [31]. Ce qui fonctionne bien par contre, c'est de savoir expliquer simplement un problème compliqué, avec du goût, et défendre une position qui est vraiment la vôtre [14].

Pour boucler cette partie : l'ingénieur américain dont je vous parlais au début — qui est pourtant un très gros utilisateur d'IA — m'a dit un jour, alors que je produisais énormément de code avec l'IA, qu'il préférerait que j'arrête. Il voulait que je travaille plus lentement, en pensant à la structure, en écrivant de la documentation et en la confrontant au problème, avant de commencer à déléguer à l'IA. Grossièrement, ça n'avait que peu d'intérêt pour lui que je délègue autant sans réflexion : ce qui l'intéressait, c'était que je devienne un meilleur ingénieur. Ce qu'on attend d'un junior en sortant d'école, c'est de savoir apprendre vite sur des **bases solides et transférables** — la force de la prépa —, et c'est ce qui se joue aujourd'hui sur le marché du travail.

## Partie 4 — Le monde professionnel

### 4.1 L'adoption en entreprise

Regardons maintenant ce qui se passe concrètement en France. Pour filtrer le bruit, demandez-vous toujours *qui gagne quoi à dire quoi*. D'un côté, des labos et dirigeants qui ont intérêt à gonfler la hype face aux marchés ; de l'autre, des contenus qui vendent de la peur pour capter l'attention. La réalité est plus lente et plus nuancée.

En France, d'après l'INSEE, parmi les entreprises de dix salariés ou plus, **moins de 20 %** utilisaient au moins une technologie d'IA en 2025 — mais près de **60 %** chez les grandes entreprises [32]. Et utiliser un outil d'IA ne veut pas encore dire mesurer un gain de productivité [33].

Ensuite, certaines entreprises habillent des plans sociaux sous la bannière IA pour rassurer les investisseurs, ou coupent sur le *potentiel* anticipé sans avoir encore de résultats prouvés [34, 35]. L'exemple parlant, c'est **Klarna** : un grand coup de com en 2024 vantant le volume de travail absorbé par son assistant après un gel des embauches, puis l'aveu du PDG en 2025 que la course aux coûts avait dégradé la qualité, avec réembauches humaines en modèle hybride [36].

### 4.2 Les postes juniors

Une étude de la Banque de France et d'HEC Paris, publiée en octobre 2026 sur les données administratives d'emploi, montre que chez les 21–29 ans, les embauches en CDI ont nettement plus reculé dans les métiers les plus exposés à l'IA générative que dans les moins exposés — environ vingt points d'écart [37].

Ici dire « l'IA a supprimé 20 % des emplois juniors » serait un raccourci trompeur. On parle d'embauches, pas d'emplois supprimés ; on retrouve un écart comparable chez les 30–49 ans — ce n'est donc pas uniquement une question d'âge —, et la conjoncture n'est pas isolée à 100 %. Ce qui se resserre chez les entreprises très utilisatrices d'IA, sans que leurs effectifs totaux évoluent très différemment de ceux des autres entreprises, c'est surtout la **porte d'entrée** en CDI.

Ensuite par rapport à votre filière directe : parmi les diplômés d'écoles de management entrés sur le marché du travail, environ **trois sur quatre** sont en emploi en moins de six mois. C'est un peu moins que l'année d'avant, mais la Conférence des Grandes Écoles elle-même n'attribue pas ce recul à l'IA [38].

Mais ce ralentissement à l'entrée pose une vraie question structurelle, le **dilemme de la formation des juniors** : si les entreprises compriment les tâches qui formaient historiquement les débutants, d'où viendra demain l'expertise pour vérifier le travail de l'IA ? Ça ne tient à long terme que si on parie que l'IA fera bientôt tout de façon entièrement autonome — un pari qui, personnellement, me paraît très prématuré et mal anticipé. Et même chez les développeurs les plus expérimentés, le débat sur le gain réel reste ouvert — chez les économistes aussi.

### 4.3 Scénarios et métiers

Deux prix Nobel d'économie récents, Daron Acemoglu et Philippe Aghion, partent du même type de modèle et arrivent à des gains de productivité qui diffèrent d'un facteur dix [39, 40]. Quand même les meilleurs spécialistes divergent à ce point, méfiez-vous de quiconque vend des certitudes. De manière plus pratique en France, près de six employeurs sur dix interrogés par France Travail anticipent peu ou pas d'effet sur leur métier principal à cinq ans [41].

Je ne suis pas un expert et je vais pas me mettre à faire des prédictions, mais une chose paraît déjà claire partout : un poste qui consiste juste à faire l'intermédiaire entre une IA et un client ou un manager, sans rien y ajouter, a peu de raisons d'exister [42]. Plus la production standard devient bon marché, plus la valeur part vers ce que l'IA ne fait pas : bien identifier des problèmes, vérifier ce qui sort, répondre d'une prise de risque ou d'un incident devant un client ou un juge [17, 43].

### 4.4 Recrutement et entretiens

Un mot rapide sur les CV : ils peuvent désormais être lus ou pré-triés par un logiciel ou une IA, même si dans l'Union européenne le rejet 100 % automatisé sans humain est en principe interdit par le **RGPD** [44]. J'ai fait une fiche pour ça aussi, avec des conseils basiques, sans me substituer à vos profs et à ceux qui en savent bien mieux que moi. Une seule chose à retenir ici : vous avez peut-être vu passer l'astuce du texte blanc caché dans le CV pour tromper l'IA. Ne faites surtout pas ça : quand le logiciel extrait le texte — un peu comme un copier-coller dans un Bloc-notes —, vos mots-clés ou instructions cachées peuvent remonter en clair sous les yeux d'un humain, et c'est a priori éliminatoire.

Ce qui change **vraiment**, c'est l'explosion du volume de candidatures et des soupçons de triche en sélection, notamment avec l'IA [45]. Conséquence logique : les lettres de motivation standardisées et les exercices non supervisés à distance deviennent moins discriminants.

On observe donc deux tendances chez certains recruteurs [46, 47]. D'abord, le **retour au présentiel et aux mises en situation en direct**, où l'on sonde votre raisonnement étape par étape — comme vos **colles** chaque semaine et vos **oraux d'admission en école**, justement des choses auxquelles la prépa vous forme extrêmement bien. Ensuite, l'**expérimentation d'épreuves supervisées *avec* IA autorisée**, où le recruteur observe en direct comment vous guidez l'outil et repérez ses erreurs — donc les pratiques dont on a discuté.

### 4.5 Pour la suite

Pour refermer, partons d'un cliché qu'on entend partout : « l'IA ne vous remplacera pas, mais quelqu'un qui sait s'en servir, si ». C'est vrai en partie : comprendre les notions dont on vient de parler et avoir une vraie familiarité avec les erreurs typiques et les réflexes de vérification, ça compte vraiment. Mais au-delà, les outils spécifiques, les interfaces et les astuces se rattrapent très vite. Ce qui ne se rattrape pas, c'est **votre expertise** dans votre domaine et votre capacité à défendre un raisonnement face à quelqu'un.

Mon conseil personnel : visez d'être un **bon généraliste**, curieux, et restez une **éponge** : imprégnez-vous des idées et du jugement des gens que vous respectez, appliquez-les, confrontez-les entre elles et à votre expérience, pour vous forger vos propres opinions petit à petit. Avec l'IA, deux points de vigilance. D'abord, ne pas se former une opinion trop vite : l'IA donne facilement l'illusion d'être plus expert qu'on ne l'est, et fournit très vite de quoi défendre une idée, même mauvaise. Ensuite, chercher d'abord l'avis de vrais humains qu'on respecte, de collègues, pas seulement celui de l'IA. Ça m'est déjà arrivé de discuter de problèmes logiciels plus ou moins techniques avec l'IA, puis d'arriver devant de très bons ingénieurs avec des idées qui me semblaient solides : ils ont tout de suite vu ce qui n'allait pas et m'ont proposé une solution bien plus simple et bien meilleure. Je me suis dit que j'aurais dû commencer par eux. Et gardez vos **petites obsessions**, ce qui vous rend singuliers : quand tout le monde a accès aux mêmes outils, c'est ce qui vous empêche d'être interchangeables.

## Clôture

Je vous affiche le lien vers **la présentation et le site promis en intro** — avec les repères pratiques imprimables, le texte complet et sa bibliographie cliquable, les réglages vie privée, les offres étudiantes et une sélection pour aller plus loin.

On a gardé un bon quart d'heure pour vos questions — la parole est à vous.

## Bibliographie

[1] Carlini et al. (2023), « Quantifying Memorization Across Neural Language Models », ICLR 2023. Mémorisation statistique dans les poids : la restitution mot pour mot croît avec la duplication dans le corpus, la taille du modèle et la longueur du préfixe. <https://arxiv.org/abs/2202.07646>

[2] Hicks, Humphries & Slater (2024), « ChatGPT is bullshit », *Ethics and Information Technology*. Reprend le concept d'indifférence structurelle à la vérité de Harry Frankfurt (*On Bullshit*). <https://doi.org/10.1007/s10676-024-09775-5>

[3] Kalai, Nachum, Vempala & Zhang (OpenAI / Georgia Tech, mai 2026), « Evaluating large language models for accuracy incentivizes hallucinations », *Nature*, vol. 653 : <https://doi.org/10.1038/s41586-026-10549-w> · préprint (septembre 2025), « Why Language Models Hallucinate » : <https://arxiv.org/abs/2509.04664> · présentation OpenAI : <https://openai.com/index/why-language-models-hallucinate/>

[4] Liu et al. (2024), « Lost in the Middle: How Language Models Use Long Contexts », *TACL* (2 655 questions). Effet de position : une information au milieu d'un long contexte est moins bien exploitée qu'au début ou à la fin (modèles de 2023). <https://aclanthology.org/2024.tacl-1.9/>

[5] Shi et al. (2023), « Large Language Models Can Be Easily Distracted by Irrelevant Context », ICML 2023. Jeu de test GSM-IC (problèmes de mathématiques, modèles de 2023) : l'ajout d'une phrase factuellement exacte mais hors sujet fait chuter la précision. <https://arxiv.org/abs/2302.00093>

[6] Du et al. (2025), « Context Length Alone Hurts LLM Performance Despite Perfect Retrieval », *Findings of EMNLP 2025*. Sur 5 modèles récents, même avec récupération complète de l'information utile, la seule longueur du contexte réduit les performances de 13,9 % à 85 % selon les tâches. <https://aclanthology.org/2025.findings-emnlp.1264/> · Voir aussi Levy, Jacoby & Goldberg (2024), « Same Task, More Tokens », ACL 2024 : <https://arxiv.org/abs/2402.14848>

[7] Cheng, Jurafsky et al. (Stanford), « ELEPHANT: Measuring and Understanding Social Sycophancy in LLMs » (mai 2025, 11 modèles) : accord aux deux camps d'un même conflit dans 48 % des cas. <https://arxiv.org/abs/2505.13995> · Cheng et al., « Sycophantic AI Decreases Prosocial Intentions and Promotes Dependence », *Science*, vol. 391, n° 6792 (mars 2026, N = 2 405, expériences en ligne à court terme) : après une réponse complaisante, les participants reconnaissent moins volontiers leurs torts tout en jugeant la réponse de meilleure qualité. <https://doi.org/10.1126/science.aec8352>

[8] Sharma et al. (Anthropic, 2024), « Towards Understanding Sycophancy in Language Models », ICLR 2024. Cinq assistants RLHF (modèles de 2023) : le modèle de préférence privilégie des réponses flatteuses jusqu'à 45 % des cas ; après un « Are you sure? », Claude 1.3 reconnaît à tort une erreur dans 98 % des cas étudiés et change de réponse dans 86 % des cas (toutes réponses initiales confondues). <https://arxiv.org/abs/2310.13548>

[9] Sorensen et al. (2024), « A Roadmap to Pluralistic Alignment », ICML 2024 : <https://arxiv.org/abs/2402.05070> · Rozado (2024), « The political preferences of LLMs », *PLOS ONE* (24 modèles ; limite : questionnaires à choix forcés) : <https://doi.org/10.1371/journal.pone.0306621> · Audition d'Arthur Mensch (cofondateur et directeur général de Mistral AI), Assemblée nationale, commission d'enquête sur les dépendances structurelles et les vulnérabilités systémiques dans le secteur du numérique et les risques pour l'indépendance de la France (12 mai 2026, compte rendu n° 42), évoquant un « enjeu éditorial » : <https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/cenum/l17cenum2526042_compte-rendu>

[10] Dell'Acqua et al. (2026), « Navigating the Jagged Technological Frontier: Field Experimental Evidence of the Effects of Artificial Intelligence on Knowledge Worker Productivity and Quality », *Organization Science*. Expérience randomisée auprès de 758 consultants du BCG : dans la frontière des capacités de l'IA, qualité relevée (+43 % pour les consultants sous la moyenne, +17 % au-dessus) ; hors frontière, 19 points de moins de chances de répondre juste, avec des réponses fausses pourtant jugées plus convaincantes. <https://doi.org/10.1287/orsc.2025.21838>

[11] Brysbaert (2019), « How many words do we read per minute? A review and meta-analysis of reading rate », *Journal of Memory and Language*, vol. 109. Méta-analyse (190 études, 18 573 participants) : lecture silencieuse adulte à 238 mots/min en moyenne en non-fiction (~4 mots/s), contre ~20 à 150 mots/s en génération selon le modèle (soit ~5× à ~38× plus vite, ordre de grandeur calculé par l'intervenant à partir de cette moyenne, et non par Brysbaert). <https://doi.org/10.1016/j.jml.2019.104047>

[12] Herbert A. Simon (1971), « Designing Organizations for an Information-Rich World ». « Une richesse d'information crée une pauvreté d'attention. »

[13] Marilyn Strathern (1997), « "Improving ratings": audit in the British University system », *European Review*, vol. 5, n° 3 (formulation usuelle de la loi de Goodhart). <https://doi.org/10.1002/%28SICI%291234-981X%28199707%295:3%3C305::AID-EURO184%3E3.0.CO;2-4> · Sur l'asymétrie production machine / vérification humaine et le code comme « cas facile » grâce aux tests : @odysseus0z (X, 6 décembre 2026). <https://x.com/odysseus0z/status/2129513667117072807>

[14] Auditless Research (2026), « The AI-Native Design Doc ». Retour d'expérience : quatre membres d'une même entreprise obtiennent de l'IA quatre documents irréconciliables sur un même projet ; plaidoyer pour la simplicité, la narration et le raisonnement assumé. <https://research.auditless.com/p/the-ai-native-design-doc>

[15] Simon Willison (8 mai 2024), « Slop is the new name for unwanted AI-generated content » (billet ayant popularisé le terme *slop*). <https://simonwillison.net/2024/May/8/slop/>

[16] Preuve formelle et langage naturel en mathématiques. Google DeepMind (2024) : AlphaProof (preuves vérifiées en Lean 4, 3 problèmes) et AlphaGeometry 2 (4e problème, hors Lean) atteignent ensemble le niveau médaille d'argent à l'IMO 2024 (28/42, énoncés formalisés à la main). <https://deepmind.google/discover/blog/ai-solves-imo-problems-at-silver-medal-level/> · IMO 2025 : niveau médaille d'or (35/42) en langage naturel, vérification humaine. <https://deepmind.google/discover/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/> · Agent Aletheia (Google DeepMind, janvier 2026), « Semi-Autonomous Mathematics Discovery with Gemini: A Case Study on the Erdős Problems » : 13 résultats positifs sur ~700 problèmes ouverts d'Erdős (4 solutions autonomes apparemment nouvelles — 2 complètes et 2 partielles — sur des problèmes restés ouverts surtout par obscurité plus que par difficulté, et 9 retrouvées dans la littérature), vérifiés en langage naturel par des experts — la formalisation ne résolvant ni l'interprétation des énoncés ni la nouveauté bibliographique. <https://arxiv.org/abs/2601.22401>

[17] Michael Polanyi (1966), *The Tacit Dimension*. « We can know more than we can tell » : le savoir tacite excède toujours ce qui peut être entièrement codifié par écrit.

[18] Chen et al. (Anthropic, mai 2025), « Reasoning Models Don't Always Say What They Think ». Sur des indices injectés en laboratoire et utilisés par le modèle, omission dans le raisonnement affiché d'environ 61 % (DeepSeek-R1) à 75 % (Claude 3.7 Sonnet) en moyenne, et de 71 % à 80 % sur les indices désalignés testés. <https://www.anthropic.com/research/reasoning-models-dont-say-think> · <https://arxiv.org/abs/2505.05410>

[19] Panickssery, Bowman & Feng (2024), « LLM Evaluators Recognize and Favor Their Own Generations », NeurIPS 2024. Corrélation entre la capacité d'un modèle à reconnaître ses propres sorties et sa tendance à les noter plus favorablement (effet étendu aux modèles d'une même famille). <https://arxiv.org/abs/2404.13076>

[20] Laban et al. (2026), « LLMs Get Lost in Multi-Turn Conversation », ICLR 2026 (préprint mai 2025). Baisse de performance moyenne de 39 % en consigne fragmentée multi-tours par rapport à une consigne complète en un seul tour. <https://arxiv.org/abs/2505.06120>

[21] Bean et al. (Oxford, février 2026), « Reliability of LLMs as medical assistants for the general public: a randomized preregistered study », *Nature Medicine* (essai randomisé pré-enregistré, N = 1 298, Royaume-Uni). Pathologie pertinente identifiée : 94,9 % par les modèles seuls sur cas rédigés par des médecins ; mentionnée dans 65,7 à 73,2 % des échanges avec des volontaires ; retenue dans moins de 34,5 % des réponses finales (scénarios écrits, hors conditions réelles de soins). <https://doi.org/10.1038/s41591-025-04074-y>

[22] Fernandes, Welsch et al. (février 2026), « AI makes you smarter, but none the wiser », *Computers in Human Behavior*, vol. 175 (N = 246 ; réplication N = 452). Questions de logique de type LSAT : moyenne réelle de 12,98/20 pour 16,50/20 estimée ; les participants se déclarant les plus familiers avec l'IA sont les moins bien calibrés. <https://doi.org/10.1016/j.chb.2025.108779>

[23] Daniel Kahneman & Gary Klein (2009), « Conditions for intuitive expertise: A failure to disagree », *American Psychologist* (synthèse de psychologie cognitive hors IA sur les conditions de validité du jugement intuitif). <https://doi.org/10.1037/a0016755>

[24] Daniel Selsam (chercheur chez OpenAI), déclaration du 14 septembre 2026, relayée sur X par Daniel Kokotajlo (auto-témoignage). <https://x.com/DKokotajlo/status/2099600298855829616>

[25] Allen Newell & Paul S. Rosenbloom (1981), « Mechanisms of skill acquisition and the law of practice », in J. R. Anderson (dir.), *Cognitive Skills and Their Acquisition*, Lawrence Erlbaum Associates. Formulation de la « loi de puissance de la pratique » (régularité empirique concave à rendements décroissants). <https://kilthub.cmu.edu/articles/journal_contribution/Mechanisms_of_skill_acquisition_and_the_law_of_practice/6607199>

[26] Robert A. Bjork (1994), concept des « difficultés désirables » · Soderstrom & Bjork (2015), « Learning versus performance: An integrative review », *Perspectives on Psychological Science* (distinction entre performance immédiate en entraînement et apprentissage durable). <https://doi.org/10.1177/1745691615569000>

[27] Slamecka & Graf (1978), effet de génération (meilleure rétention de ce qui est produit soi-même) : <https://doi.org/10.1037/0278-7393.4.6.592> · Roediger & Karpicke (2006), « Test-enhanced learning », *Psychological Science* (rappel à une semaine : 61 % après auto-test contre 40 % après relecture) : <https://doi.org/10.1111/j.1467-9280.2006.01693.x> · Dunlosky et al. (2013), « Improving students' learning with effective learning techniques », *Psychological Science in the Public Interest* (utilité élevée pour la récupération active, modérée pour l'auto-explication, faible pour la relecture et le résumé passif) : <https://doi.org/10.1177/1529100612453266>

[28] Rozenblit & Keil (2002), « The misunderstood limits of folk science: an illusion of explanatory depth », *Cognitive Science* (illusion de profondeur explicative : surestimation de ce que l'on sait réellement expliquer d'un mécanisme). <https://doi.org/10.1207/s15516709cog2605_1>

[29] Deslauriers, McCarty, Miller, Callaghan & Kestin (2019), « Measuring actual learning versus feeling of learning in response to being actively engaged in the classroom », *PNAS*. En pédagogie active, les étudiants apprennent davantage tout en ayant le sentiment d'apprendre moins. <https://doi.org/10.1073/pnas.1821936116>

[30] Bastani et al. (Wharton, 2025), « Generative AI without guardrails can harm learning: Evidence from high school mathematics », *PNAS*, vol. 122, n° 26. Essai randomisé terrain (N ≈ 1 000 lycéens en Turquie) : GPT en accès libre, +48 % en séance mais −17 % à l'examen sans IA ; GPT tuteur, +127 % en séance et aucun écart statistiquement significatif à l'examen. <https://www.pnas.org/doi/10.1073/pnas.2422633122>

[31] Doshi & Hauser (2024), « Generative AI enhances individual creativity but reduces the collective diversity of novel content », *Science Advances*, vol. 10, n° 28. Expérience contrôlée (N ≈ 300, récits courts) : gains individuels de nouveauté (+8,1 %) et d'utilité (+9,0 %) dans le groupe jusqu'à 5 idées IA, mais légère hausse de la similarité collective (+0,72 à +0,87 point sur 100 selon le protocole). <https://www.science.org/doi/10.1126/sciadv.adn5290>

[32] INSEE (juillet 2026), « Les technologies de l'information et de la communication dans les entreprises en 2025 », *Insee Première*, n° 2120. Champ : secteurs principalement marchands hors agriculture, finance et assurance. En 2025, 18 % des entreprises de 10 salariés ou plus utilisent au moins une technologie d'IA (15 % entre 10 et 49 salariés, 58 % à partir de 250) ; parmi les non-utilisatrices, 71 % n'en voient pas l'utilité. <https://www.insee.fr/fr/statistiques/9025878>

[33] Yotzov, Barrero, Bloom et al. (2026), « Firm Data on AI », NBER Working Paper n° 34836. Enquête déclarative (février 2026, ~6 000 dirigeants aux États-Unis, Royaume-Uni, Allemagne et Australie) : 89 % ne déclarent aucun effet de l'IA sur la productivité sur trois ans ; les dirigeants anticipent en moyenne +1,4 % sur les trois suivants (révision octobre 2026, ~9 000 dirigeants, 7 pays : +0,2 %/an déclaré). <https://www.nber.org/papers/w34836> · Humlum & Vestergaard (2025, révisé en mars 2026), « Large Language Models, Small Labor Market Effects » (titre révisé : « Still Waters, Rapid Currents »), NBER Working Paper n° 33777. Registres administratifs au Danemark (25 000 salariés, 7 000 établissements) : aucun effet mesurable sur les salaires ni les heures travaillées. <https://www.nber.org/papers/w33777>

[34] Challenger, Gray & Christmas, *Monthly Job Cuts Report* (décembre 2026, États-Unis, cumul janvier–novembre 2026). Suppressions de postes annoncées en baisse de 41 % (en partie par effet de base dans le secteur public), mais suppressions attribuées à l'IA en hausse de 160 % (~21 % du total). <https://www.challengergray.com/>

[35] Thomas H. Davenport & Laks Srinivasan (janvier 2026), « Companies Are Laying Off Workers Because of AI's Potential—Not Its Performance », *Harvard Business Review* (à partir d'une enquête mondiale de dirigeants menée en décembre 2025). <https://hbr.org/2026/01/companies-are-laying-off-workers-because-of-ais-potential-not-its-performance>

[36] *Bloomberg* (8 mai 2025), entretien avec Sebastian Siemiatkowski, PDG de Klarna, revenant sur le communiqué de février 2024 (charge revendiquée équivalente à 700 agents à temps plein) et la reprise des recrutements humains en modèle hybride. <https://www.bloomberg.com/news/articles/2025-05-08/klarna-turns-from-ai-to-real-person-customer-service>

[37] Bergeaud, Bertheau, Bunel, Degos & Palladino (8 octobre 2026), « IA générative : les premiers changements du marché du travail sur les jeunes », Banque de France, *Bloc-notes Éco*, n° 463, et HEC Paris LIFT, note 2026-02. Données administratives MMO de la Dares / DSN (novembre 2022–mars 2026, quintiles extrêmes d'exposition) : embauches en CDI des 21–29 ans à −28 % contre −8 % ; écarts aussi chez les 30–39 ans (18,6 points) et 40–49 ans (15,3 points), effacés après 50 ans (< 4 points) ; résultats croisés avec une enquête auprès d'environ 6 000 entreprises (~600 utilisatrices intensives). Banque de France : <https://www.banque-france.fr/fr/publications-et-statistiques/publications/ia-generative-les-premiers-changements-du-marche-du-travail-sur-les-jeunes> · HEC Paris LIFT : <https://heclift.github.io/website/files/papers/LIFT_PolicyPaper_2026-02.pdf>

[38] Conférence des grandes écoles (juin 2026), *34e enquête Insertion* (promotion 2025, écoles de management). Taux net d'emploi à moins de six mois : 74,5 % (contre 78,3 % un an plus tôt) ; parmi les diplômés en emploi en France, 83,9 % en CDI et 40 825 € brut annuel hors primes à temps complet. <https://www.cge.asso.fr/wp-content/uploads/2026/06/CP-CGE-Enquete-Insertion-2026_VF.pdf>

[39] Daron Acemoglu (2025), « The Simple Macroeconomics of AI », *Economic Policy* (version finale du NBER Working Paper n° 32487 ; prix Nobel d'économie 2024). Gain de productivité globale des facteurs estimé à 0,66 % au plus sur dix ans (< 0,53 % après ajustement pour les tâches difficiles à évaluer), soit ~0,05 à 0,07 % par an. <https://doi.org/10.1093/epolic/eiae042> · NBER : <https://www.nber.org/papers/w32487>

[40] Philippe Aghion & Simon Bunel (juin 2024), note pour la Federal Reserve Bank of San Francisco (modèle par tâches ; Philippe Aghion, prix Nobel d'économie 2025). Gain médian de productivité globale des facteurs estimé à +0,68 point par an (fourchette de 0,07 à 1,24, effet transitoire). <https://www.frbsf.org/wp-content/uploads/AI-and-Growth-Aghion-Bunel.pdf>

[41] France Travail, Observatoire du marché du travail (novembre 2026), « L'intelligence artificielle et les métiers à 5 ans : la vision des employeurs », *Éclairages et Synthèses*, n° 91 (plus de 16 000 établissements interrogés). Effet anticipé à cinq ans sur le métier principal : 59 % peu ou pas d'effet, 35 % gain de temps sur certaines tâches, 6 % concurrence avec l'humain. <https://www.francetravail.org/accueil/actualites/2026/l-impact-de-l-ia-a-5-ans-sur-les-metiers--la-vision-des-employeurs.html> · PDF : <https://www.francetravail.org/files/live/sites/peorg/files/documents/Statistiques-et-analyses/E%26S/es_91_ia_metiers_vision_employeurs.pdf>

[42] Niklas Gruhn (3 août 2026), « Don't be a meat proxy » (billet à l'origine de l'expression). <https://gruhn.me/blog/2026-08-03/>

[43] Agrawal, Gans & Goldfarb (2018 ; édition mise à jour et augmentée, 2022), *Prediction Machines: The Simple Economics of Artificial Intelligence*, Harvard Business Review Press. Thèse centrale : la chute du coût de la prédiction déplace la valeur vers ses compléments (jugement, cadrage, responsabilité). <https://hbr.org/product/prediction-machines-updated-and-expanded-the-simple-economics-of-artificial-intelligence/10598E-KND-ENG>

[44] RGPD, règlement (UE) 2016/679, art. 22 (droit de ne pas faire l'objet d'une décision fondée exclusivement sur un traitement automatisé produisant des effets juridiques ou significatifs, sous réserve des exceptions de l'art. 22, § 2) : <https://eur-lex.europa.eu/eli/reg/2016/679/oj> · CNIL, doctrine sur le recrutement : <https://www.cnil.fr/fr/le-recrutement> · Règlement européen sur l'IA (*AI Act*), règlement (UE) 2024/1689, annexe III (systèmes d'IA de recrutement classés à haut risque) : <https://eur-lex.europa.eu/eli/reg/2024/1689/oj> · Report de ces obligations au 2 décembre 2027 par le règlement (UE) 2026/1744 : <https://eur-lex.europa.eu/eli/reg/2026/1744/oj>

[45] Institute of Student Employers (2026), *Student Recruitment Survey 2026* (Royaume-Uni). En moyenne 141 candidatures par offre *graduate* ; 92 % des employeurs interrogés soupçonnent ou constatent des tricheries ou inconduites en sélection (dont l'usage non autorisé d'IA), et 64 % autorisent certains usages de l'IA. <https://ise.org.uk/>

[46] APEC (2025–2026), pratiques de recrutement des cadres. 41 % des entreprises recrutant des cadres évaluent les compétences comportementales par des tests ou mises en situation (+9 points depuis 2022). <https://corporate.apec.fr/home/actus-medias/toutes-nos-actualites/recrutement-de-cadres-les-pratiques-evoluent-a-l%27heure-de-l%27ia-sur-un-marche-moins-tendu.html>

[47] *Axios* (12 août 2025, d'après le *Wall Street Journal*) : retour d'entretiens en présentiel chez Google, Cisco et McKinsey. <https://www.axios.com/2025/08/12/in-person-job-interview-artificial-intelligence> · *The Irish Times* (14 janvier 2026) : pilote de McKinsey évaluant des candidats en direct avec son outil d'IA interne (« Lilli »). <https://www.irishtimes.com/business/2026/01/14/mckinsey-challenges-graduates-to-use-ai-chatbot-in-recruitment-overhaul/>
