import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, HOST, PUBLISHER } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site Paris Sportifs Agréés : éditeur, hébergeur, propriété intellectuelle et responsabilité.",
  alternates: { canonical: "/mentions-legales" },
};

export default function MentionsLegalesPage() {
  return (
    <>
      <h1>Mentions légales</h1>
      <p className="updated">
        Conformément à l'article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique
        (LCEN).
      </p>

      <h2>Éditeur du site</h2>
      <p>
        {[
          [PUBLISHER.name, PUBLISHER.legalForm, PUBLISHER.capital && `au capital de ${PUBLISHER.capital} €`]
            .filter(Boolean)
            .join(", "),
          PUBLISHER.address && `Adresse : ${PUBLISHER.address}`,
          PUBLISHER.registration && `Immatriculation : ${PUBLISHER.registration}`,
          PUBLISHER.vatNumber && `N° TVA intracommunautaire : ${PUBLISHER.vatNumber}`,
          `E-mail : ${CONTACT_EMAIL}`,
          PUBLISHER.phone && `Téléphone : ${PUBLISHER.phone}`,
          PUBLISHER.publicationDirector && `Directeur de la publication : ${PUBLISHER.publicationDirector}`,
        ]
          .filter(Boolean)
          .map((line, i) => (
            <span key={i}>
              {line}
              <br />
            </span>
          ))}
      </p>

      <h2>Hébergeur</h2>
      <p>
        {HOST.name}
        <br />
        {HOST.address}
        <br />
        <a href={HOST.website} target="_blank" rel="noopener">
          {HOST.website.replace("https://", "")}
        </a>
      </p>

      <h2>Activité</h2>
      <p>
        Ce site est un comparateur d'information financé par l'affiliation. L'éditeur n'est pas un opérateur de jeux
        d'argent et de hasard, ne reçoit aucune mise et ne détient pas d'agrément de l'ANJ. Les opérateurs présentés
        sont seuls responsables de leurs offres, de leurs conditions générales et de la gestion des comptes joueurs.
      </p>
      <p>
        L'accès au site est réservé aux personnes majeures. Les jeux d'argent sont interdits aux mineurs (article L.
        320-7 du Code de la sécurité intérieure).
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Les contenus du site (textes, structure, graphismes) sont la propriété de l'éditeur, sauf mention contraire. Les
        marques et logos des opérateurs appartiennent à leurs titulaires respectifs et sont cités à titre
        d'information.
      </p>

      <h2>Responsabilité</h2>
      <p>
        L'éditeur s'efforce de fournir des informations exactes et à jour, mais ne peut garantir l'exhaustivité des
        informations publiées. Les conditions des opérateurs peuvent évoluer : seules les informations figurant sur
        leurs sites officiels font foi.
      </p>

      <h2>Données personnelles</h2>
      <p>
        Voir notre <Link href="/confidentialite">politique de confidentialité</Link> et notre{" "}
        <Link href="/cookies">politique cookies</Link>.
      </p>
    </>
  );
}
