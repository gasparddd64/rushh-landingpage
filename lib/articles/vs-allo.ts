import type { Article } from "./types";
import { demoSection, p, section, statement, ul } from "./blocks";

export const vsAllo: Article = {
  path: "/vs/allo",
  bare: true,
  category: "comparatifs",
  cover: {
    src: "/ressources/vs-allo-logos-v2.png",
    width: 1600,
    height: 840,
    alt: "Illustration : les logos de Rushh et d'Allo face à face, pour comparer deux réponses aux appels pour les agents et les agences immobilières.",
  },
  title: "Rushh ou Allo : comparer pour une agence immobilière",
  description:
    "Allo ou Rushh pour les appels immobiliers : numéro, rendez-vous, SMS, suivi et réglages, les points à comparer avant de choisir.",
  shortTitle: "Rushh ou Allo : que choisir ?",
  summary: "Une application de téléphonie avec IA, ou un standard préparé pour l'agence : les différences.",
  h1: "Rushh ou Allo : quelle réponse aux appels pour une agence immobilière ?",
  answer:
    "Allo est un service de téléphonie avec une réception IA, présenté pour les agents immobiliers ; Rushh est un standard IA immobilier préparé et ajusté par son équipe.",
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  intro: [
    p("Allo s'est fait connaître avec une application de téléphonie professionnelle qui sait aussi décrocher grâce à l'IA. Une page est consacrée à l'immobilier."),
    p("Le choix dépend surtout de votre organisation : un agent qui gère sa propre ligne n'a pas les mêmes besoins qu'une agence avec plusieurs services."),
  ],
  sections: [
    section(
      "question",
      "Ce qu'Allo met en avant",
      p(
        "D'après [sa page immobilier](https://www.withallo.com/fr/industries/immobilier), consultée le 22 décembre 2026, Allo répond à toute heure, qualifie l'acheteur ou le vendeur, planifie les visites et synchronise les demandes avec l'agenda et le CRM.",
      ),
      p(
        "La page décrit aussi un SMS immédiat après un appel manqué, l'acheminement vers le bon agent, des appels enregistrés et résumés, et une même ligne sur le bureau, le mobile et en voiture. Elle indique que l'on peut porter son numéro vers Allo ou démarrer avec un nouveau.",
      ),
    ),
    section(
      "criteres",
      "Les points à comparer",
      ul([
        "Numéro : voulez-vous le transférer vers un nouveau service, ou [le garder chez votre opérateur](/ressources/standard-ia-conserver-numero-immobilier) ?",
        "Organisation : la ligne sert-elle une personne, ou la vente, la location et la gestion ?",
        "Appels manqués : un SMS suffit-il, ou voulez-vous que la demande soit traitée pendant l'appel ?",
        "Enregistrement : comment les appelants sont-ils informés ?",
        "Réglages : qui les écrit, les teste et les corrige ?",
      ]),
      statement("Posez les mêmes questions aux deux services, avec un appel pendant une visite et un appel après la fermeture."),
    ),
    section(
      "exemple",
      "Exemple : deux appels pendant une visite",
      p(
        "Un négociateur fait visiter un bien. Un acquéreur appelle pour une annonce, puis un locataire pour une chaudière en panne. Les deux demandes ne doivent ni suivre les mêmes questions ni arriver à la même personne.",
      ),
      p(
        "Demandez comment chaque service reconnaît le motif, qui est prévenu et ce qui arrive quand l'urgence ne peut pas attendre.",
      ),
    ),
    section(
      "rushh",
      "Ce que Rushh apporte",
      p("Rushh est un standard téléphonique alimenté par intelligence artificielle, spécialisé dans l'immobilier."),
      p(
        "Notre équipe prend en charge la conception, la configuration, les connexions, les tests, l'installation, la maintenance et les ajustements. Rushh est centré sur les appels entrants : il peut prendre un rendez-vous sur un agenda connecté, transférer un appel en direct vers un collaborateur, envoyer des SMS et des e-mails automatiques selon les scénarios, et se connecter à des [logiciels immobiliers](/integrations) via leur API, selon les autorisations.",
      ),
      p(
        "Voir [l'offre Rushh](/offre) et le [comparatif des standards IA](/comparatif/standards-telephoniques-ia-immobilier). D'autres comparaisons : [Aircall](/vs/aircall), [Ringover](/vs/ringover), [Tala](/vs/tala).",
      ),
    ),
    demoSection(
      "Voyez la différence sur vos appels",
      "Découvrez comment Rushh prend en charge les appels de votre agence.",
    ),
  ],
  sources: [
    {
      label: "Allo : page immobilier",
      url: "https://www.withallo.com/fr/industries/immobilier",
      usedFor: "Réception IA, visites, SMS, acheminement, enregistrement, résumés et numéro. Consultée le 22 décembre 2026.",
    },
  ],
  sourcesNote: "",
  related: [],
  cta: { title: "Voyez la différence sur vos appels", text: "", links: [] },
};
