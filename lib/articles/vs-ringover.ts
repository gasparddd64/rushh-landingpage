import type { Article } from "./types";
import { demoSection, p, section, statement, ul } from "./blocks";

export const vsRingover: Article = {
  path: "/vs/ringover",
  bare: true,
  category: "comparatifs",
  cover: {
    src: "/ressources/vs-ringover-logos-v2.png",
    width: 1600,
    height: 840,
    alt: "Illustration : les logos de Rushh et de Ringover face à face, pour comparer deux réponses téléphoniques par IA pour les agences immobilières.",
  },
  title: "Rushh ou Ringover (Airo) : comparer pour une agence immobilière",
  description:
    "Airo de Ringover ou Rushh pour les appels d'une agence immobilière : rendez-vous, logiciel métier, transferts et réglages à comparer.",
  shortTitle: "Rushh ou Ringover : que choisir ?",
  summary: "Airo dans une plateforme de téléphonie, ou un standard IA dédié à l'immobilier : quoi vérifier.",
  h1: "Rushh ou Ringover Airo : quel agent vocal IA pour une agence immobilière ?",
  answer:
    "Ringover ajoute l'agent Airo à sa plateforme de téléphonie pour les entreprises ; Rushh est un standard IA dédié à l'immobilier, préparé et ajusté par son équipe.",
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  intro: [
    p("Ringover est une plateforme de téléphonie très utilisée par les équipes commerciales. Avec Airo, elle propose aussi un agent conversationnel qui décroche les appels."),
    p("Pour une agence immobilière, la comparaison porte sur le métier : les bonnes questions, le bon négociateur et le bon logiciel."),
  ],
  sections: [
    section(
      "question",
      "Ce que Ringover met en avant",
      p(
        "D'après [sa page sur Airo](https://www.ringover.fr/agent-vocal-ia), consultée le 22 décembre 2026, l'agent répond à toute heure, qualifie les prospects, planifie des rendez-vous, met à jour le CRM et passe la main à l'équipe avec le contexte de la conversation.",
      ),
      p(
        "La page présente aussi les appels sortants, l'envoi de SMS et d'e-mails de suivi, les réponses sur WhatsApp, plusieurs langues dont le français et plus de 100 intégrations, parmi lesquelles HubSpot, Salesforce et Zoho.",
      ),
    ),
    section(
      "criteres",
      "Les points à comparer",
      ul([
        "Métier : l'agent distingue-t-il un vendeur, un acquéreur, un locataire et un bailleur ?",
        "Rendez-vous : le créneau est-il réservé dans l'agenda du négociateur ou noté pour confirmation ?",
        "Logiciel métier : votre logiciel immobilier est-il relié, et que peut-on y lire ou y écrire ?",
        "Réglages : qui les fait au départ, puis à chaque changement dans l'agence ?",
        "Périmètre : avez-vous besoin d'une plateforme de téléphonie complète, ou d'abord que les appels soient pris ?",
      ]),
      statement("Testez les deux services avec vos propres appels, par exemple une estimation, une visite et une panne en gestion locative."),
    ),
    section(
      "exemple",
      "Exemple : une demande d'estimation le samedi",
      p(
        "Un propriétaire appelle le samedi après-midi pour faire estimer sa maison. L'agence veut l'adresse, le type de bien, le projet et le délai, puis un rendez-vous avec le négociateur du secteur, sans prix annoncé au téléphone.",
      ),
      p(
        "Demandez à chaque prestataire comment cette règle est écrite, comment elle est testée et ce qui se passe si le négociateur n'a aucun créneau libre.",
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
        "Les demandes sont organisées dans la plateforme métier Rushh, avec coordonnées, résumé et statut. Voir [l'offre Rushh](/offre) et le [comparatif des standards IA](/comparatif/standards-telephoniques-ia-immobilier). D'autres comparaisons : [Aircall](/vs/aircall), [Allo](/vs/allo), [AirAgent](/vs/airagent).",
      ),
    ),
    demoSection(
      "Comparez avec un appel d'agence",
      "Découvrez comment Rushh prend en charge les appels de votre agence.",
    ),
  ],
  sources: [
    {
      label: "Ringover : page de l'agent vocal Airo",
      url: "https://www.ringover.fr/agent-vocal-ia",
      usedFor: "Appels, qualification, rendez-vous, suivi, langues et intégrations. Consultée le 22 décembre 2026.",
    },
  ],
  sourcesNote: "",
  related: [],
  cta: { title: "Comparez avec un appel d'agence", text: "", links: [] },
};
