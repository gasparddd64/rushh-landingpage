import type { Article } from "./types";
import { demoSection, example, ol, p, section, statement, ul } from "./blocks";

export const annoncerIa: Article = {
  path: "/ressources/annoncer-ia-telephone-agence-immobiliere",
  bare: true,
  category: "guides",
  title: "Agent vocal IA : faut-il prévenir l'appelant en agence ?",
  description:
    "Depuis le 2 août 2026, l'AI Act prévoit d'informer la personne qu'elle parle à une IA. Ce que cela change pour l'accueil téléphonique d'une agence.",
  shortTitle: "Faut-il dire à l'appelant que c'est une IA ?",
  summary: "Ce que prévoit le règlement européen et comment l'annoncer sans faire fuir l'appelant.",
  h1: "Agent vocal IA : faut-il prévenir l'appelant qu'il parle à une intelligence artificielle ?",
  answer:
    "Oui : depuis le 2 août 2026, le règlement européen sur l'IA prévoit que la personne soit informée, au plus tard au début de l'échange, sauf si c'est évident. Au téléphone, mieux vaut le dire dès la première phrase.",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  intro: [
    p("Les voix de synthèse sont devenues très naturelles. Un propriétaire ou un locataire ne devine pas toujours qu'il parle à une machine."),
    p("Le règlement européen sur l'IA répond à cette situation, et l'annoncer peut se faire en une phrase."),
  ],
  sections: [
    section(
      "regle",
      "Ce que prévoit l'article 50",
      ul([
        "Les fournisseurs de systèmes qui dialoguent avec des personnes doivent les concevoir pour qu'elles sachent qu'elles parlent à une IA.",
        "L'exception vise les cas où c'est évident pour une personne raisonnablement attentive.",
        "L'information doit être claire et donnée au plus tard lors de la première interaction.",
        "Ces règles s'appliquent depuis le 2 août 2026.",
      ]),
      p("L'obligation vise d'abord le fournisseur de la solution. Votre agence reste concernée par l'information sur les données personnelles : voir [standard IA et RGPD](/ressources/standard-telephonique-ia-immobilier-rgpd)."),
      statement("Compter sur le fait que l'appelant « s'en doutera » est un pari inutile."),
    ),
    section(
      "methode",
      "Bien l'annoncer au téléphone",
      ol([
        "Le dire dès l'accueil, avec le nom de l'agence.",
        "Employer des mots simples : « assistant vocal avec intelligence artificielle ».",
        "Enchaîner aussitôt sur la demande, pour que l'appelant comprenne ce qu'il y gagne.",
        "Prévoir ce qui se passe s'il veut parler à une personne.",
      ]),
      p("Une annonce claire va de pair avec une [voix naturelle qui ne fait pas raccrocher](/ressources/voix-ia-naturelle-agence-immobiliere)."),
    ),
    section(
      "exemple",
      "Exemple de phrase d'accueil",
      example(
        "« Bonjour, agence du Parc. Je suis l'assistant vocal de l'agence, une intelligence artificielle. Je peux noter votre demande ou vous proposer un rendez-vous. Vous appelez pour quel bien ? »",
      ),
    ),
    section(
      "rushh",
      "Comment Rushh prépare cet accueil",
      p("Rushh est un standard téléphonique alimenté par intelligence artificielle, spécialisé dans l'immobilier."),
      p("La phrase d'accueil est définie avec votre agence, avec l'annonce de l'IA dès le début de l'appel, ainsi que les règles de transmission vers votre équipe. Voir [l'offre Rushh](/offre)."),
    ),
    demoSection("Écoutez un accueil clair", "Découvrez comment Rushh accueille un appel et dit qui répond."),
  ],
  sources: [
    {
      label: "Commission européenne, AI Act Service Desk : article 50",
      url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50",
      usedFor: "Paragraphes 1 et 5 : information de la personne, exception d'évidence, moment de l'information.",
    },
    {
      label: "Commission européenne : cadre réglementaire de l'IA",
      url: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
      usedFor: "Application des règles de transparence à partir d'août 2026.",
    },
  ],
  sourcesNote: "",
  related: [],
  cta: { title: "Écoutez un accueil clair", text: "", links: [] },
};
