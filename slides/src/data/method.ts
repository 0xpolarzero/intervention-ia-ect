// Operational four-stage method for working with an LLM without trusting it blindly.
// Strictly chronological: before opening the chat -> writing the prompt -> reading -> resetting.

export interface MethodBranch {
  label: string;
  body: string;
}

export interface MethodPromptMove {
  lead: string;
  body: string;
  example?: {
    avoid: string;
    better: string;
  };
}

export interface MethodActionRow {
  cue: string;
  note?: string;
  action: string;
}

export const METHOD_CONTENT = {
  title: 'Méthode de travail',
  intro: 'Un aide-mémoire en quatre étapes pour travailler avec un modèle sans lui faire confiance à l’aveugle.',

  step1: {
    num: '01',
    title: 'Avant d’ouvrir le chat',
    lead: 'Posez-vous une seule question avant d’écrire votre prompt\u00a0: comment allez-vous vérifier ce qui sort\u202f? La réponse détermine ce que vous pouvez lui confier.',
    branches: [
      {
        label: 'Vous pouvez vérifier',
        body: 'Vous avez votre cours, les documents de référence ou déjà assez de recul sur le sujet\u00a0: utilisez-le pour aller plus vite, structurer ou tester des pistes.',
      },
      {
        label: 'Vous ne pouvez pas encore vérifier',
        body: 'Vous n’avez pas de quoi distinguer le juste du plausible dans une réponse toute faite. Restez sur vos propres documents (en demandant le passage exact pour pouvoir contrôler), ou utilisez-le pour comprendre et vous tester (questions, mode tuteur, contre-exemples).',
      },
    ] satisfies MethodBranch[],
  },

  step2: {
    num: '02',
    title: 'Poser la demande',
    moves: [
      {
        lead: 'Donnez vos pièces, pas un rôle.',
        body: 'Écrire «\u00a0agis comme un professeur de droit\u00a0» ne rend pas le modèle plus fiable. Ce qui change vraiment la réponse, c’est de joindre vos propres documents (polycopié, arrêt, consigne, extrait de corrigé) et de préciser\u00a0: «\u00a0réponds uniquement à partir de ces fichiers en citant le passage exact\u00a0».',
      },
      {
        lead: 'Ne glissez pas votre conclusion dans la question.',
        body: 'Un modèle est entraîné à aller dans votre sens. Présentez les faits de manière neutre et demandez aussi ce qui pourrait invalider votre piste.',
        example: {
          avoid: '«\u00a0Est-ce que cet arrêt confirme que la clause est abusive\u202f?\u00a0»',
          better:
            '«\u00a0Voici les faits et l’arrêt. Quels arguments vont dans le sens d’une clause abusive, et lesquels vont contre\u202f? Cite les passages.\u00a0»',
        },
      },
      {
        lead: 'Faites-vous poser des questions si le cadre est flou.',
        body: 'Avant qu’il produise quoi que ce soit (un quiz de révision, une critique de votre brouillon, un mini-outil), demandez\u00a0: «\u00a0Avant de répondre, pose-moi autant de questions que nécessaire, jusqu’à ce que tout soit clair sur mon objectif, mes contraintes, ce que je veux éviter et les critères qui montreront que le résultat est valide.\u00a0» Ça fait sortir ce qui serait resté implicite, y compris la façon dont vous jugerez la réponse, avant qu’il parte dans le mauvais sens.',
      },
      {
        lead: 'Découpez et vérifiez qu’il ne répond pas de mémoire.',
        body: 'Sur une tâche complexe, découpez le travail en étapes distinctes (par exemple dans des conversations séparées) plutôt que de tout demander d’un bloc. Sur un fait précis ou récent (date, chiffre, arrêt, texte de loi), ne vous contentez pas d’une réponse générée de mémoire\u00a0: assurez-vous qu’il est allé chercher des sources que vous pouvez ouvrir, ou pointez-le directement vers celles à croiser.',
      },
    ] satisfies MethodPromptMove[],
  },

  step3: {
    num: '03',
    title: 'Relire et contrôler',
    colLeft: 'Ce qui doit faire douter',
    colRight: 'Quoi faire tout de suite',
    rows: [
      {
        cue: 'Un fait précis (date, arrêt, chiffre, définition) sans source',
        action:
          'Ne le reprenez pas tel quel\u00a0: demandez-lui de vérifier sur le web et de vous donner le lien exact avec le passage cité, puis cliquez pour contrôler.',
      },
      {
        cue: 'Il valide tout de suite votre hypothèse, ou change d’avis au premier «\u00a0tu es sûr\u202f?\u00a0»',
        action:
          'Ne tranchez pas sur cette réponse. Reposez la question de façon neutre dans une nouvelle conversation (en précisant de ne pas consulter vos échanges précédents) et demandez les arguments contraires.',
      },
      {
        cue: 'Il annonce «\u00a0tout est vérifié\u00a0» ou «\u00a0les références sont confirmées\u00a0»',
        action:
          'Ignorez la phrase. C’est une formule de clôture apprise à l’entraînement, pas une preuve\u00a0: demandez-lui au minimum de citer les passages exacts avec les liens, et ouvrez-les sur les points vraiment importants.',
      },
      {
        cue: 'La réponse s’allonge, part sur des sujets annexes ou retouche des passages non demandés',
        action:
          'Inutile d’essayer de trier le bon du hors sujet dans une réponse qui déborde\u00a0: arrêtez le fil et relancez dans une nouvelle conversation en précisant ce que vous ne voulez pas (étape\u00a004).',
      },
      {
        cue: 'Vous manquez encore de recul pour juger le fond',
        action:
          'Posez la même question dans deux ou trois conversations neuves (ou sur deux modèles différents). Si les réponses divergent, vous venez d’attraper une erreur aléatoire.',
      },
    ] satisfies MethodActionRow[],
    aiJudge:
      'Faire relire une réponse par une autre IA peut attraper une contradiction évidente, mais ne remplace pas une vérification\u00a0: les modèles partagent des angles morts et tendent à favoriser leurs propres sorties.',
  },

  step4: {
    num: '04',
    title: 'Quand la réponse est ratée',
    lead: 'Ne corrigez pas en boucle dans le même fil\u00a0: plus vous empilez de retouches sur un échange qui a mal démarré, plus les réponses se dégradent. Repérez ce qui a coincé, puis changez d’approche\u00a0:',
    colLeft: 'Ce qui se passe',
    colRight: 'Quoi changer',
    rows: [
      {
        cue: 'Hors niveau ou hors méthode',
        note: 'contexte ou critères manquants',
        action:
          'Ajoutez le cours, la méthode voulue ou un exemple du résultat souhaité au prompt initial, puis relancez dans un fil neuf.',
      },
      {
        cue: 'Il s’enferme sur une mauvaise piste ou divague',
        note: 'erreur au début du chat ou trop de bruit',
        action:
          'Fermez cette conversation\u00a0: ne gardez que les éléments directement utiles à votre question (sans l’historique ni les pages hors sujet) et relancez dans un nouveau chat.',
      },
      {
        cue: 'Source inventée, fait récent raté ou blocage sur le fond',
        note: 'réponse de mémoire ou limite du modèle',
        action:
          'Reformuler le prompt ne suffit pas\u00a0: donnez-lui directement la source, activez la recherche web, ou relancez avec un raisonnement plus élevé (par exemple Élevé, Étendu ou Max selon l’application) ou sur un autre service (ChatGPT, Claude, Gemini).',
      },
    ] satisfies MethodActionRow[],
    resetLead: 'Pour repartir propre\u00a0:',
    resetBody:
      'traitez le premier fil comme un brouillon jetable. Avant de le fermer, demandez «\u00a0réécris mon prompt de départ en intégrant tout ce qu’on vient de clarifier\u00a0», ajustez-le et lancez-le dans une conversation neuve.',
    resetWarnLead: 'Attention\u00a0:',
    resetWarnBody:
      'beaucoup d’applications (comme ChatGPT) autorisent désormais par défaut le modèle à consulter vos autres conversations. Pour un contexte vraiment vierge, utilisez un chat temporaire ou précisez-lui de ne pas tenir compte de vos échanges précédents.',
  },

  limitTitle: 'Ce que cette méthode n’attrape pas.',
  limitBody:
    'Ces réflexes repèrent bien les oublis, les contradictions et les erreurs aléatoires. Ils n’attrapent pas les erreurs systématiques qui sonnent juste, comme une distinction oubliée en économie ou une règle de droit déformée qui reviennent identiques d’un essai à l’autre. Sur celles-là, aucune technique de prompt ne remplace votre cours, le texte officiel ou l’expertise.',
};
