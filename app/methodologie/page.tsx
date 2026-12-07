import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Notre méthodologie d'évaluation",
  description:
    "Comment nous sélectionnons et présentons les opérateurs de paris sportifs agréés ANJ, et comment l'affiliation finance ce site.",
  alternates: { canonical: "/methodologie" },
};

export default function MethodologiePage() {
  return (
    <>
      <h1>Notre méthodologie</h1>
      <p className="lead">
        Nous expliquons ici comment les opérateurs sont sélectionnés et présentés, et comment ce site est financé.
      </p>

      <h2>Critères de sélection</h2>
      <ul>
        <li>
          <strong>Agrément ANJ obligatoire :</strong> seuls les opérateurs agréés par l'Autorité nationale des jeux sont
          présentés. Nous vérifions la liste officielle au moins une fois par mois et retirons sans délai tout
          opérateur qui n'y figurerait plus.
        </li>
        <li>
          <strong>Outils de jeu responsable :</strong> accessibilité des limites de dépôt, de l'auto-exclusion et de
          l'historique de jeu.
        </li>
        <li><strong>Clarté des conditions :</strong> lisibilité des conditions générales et des règles de retrait.</li>
        <li><strong>Service client :</strong> canaux de contact disponibles et délais de réponse constatés.</li>
      </ul>

      <h2>Ordre d'affichage</h2>
      <p>Les opérateurs sont affichés par ordre alphabétique. Aucun opérateur ne peut acheter une meilleure position.</p>

      <h2>Financement par l'affiliation</h2>
      <p>
        Ce site perçoit une rémunération de certains opérateurs lorsqu'un utilisateur s'inscrit via nos liens. Ces liens
        sont identifiés par les boutons « Visiter ». Cette rémunération ne modifie pas nos critères et n'entraîne aucun
        coût supplémentaire pour vous.
      </p>

      <h2>Ce que nous ne faisons pas</h2>
      <ul>
        <li>Nous ne présentons jamais d'opérateur non agréé en France.</li>
        <li>Nous ne promettons aucun gain et ne vendons aucun « pronostic sûr ».</li>
        <li>Nous ne nous adressons pas aux mineurs et n'utilisons aucun contenu destiné à les attirer.</li>
        <li>
          Nous ne présentons pas le jeu comme une solution à des difficultés financières ou comme un moyen de réussite
          sociale.
        </li>
      </ul>

      <h2>Signaler une erreur</h2>
      <p>
        Une information vous semble inexacte ? <Link href="/contact">Contactez-nous</Link> : nous corrigeons les erreurs
        signalées dans les meilleurs délais.
      </p>
    </>
  );
}
