import type { Article } from "./types";
import { demoSection, example, ol, p, section, statement, ul } from "./blocks";

export const pigeInterdite: Article = {
  path: "/ressources/pige-telephonique-interdite-mandats-appels-entrants",
  bare: true,
  category: "guides",
  title: "Pige immobilière interdite : trouver des mandats autrement",
  description:
    "Depuis le 11 août 2026, démarcher un particulier sans son accord est interdit. Comment une agence peut miser sur les appels entrants pour ses mandats.",
  shortTitle: "Pige interdite : miser sur les appels entrants",
  summary: "Sans accord préalable, plus de démarchage : comment ne perdre aucun propriétaire qui vous appelle.",
  h1: "Pige téléphonique interdite : comment obtenir des mandats avec les appels entrants ?",
  answer:
    "Depuis le 11 août 2026, une agence ne peut plus démarcher par téléphone un particulier sans son accord préalable ; les appels que les propriétaires passent d'eux-mêmes deviennent d'autant plus précieux.",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  intro: [
    p("Appeler un propriétaire relevé sur une annonce a longtemps fait partie du quotidien. Depuis le 11 août 2026, c'est terminé sans son accord préalable."),
    p("Reste une source de mandats que la règle ne ferme pas : les propriétaires qui vous appellent eux-mêmes. Encore faut-il leur répondre."),
  ],
  sections: [
    section(
      "regle",
      "Ce qui a changé le 11 août 2026",
      ul([
        "Démarcher un particulier par téléphone sans son accord préalable est interdit.",
        "Il n'est pas possible d'appeler quelqu'un pour lui demander cet accord.",
        "L'accord doit être libre, précis, donné par un geste clair et retirable à tout moment. Il vaut un an au maximum.",
        "C'est au professionnel de prouver qu'il l'a obtenu, et de garder cette preuve au moins trois ans.",
      ]),
      p("Des exceptions existent, notamment pour un contrat en cours. Pour les appels liés à une demande, voir [quand rappeler une personne qui vous a appelé](/ressources/rappeler-prospect-apres-appel-agence-immobiliere)."),
      statement("Une annonce publiée par un propriétaire n'est pas, à elle seule, un accord pour être démarché."),
    ),
    section(
      "methode",
      "Faire venir et ne rien laisser passer",
      ol([
        "Répondre à chaque appel, y compris le soir, le week-end et pendant les visites.",
        "Reconnaître tôt un propriétaire : il parle d'un bien, d'un prix ou d'un projet de vente.",
        "Proposer sans attendre un rendez-vous d'estimation.",
        "Noter comment il vous a connu : vitrine, recommandation, fiche en ligne, ancien client.",
        "Si vous souhaitez le recontacter plus tard pour autre chose, recueillir un accord clair et le conserver.",
      ]),
      p("Le détail de la conversation est dans le guide [transformer un appel vendeur en estimation](/ressources/appel-vendeur-estimation-immobiliere)."),
    ),
    section(
      "exemple",
      "Exemple : un propriétaire appelle un samedi",
      example(
        "Un samedi à 18 h, un propriétaire appelle au sujet de sa maison : il réfléchit à vendre. L'appel est pris, son projet et l'adresse du bien sont notés et un rendez-vous d'estimation lui est proposé. Sans réponse, il aurait sans doute essayé une autre agence.",
      ),
    ),
    section(
      "rushh",
      "Ce que Rushh apporte",
      p("Rushh est un standard téléphonique alimenté par intelligence artificielle, spécialisé dans l'immobilier."),
      p("Il répond aux appels entrants 24 h/24, qualifie la demande, peut proposer un rendez-vous et la classe dans sa plateforme métier avec les coordonnées et un résumé. Il ne fait pas de prospection à votre place. Voir [l'offre Rushh](/offre) et [le tri du démarchage reçu par l'agence](/ressources/filtrer-demarchage-telephonique-agence-immobiliere)."),
    ),
    demoSection("Ne perdez plus un propriétaire qui vous appelle", "Écoutez comment Rushh prend en charge l'appel d'un vendeur."),
  ],
  sources: [
    {
      label: "DGCCRF : le démarchage téléphonique interdit sans consentement",
      url: "https://www.economie.gouv.fr/dgccrf/actualites-dgccrf/le-demarchage-telephonique-desormais-interdit-si-vous-ny-avez-pas-consenti",
      usedFor: "Interdiction à partir du 11 août 2026, forme et durée de l'accord, exceptions, conservation de la preuve.",
    },
    {
      label: "DGCCRF : les règles du démarchage téléphonique pour les entreprises",
      url: "https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/les-regles-du-demarchage-telephonique-simposant-aux-entreprises",
      usedFor: "Principe du consentement préalable et obligations du professionnel.",
    },
  ],
  sourcesNote: "",
  related: [],
  cta: { title: "Ne perdez plus un propriétaire qui vous appelle", text: "", links: [] },
};
