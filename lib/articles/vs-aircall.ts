import type { Article } from "./types";
import { demoSection, p, section, statement, ul } from "./blocks";

export const vsAircall: Article = {
  path: "/vs/aircall",
  bare: true,
  category: "comparatifs",
  cover: {
    src: "/ressources/vs-aircall-logos-v2.png",
    width: 1600,
    height: 840,
    alt: "Illustration : les logos de Rushh et d'Aircall face à face, pour comparer deux réponses téléphoniques par IA pour les agences immobilières.",
  },
  title: "Rushh ou Aircall : comparer pour une agence immobilière",
  description:
    "Agent vocal IA d'Aircall ou Rushh pour les appels d'une agence immobilière : réglages, rendez-vous, transferts et suivi à comparer.",
  shortTitle: "Rushh ou Aircall : que choisir ?",
  summary: "Un agent à régler dans un outil de téléphonie, ou un parcours immobilier préparé pour vous.",
  h1: "Rushh ou Aircall : quel agent vocal IA pour une agence immobilière ?",
  answer:
    "Aircall propose un agent vocal IA que l'entreprise peut créer et régler elle-même ; Rushh conçoit et ajuste le parcours pour les professionnels de l'immobilier.",
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  intro: [
    p("Aircall est un nom connu de la téléphonie d'entreprise. Son agent vocal IA peut décrocher les appels, y compris pour une agence immobilière."),
    p("La question utile n'est pas seulement ce que l'outil sait faire, mais qui le prépare pour vos acquéreurs, vos vendeurs et vos locataires."),
  ],
  sections: [
    section(
      "question",
      "Ce qu'Aircall met en avant",
      p(
        "D'après [son centre d'aide](https://support.aircall.io/fr-fr/articles/25979264664221), consulté le 22 décembre 2026, l'AI Voice Agent répond aux questions fréquentes, recueille les informations des appelants, assure une permanence à toute heure et transfère l'appel à l'équipe avec son contexte. Il parle français.",
      ),
      p(
        "[La page produit](https://aircall.io/products/ai/voice-agent/), consultée le 22 décembre 2026, ajoute la prise de rendez-vous, les appels sortants, les SMS, WhatsApp et des connexions à des outils comme HubSpot, Salesforce ou Calendly. Aircall indique que l'agent peut être déployé en autonomie ou avec l'aide de ses ingénieurs.",
      ),
    ),
    section(
      "criteres",
      "Les points à comparer",
      ul([
        "Scénarios : qui écrit les questions à poser à un acquéreur, à un vendeur et à un locataire ?",
        "Logiciel métier : votre logiciel immobilier fait-il partie des connexions prévues ?",
        "Téléphonie : utilisez-vous déjà Aircall, ou faudrait-il ajouter un outil ?",
        "Tests : qui écoute les premiers appels et corrige les réponses ?",
        "Suivi : qui modifie les règles quand un négociateur change de secteur ?",
      ]),
      statement("Une agence déjà équipée d'Aircall a intérêt à essayer son agent. Une agence qui ne veut rien régler elle-même regardera d'abord qui fait le travail."),
    ),
    section(
      "exemple",
      "Exemple : un appel sur une annonce",
      p(
        "Un acquéreur appelle au sujet d'un appartement pendant que le négociateur fait une visite. L'agence veut connaître la référence du bien, le financement et les disponibilités, puis proposer un créneau.",
      ),
      p(
        "Avec chaque service, demandez qui construit ce déroulé, qui le teste avec vos annonces et ce que le négociateur reçoit après l'appel.",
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
        "Voir [l'offre Rushh](/offre) et le [comparatif des standards IA](/comparatif/standards-telephoniques-ia-immobilier). D'autres comparaisons : [Ringover](/vs/ringover), [Allo](/vs/allo), [Fonio](/vs/fonio), [Joe AI](/vs/joe-ai).",
      ),
    ),
    demoSection(
      "Écoutez un parcours pensé pour l'immobilier",
      "Découvrez comment Rushh prend en charge les appels de votre agence.",
    ),
  ],
  sources: [
    {
      label: "Aircall : présentation de l'AI Voice Agent",
      url: "https://support.aircall.io/fr-fr/articles/25979264664221",
      usedFor: "Appels entrants, informations recueillies, transferts, permanence et français. Consulté le 22 décembre 2026.",
    },
    {
      label: "Aircall : page produit AI Voice Agent",
      url: "https://aircall.io/products/ai/voice-agent/",
      usedFor: "Rendez-vous, appels sortants, SMS, WhatsApp, connexions et modes de déploiement. Consultée le 22 décembre 2026.",
    },
  ],
  sourcesNote: "",
  related: [],
  cta: { title: "Écoutez un parcours pensé pour l'immobilier", text: "", links: [] },
};
