import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, PUBLISHER } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Comment Paris Sportifs Agréés collecte, utilise et protège vos données personnelles conformément au RGPD.",
  alternates: { canonical: "/confidentialite" },
};

export default function ConfidentialitePage() {
  return (
    <>
      <h1>Politique de confidentialité</h1>
      <p className="updated">Dernière mise à jour : 7 décembre 2026</p>

      <h2>Responsable du traitement</h2>
      <p>
        {[PUBLISHER.name || "L'éditeur du site", PUBLISHER.address].filter(Boolean).join(", ")}, joignable à{" "}
        {CONTACT_EMAIL}. Voir les <Link href="/mentions-legales">mentions légales</Link>.
      </p>

      <h2>Données collectées</h2>
      <ul>
        <li><strong>Formulaire de contact :</strong> nom, adresse e-mail, contenu du message.</li>
        <li>
          <strong>Navigation (avec votre consentement) :</strong> données de mesure d'audience et de performance
          publicitaire collectées par des cookies Google (adresse IP tronquée, pages consultées, clics sur les liens
          partenaires).
        </li>
        <li>
          <strong>Préférences locales :</strong> confirmation de majorité et choix cookies, stockés uniquement dans
          votre navigateur.
        </li>
      </ul>
      <p>Nous ne collectons aucune donnée relative à vos paris, à vos comptes joueurs ou à vos moyens de paiement.</p>

      <h2>Finalités et bases légales</h2>
      <table>
        <thead>
          <tr><th>Finalité</th><th>Base légale</th><th>Durée de conservation</th></tr>
        </thead>
        <tbody>
          <tr><td>Répondre à vos demandes</td><td>Intérêt légitime</td><td>3 ans après le dernier échange</td></tr>
          <tr><td>Mesure d'audience</td><td>Consentement</td><td>13 mois maximum</td></tr>
          <tr><td>Mesure de la performance publicitaire (Google Ads)</td><td>Consentement</td><td>13 mois maximum</td></tr>
        </tbody>
      </table>

      <h2>Destinataires</h2>
      <p>
        Vos données sont destinées à l'éditeur et, pour les cookies acceptés, à Google Ireland Limited. Certains
        transferts hors UE peuvent avoir lieu dans le cadre du Data Privacy Framework UE–États-Unis. Nous ne vendons pas
        vos données.
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de
        portabilité, ainsi que du droit de retirer votre consentement à tout moment. Écrivez à
        contact@parissportifsagrees.com. Vous pouvez également introduire une réclamation auprès de la{" "}
        <a href="https://www.cnil.fr/" target="_blank" rel="noopener">CNIL</a>.
      </p>
    </>
  );
}
