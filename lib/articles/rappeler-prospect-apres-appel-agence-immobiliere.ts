import type { Article } from "./types";
import { demoSection, example, ol, p, section, statement, ul } from "./blocks";

export const rappelerProspect: Article = {
  path: "/ressources/rappeler-prospect-apres-appel-agence-immobiliere",
  bare: true,
  category: "guides",
  title: "Rappeler un prospect en agence : ce qui est permis",
  description:
    "Une personne a appelé votre agence : pouvez-vous la rappeler ? Demande explicite, délai de 5 jours ouvrables, preuve à garder : les repères.",
  shortTitle: "Rappeler un prospect : ce qui est permis",
  summary: "Demande explicite, délai et trace à garder : rappeler sans tomber dans le démarchage interdit.",
  h1: "Une agence immobilière peut-elle rappeler une personne qui l'a appelée ?",
  answer:
    "Oui, pour répondre à sa demande explicite : la répression des fraudes indique un cadre de 5 jours ouvrables. Ce rappel ne vaut pas accord pour démarcher ensuite.",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  intro: [
    p("Depuis le 11 août 2026, le démarchage d'un particulier demande son accord préalable. Beaucoup d'agences se demandent alors si elles peuvent encore rappeler."),
    p("La réponse dépend de ce que la personne a demandé, et de ce que vous lui dites au rappel."),
  ],
  sections: [
    section(
      "regle",
      "Le repère à retenir",
      p("La répression des fraudes (DGCCRF) précise qu'un professionnel peut contacter une personne qui a fait une demande explicite, par exemple une demande de devis, dans les 5 jours ouvrables."),
      ul([
        "Le rappel porte sur ce qu'elle a demandé, pas sur une autre offre.",
        "Il intervient vite, sans dépasser ce délai.",
        "Pour la recontacter plus tard à des fins commerciales, il faut un accord séparé et prouvable.",
        "Les appels liés à un contrat en cours et à son objet restent possibles.",
      ]),
      statement("Une demande d'information n'est pas un accord pour être sollicité pendant des mois."),
      p("En cas de doute sur une situation précise, demandez un avis juridique."),
    ),
    section(
      "methode",
      "Une méthode simple pour chaque appel",
      ol([
        "Noter le motif avec les mots de l'appelant et le bien concerné.",
        "Confirmer qu'il souhaite être rappelé, à quel numéro et à quel moment.",
        "Garder la date, l'heure et la demande.",
        "Rappeler dans le délai, sur ce sujet uniquement.",
        "Si vous voulez lui envoyer d'autres propositions, lui demander clairement son accord et le conserver.",
      ]),
    ),
    section(
      "exemple",
      "Exemple : une demande d'estimation",
      example(
        "Un lundi, une propriétaire appelle pour une estimation et demande à être rappelée le lendemain. L'agence la rappelle le mardi au sujet de cette estimation. Trois mois plus tard, pour lui présenter un autre service, elle n'appelle que si un accord distinct a été recueilli.",
      ),
      p("Pour bien préparer ce premier échange, voir [qualifier un appel vendeur ou acquéreur](/ressources/qualification-appels-vendeurs-acquereurs) et [pige interdite : miser sur les appels entrants](/ressources/pige-telephonique-interdite-mandats-appels-entrants)."),
    ),
    section(
      "rushh",
      "Ce que Rushh apporte",
      p("Rushh est un standard téléphonique alimenté par intelligence artificielle, spécialisé dans l'immobilier."),
      p("Il répond aux appels entrants et consigne chaque demande dans sa plateforme métier, avec les coordonnées, le résumé et le statut. Les questions posées, dont le souhait d'être rappelé, se définissent avec votre agence. La conformité de vos rappels reste de votre responsabilité. Voir [l'offre Rushh](/offre)."),
    ),
    demoSection("Gardez une trace claire de chaque demande", "Découvrez comment Rushh note et classe les appels de votre agence."),
  ],
  sources: [
    {
      label: "DGCCRF : le démarchage téléphonique interdit sans consentement",
      url: "https://www.economie.gouv.fr/dgccrf/actualites-dgccrf/le-demarchage-telephonique-desormais-interdit-si-vous-ny-avez-pas-consenti",
      usedFor: "Demande explicite et cadre de 5 jours ouvrables, contrat en cours, consentement préalable.",
    },
    {
      label: "DGCCRF : les règles du démarchage téléphonique pour les entreprises",
      url: "https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/les-regles-du-demarchage-telephonique-simposant-aux-entreprises",
      usedFor: "Qualités du consentement et conservation de la preuve.",
    },
  ],
  sourcesNote: "",
  related: [],
  cta: { title: "Gardez une trace claire de chaque demande", text: "", links: [] },
};
