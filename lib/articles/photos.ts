/**
 * Photos d'en-tête des articles du blog (en plus des vignettes illustrées du catalogue).
 * Photos libres de droits pour un usage commercial, sans mention de source sur le site.
 * Choisies sans visage reconnaissable ni marque visible. Les pages de comparaison de marques (/vs/*, comparatif)
 * n'ont pas de photo : leur vignette montre les logos Rushh et concurrent.
 */
import type { ArticleCover } from "./types";

export interface ArticlePhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export const ARTICLE_PHOTOS: Record<string, ArticlePhoto> = {
  "/ressources/appels-manques-immobilier": { src: "/ressources/photos/appels-manques-immobilier.jpg", width: 1920, height: 1008,
    alt: "Téléphone de bureau posé sur un bureau dans un open space lumineux." },
  "/ressources/telesecretariat-humain-ou-ia": { src: "/ressources/photos/telesecretariat-humain-ou-ia.jpg", width: 1920, height: 1008,
    alt: "Comptoir d'accueil d'un bureau lumineux avec un téléphone de bureau et une plante." },
  "/ressources/qualification-appels-vendeurs-acquereurs": { src: "/ressources/photos/qualification-appels-vendeurs-acquereurs.jpg", width: 1920, height: 1008,
    alt: "Deux personnes examinent un formulaire à une table, avec un smartphone et une tablette posés à côté." },
  "/ressources/choisir-standard-telephonique-ia-immobilier": { src: "/ressources/photos/choisir-standard-telephonique-ia-immobilier.jpg", width: 1920, height: 1008,
    alt: "Ordinateur portable, carnet de notes, smartphone et tasse de café sur un bureau sombre." },
  "/ressources/prise-rendez-vous-ia-immobilier": { src: "/ressources/photos/prise-rendez-vous-ia-immobilier.jpg", width: 1920, height: 1008,
    alt: "Agenda ouvert sur un bureau, page mensuelle vierge." },
  "/ressources/cout-standard-telephonique-ia-immobilier": { src: "/ressources/photos/cout-standard-telephonique-ia-immobilier.jpg", width: 1920, height: 1008,
    alt: "Bureau en bois avec ordinateur portable, carnet, stylos et tasse de café." },
  "/ressources/permanence-telephonique-agence-immobiliere": { src: "/ressources/photos/permanence-telephonique-agence-immobiliere.jpg", width: 1920, height: 1008,
    alt: "Entrée lumineuse d'un bureau avec une horloge murale et un poste de travail." },
  "/ressources/appel-vendeur-estimation-immobiliere": { src: "/ressources/photos/appel-vendeur-estimation-immobiliere.jpg", width: 1920, height: 1008,
    alt: "Façade claire d'une maison de ville aux fenêtres encadrées de vert." },
  "/ressources/standard-telephonique-ia-apimo": { src: "/ressources/photos/standard-telephonique-ia-apimo.jpg", width: 1920, height: 1008,
    alt: "Ordinateur portable et tasse de café sur une table en bois." },
  "/ressources/standard-telephonique-ia-whise": { src: "/ressources/photos/standard-telephonique-ia-whise.jpg", width: 1920, height: 1008,
    alt: "Bureau près d'une fenêtre avec ordinateur portable et mug noir." },
  "/ressources/rentabilite-standard-telephonique-ia-agence-immobiliere": { src: "/ressources/photos/rentabilite-standard-telephonique-ia-agence-immobiliere.jpg", width: 1920, height: 1008,
    alt: "Ordinateur portable, bloc-notes, stylo et smartphone sur une table en bois." },
  "/ressources/renvoi-appel-ou-decroche-ia-immobilier": { src: "/ressources/photos/renvoi-appel-ou-decroche-ia-immobilier.jpg", width: 1920, height: 1008,
    alt: "Gros plan sur un téléphone de bureau IP à écran." },
  "/ressources/filtrer-demarchage-telephonique-agence-immobiliere": { src: "/ressources/photos/filtrer-demarchage-telephonique-agence-immobiliere.jpg", width: 1920, height: 1008,
    alt: "Cadenas fermé sur une porte métallique turquoise." },
  "/ressources/appels-agence-immobiliere-soir-week-end": { src: "/ressources/photos/appels-agence-immobiliere-soir-week-end.jpg", width: 1920, height: 1008,
    alt: "Immeubles aux toits de zinc éclairés par la lumière dorée de fin de journée." },
  "/ressources/qualifier-appels-locataires-bailleurs": { src: "/ressources/photos/qualifier-appels-locataires-bailleurs.jpg", width: 1920, height: 1008,
    alt: "Porte noire numérotée sur une façade bleue, encadrée de plantes en pots." },
  "/ressources/standard-syndic-appels-urgents": { src: "/ressources/photos/standard-syndic-appels-urgents.jpg", width: 1920, height: 1008,
    alt: "Balcons végétalisés d'un immeuble d'habitation moderne." },
  "/ressources/standard-ia-google-agenda-outlook-immobilier": { src: "/ressources/photos/standard-ia-google-agenda-outlook-immobilier.jpg", width: 1920, height: 1008,
    alt: "Agenda papier, smartphone et tablette affichant un calendrier de rendez-vous sur un bureau blanc." },
  "/ressources/standard-telephonique-ia-immobilier-rgpd": { src: "/ressources/photos/standard-telephonique-ia-immobilier-rgpd.jpg", width: 1920, height: 1008,
    alt: "Cadenas à code posé sur un clavier d'ordinateur, à côté de cartes." },
  "/ressources/repondeur-ou-standard-ia-agence-immobiliere": { src: "/ressources/photos/repondeur-ou-standard-ia-agence-immobiliere.jpg", width: 1920, height: 1008,
    alt: "Ancien téléphone de bureau blanc à cordon spiralé." },
  "/ressources/messages-repondeur-agence-immobiliere": { src: "/ressources/photos/messages-repondeur-agence-immobiliere.jpg", width: 1920, height: 1008,
    alt: "Téléphone à cadran noir posé sur une table reflétante." },
  "/ressources/rushh-standard-telephonique-ia-immobilier": { src: "/ressources/photos/rushh-marque-standard-3.jpg", width: 1920, height: 1008,
    alt: "Logo Rushh devant un immeuble haussmannien, avec la mention standard téléphonique des professionnels de l'immobilier : transaction, gestion locative, syndic, mandataires." },
  "/ressources/receptionniste-ia-agence-immobiliere": { src: "/ressources/photos/receptionniste-ia-agence-immobiliere.jpg", width: 1920, height: 1008,
    alt: "Bureau vitré lumineux avec plantes vertes et postes de travail." },
  "/ressources/automatiser-appels-entrants-agence-immobiliere": { src: "/ressources/photos/automatiser-appels-entrants-agence-immobiliere.jpg", width: 1920, height: 1008,
    alt: "Bureau vu du dessus avec ordinateur portable, smartphone, carnet et lunettes." },
  "/ressources/externalisation-appels-telephoniques-agence-immobiliere": { src: "/ressources/photos/externalisation-appels-telephoniques-agence-immobiliere.jpg", width: 1920, height: 1008,
    alt: "Salle de bureau lumineuse avec table blanche, fauteuils noirs et grandes baies vitrées." },
  "/ressources/secretaire-telephonique-ia-immobilier": { src: "/ressources/photos/secretaire-telephonique-ia-immobilier.jpg", width: 1920, height: 1008,
    alt: "Téléphone de bureau gris posé sur un bureau, à côté d'un pot à crayons." },
  "/ressources/script-accueil-telephonique-agence-immobiliere": { src: "/ressources/photos/script-accueil-telephonique-agence-immobiliere.jpg", width: 1920, height: 1008,
    alt: "Mains d'une personne écrivant avec un stylo sur une feuille de papier." },
  "/ressources/gerer-appels-pendant-visites-immobilieres": { src: "/ressources/photos/gerer-appels-pendant-visites-immobilieres.jpg", width: 1920, height: 1008,
    alt: "Main tenant un trousseau de clés dans l'entrée d'un appartement lumineux." },
  "/ressources/standard-telephonique-ia-mandataire-immobilier": { src: "/ressources/photos/standard-telephonique-ia-mandataire-immobilier.jpg", width: 1920, height: 1008,
    alt: "Main tenant un trousseau de clés devant un arrière-plan flou." },
  "/ressources/standard-telephonique-ia-multilingue-immobilier": { src: "/ressources/photos/standard-telephonique-ia-multilingue-immobilier.jpg", width: 1920, height: 1008,
    alt: "Globe terrestre posé sur un comptoir en bois, éclairé par une lumière chaude." },
  "/ressources/sms-confirmation-visite-immobiliere": { src: "/ressources/photos/sms-confirmation-visite-immobiliere.jpg", width: 1920, height: 1008,
    alt: "Mains tenant un smartphone, plan rapproché sur fond clair." },
  "/ressources/appels-annonces-seloger-portails-immobiliers": { src: "/ressources/photos/appels-annonces-seloger-portails-immobiliers.jpg", width: 1920, height: 1008,
    alt: "Immeuble haussmannien d'angle avec un lampadaire et des arbres." },
  "/ressources/agent-vocal-ia-immobilier": { src: "/ressources/photos/agent-vocal-ia-immobilier.jpg", width: 1920, height: 1008,
    alt: "Casque audio avec micro posé devant un ordinateur portable sur un bureau lumineux." },
  "/ressources/standard-telephonique-ia-sur-mesure-immobilier": { src: "/ressources/photos/standard-telephonique-ia-sur-mesure-immobilier.jpg", width: 1920, height: 1008,
    alt: "Maquette de maison au toit gris et aux volets rouges posée sur une table en bois, avec un trousseau de clés." },
  "/ressources/assistant-conversationnel-immobilier": { src: "/ressources/photos/assistant-conversationnel-immobilier.jpg", width: 1920, height: 1008,
    alt: "Mains tapant un message sur un smartphone tenu à l'horizontale." },
  "/ressources/ia-appels-vendeurs-immobilier": { src: "/ressources/photos/ia-appels-vendeurs-immobilier.jpg", width: 1920, height: 1008,
    alt: "Maison jaune pâle à toit de tuiles grises, entourée de verdure sous un ciel clair." },
  "/ressources/ia-appels-acquereurs-immobilier": { src: "/ressources/photos/ia-appels-acquereurs-immobilier.jpg", width: 1920, height: 1008,
    alt: "Salon lumineux d'un appartement avec canapé, fauteuil jaune et grande baie vitrée ouverte sur la ville." },
  "/ressources/standard-ia-petite-agence-sans-assistante": { src: "/ressources/photos/standard-ia-petite-agence-sans-assistante.jpg", width: 1920, height: 1008,
    alt: "Petit comptoir d'accueil sombre dans un bureau aux murs clairs, avec une lampe et un tableau." },
  "/ressources/test-agent-vocal-ia-immobilier": { src: "/ressources/photos/test-agent-vocal-ia-immobilier.jpg", width: 1920, height: 1008,
    alt: "Mains annotant au stylo une feuille de papier, plan rapproché." },
  "/ressources/ia-telephone-appels-locataires": { src: "/ressources/photos/ia-telephone-appels-locataires.jpg", width: 1920, height: 1008,
    alt: "Porte blanche d'un immeuble en pierre avec une boîte aux lettres, le numéro 59 et des plantes en fleurs." },
  "/ressources/ia-telephone-appels-bailleurs": { src: "/ressources/photos/ia-telephone-appels-bailleurs.jpg", width: 1920, height: 1008,
    alt: "Clé tenue à la main au-dessus d'une rangée de petites maquettes de maisons." },
  "/ressources/ia-candidats-location-immobiliere": { src: "/ressources/photos/ia-candidats-location-immobiliere.jpg", width: 1920, height: 1008,
    alt: "Porte d'entrée jaune d'une maison à bardage clair, avec rampe noire et sonnette." },
  "/ressources/agent-vocal-ia-appels-coproprietaires": { src: "/ressources/photos/agent-vocal-ia-appels-coproprietaires.jpg", width: 1920, height: 1008,
    alt: "Immeuble haussmannien en pierre de taille aux balcons filants, vu à travers les branches d'un arbre." },
  "/ressources/standard-ia-conserver-numero-immobilier": { src: "/ressources/photos/standard-ia-conserver-numero-immobilier.jpg", width: 1920, height: 1008,
    alt: "Téléphone de bureau beige à clavier numérique et combiné posé sur son socle." },
  "/ressources/voix-ia-naturelle-agence-immobiliere": { src: "/ressources/photos/voix-ia-naturelle-agence-immobiliere.jpg", width: 1920, height: 1008,
    alt: "Casque audio posé sur un bureau, à côté d'une souris et d'un coffret en bois." },
  "/ressources/appels-simultanes-annonce-immobiliere": { src: "/ressources/photos/appels-simultanes-annonce-immobiliere.jpg", width: 1920, height: 1008,
    alt: "Mains tenant un smartphone devant un poste de travail flou en arrière-plan." },
  "/ressources/pige-telephonique-interdite-mandats-appels-entrants": { src: "/ressources/photos/pige-telephonique-interdite-mandats-appels-entrants.jpg", width: 1920, height: 1008,
    alt: "Entrée lumineuse d'un logement avec porte blanche vitrée, escalier en bois et miroir rond." },
  "/ressources/rappeler-prospect-apres-appel-agence-immobiliere": { src: "/ressources/photos/rappeler-prospect-apres-appel-agence-immobiliere.jpg", width: 1920, height: 1008,
    alt: "Carnet ouvert, stylo et smartphone posés sur une table en bois éclairée par le soleil." },
  "/ressources/annoncer-ia-telephone-agence-immobiliere": { src: "/ressources/photos/annoncer-ia-telephone-agence-immobiliere.jpg", width: 1920, height: 1008,
    alt: "Microphone argenté d'inspiration ancienne sur un fond violet doux." },
};

/**
 * Image principale d'un article, partout où il est présenté (catalogue du blog, accueil, partage) :
 * sa photo lorsqu'il en a une, sinon sa vignette (pages de comparaison : logos Rushh et concurrent).
 */
export function primaryImage(a: { path: string; cover?: ArticleCover }): ArticleCover {
  const ph = ARTICLE_PHOTOS[a.path];
  if (ph) return { src: ph.src, width: ph.width, height: ph.height, alt: ph.alt };
  return a.cover!;
}
