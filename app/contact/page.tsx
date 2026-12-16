import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import Link from "next/link";
import { FooterSection } from "@/components/sections/FooterSection";
import { Nav } from "@/components/sections/Nav";
import { DemoCTA } from "@/components/ui/demo-cta";

const baseMetadata: Metadata = {
  title: "Contact Rushh immo | Standard téléphonique IA pour l'immobilier",
  description:
    "Contactez l'équipe Rushh pour une démonstration du Standard téléphonique IA, ou pour toute question sur un déploiement en cours.",
  alternates: {
    canonical: "https://www.rushh.fr/contact",
  },
};

export const metadata: Metadata = withSocial(baseMetadata, "/contact");

export default function ContactPage() {
  return (
    <main id="contenu" className="cgv-page">
      <Nav />

      <div className="wrap">
        <div className="cgv-hero">
          <span className="section-eyebrow">Contact</span>
          <h1 className="cgv-h1">
            Contacter <em>Rushh immo</em>
          </h1>
        </div>

        <div className="cgv-content">
          <section className="cgv-article">
            <h2>Coordonnées</h2>
            <p>
              Email : <a href="mailto:hello@rushh.fr">hello@rushh.fr</a>
              <br />
              Adresse : 138 avenue Victor Hugo, 75116 Paris, France
            </p>
          </section>

          <section className="cgv-article">
            <h2>Réserver un échange</h2>
            <p>
              Pour réserver une démonstration du Standard Rushh, ouvrez notre calendrier avec le bouton « Réserver une démo », ou écrivez directement à{" "}
              <a href="mailto:hello@rushh.fr">hello@rushh.fr</a> en précisant le nom de l&apos;agence
              et le métier concerné (transaction, gérance, syndic).
            </p>
            <div style={{ marginTop: 24 }}>
              <DemoCTA label="Réserver une démo" />
            </div>
          </section>

          <section className="cgv-article">
            <h2>Éditeur</h2>
            <p>
              Rushh est édité par la société RUSHH, SAS au capital de 1 000 €, immatriculée au RCS
              de Paris sous le numéro 133 778 407 (SIRET 133 778 407 00014), dont le siège social
              est situé 138 avenue Victor Hugo, 75116 Paris, France.
            </p>
          </section>

          <section className="cgv-article">
            <h2>Autres ressources</h2>
            <p>
              <Link href="/about">À propos</Link>
              <br />
              <Link href="/integrations">Intégrations</Link>
              <br />
              <Link href="/cgv">Conditions Générales de Vente</Link>
              <br />
              <Link href="/privacy">Confidentialité</Link>
            </p>
          </section>
        </div>
      </div>

      <FooterSection />
    </main>
  );
}
