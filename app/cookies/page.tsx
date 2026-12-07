import type { Metadata } from "next";
import OpenCookiesLink from "@/components/OpenCookiesLink";

export const metadata: Metadata = {
  title: "Politique cookies",
  description: "Liste des cookies utilisés sur Paris Sportifs Agréés et gestion de votre consentement.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <>
      <h1>Politique cookies</h1>
      <p className="updated">Dernière mise à jour : 7 décembre 2026</p>

      <p>
        Aucun cookie publicitaire ou de mesure d'audience n'est déposé sans votre accord. Refuser est aussi simple
        qu'accepter, et vous pouvez modifier votre choix à tout moment.
      </p>
      <p>
        <OpenCookiesLink className="btn">Modifier mes préférences</OpenCookiesLink>
      </p>

      <h2>Cookies et stockages utilisés</h2>
      <table>
        <thead>
          <tr><th>Nom</th><th>Fournisseur</th><th>Finalité</th><th>Consentement</th><th>Durée</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>age_confirmed_18</td><td>Paris Sportifs Agréés (stockage local)</td>
            <td>Mémoriser la confirmation de majorité</td><td>Non requis (nécessaire)</td><td>Jusqu'à suppression</td>
          </tr>
          <tr>
            <td>cookie_consent_v1</td><td>Paris Sportifs Agréés (stockage local)</td>
            <td>Mémoriser votre choix cookies</td><td>Non requis (nécessaire)</td><td>Jusqu'à suppression</td>
          </tr>
          <tr>
            <td>_gcl_au, _gcl_aw</td><td>Google Ads</td><td>Mesure des conversions publicitaires</td>
            <td>Requis</td><td>90 jours</td>
          </tr>
          <tr>
            <td>_ga, _ga_*</td><td>Google Analytics</td><td>Mesure d'audience</td><td>Requis</td><td>13 mois</td>
          </tr>
        </tbody>
      </table>

      <h2>Google Consent Mode</h2>
      <p>
        Nous utilisons le mode Consentement de Google : tant que vous n'avez pas accepté, les balises Google ne sont pas
        chargées et aucun cookie Google n'est déposé.
      </p>

      <h2>Paramétrer votre navigateur</h2>
      <p>
        Vous pouvez également supprimer ou bloquer les cookies dans les réglages de votre navigateur. Pour en savoir
        plus, consultez le site de la{" "}
        <a href="https://www.cnil.fr/fr/cookies-et-autres-traceurs" target="_blank" rel="noopener">CNIL</a>.
      </p>
    </>
  );
}
