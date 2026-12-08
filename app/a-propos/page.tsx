import type { Metadata } from "next";
import Link from "next/link";
import { PUBLISHER } from "@/lib/site";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Qui sommes-nous ? Paris Sportifs Agréés est un comparateur indépendant d'opérateurs de paris sportifs agréés ANJ, financé par l'affiliation.",
  alternates: { canonical: "/a-propos" },
};

export default function AProposPage() {
  return (
    <>
      <h1>À propos</h1>
      <p className="lead">
        Paris Sportifs Agréés est un site d'information et de comparaison consacré aux opérateurs de paris sportifs agréés en
        France.
      </p>

      <h2>Qui sommes-nous ?</h2>
      <p>
        {PUBLISHER.name && (
          <>
            Le site est édité par <strong>{PUBLISHER.name}</strong>
            {PUBLISHER.legalForm && `, ${PUBLISHER.legalForm}`}
            {PUBLISHER.address && `, établi au ${PUBLISHER.address}`}.{" "}
          </>
        )}
        Les coordonnées complètes de l'éditeur figurent dans les <Link href="/mentions-legales">mentions légales</Link>.
      </p>

      <h2>Notre activité</h2>
      <p>
        Nous ne sommes pas un opérateur de jeux : nous n'acceptons aucune mise et ne gérons aucun compte joueur. Notre
        activité consiste à présenter des informations factuelles sur les opérateurs agréés et à orienter les visiteurs
        majeurs vers leurs sites officiels.
      </p>

      <h2>Notre engagement</h2>
      <p>
        Nous appliquons les règles de la loi n° 2010-476 du 12 mai 2010 et les recommandations de l'ANJ en matière de
        communication commerciale : pas de ciblage des mineurs, pas de promesse de gain, pas de présentation du jeu
        comme une solution financière, et message de prévention sur chaque page.
      </p>
      <p>
        Pour en savoir plus sur nos critères, consultez notre <Link href="/methodologie">méthodologie</Link>.
      </p>
    </>
  );
}
