import type { Metadata } from "next";
import RgBox from "@/components/RgBox";
import { HELPLINE, HELPLINE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Jeu responsable : conseils, aide et interdiction de jeu",
  description:
    "Signes d'alerte, outils de modération, interdiction volontaire de jeux et numéros d'aide. Joueurs Info Service : 09 74 75 13 13.",
  alternates: { canonical: "/jeu-responsable" },
};

export default function JeuResponsablePage() {
  return (
    <>
      <h1>Jeu responsable</h1>
      <p className="lead">
        Les jeux d'argent comportent des risques réels : pertes financières, isolement, dépendance. Cette page rassemble
        les ressources pour garder le contrôle ou demander de l'aide.
      </p>

      <RgBox>
        <p style={{ margin: 0 }}>
          <strong>Besoin d'aide maintenant ?</strong> Joueurs Info Service : <strong>{HELPLINE}</strong> (appel non
          surtaxé, 7j/7 de 8h à 2h) – chat sur{" "}
          <a href={HELPLINE_URL} target="_blank" rel="noopener">joueurs-info-service.fr</a>.
        </p>
      </RgBox>

      <h2>Les signes qui doivent alerter</h2>
      <ul>
        <li>Vous jouez pour récupérer l'argent perdu.</li>
        <li>Vous misez plus que prévu ou plus longtemps que prévu.</li>
        <li>Vous cachez votre pratique à vos proches ou mentez sur les montants.</li>
        <li>Vous empruntez de l'argent ou négligez des dépenses essentielles pour jouer.</li>
        <li>Le jeu provoque chez vous de l'anxiété, de l'irritabilité ou des troubles du sommeil.</li>
      </ul>

      <h2>Les outils proposés par les opérateurs agréés</h2>
      <ul>
        <li>
          <strong>Limites de dépôt et de mise :</strong> obligatoires à l'inscription, modifiables à la baisse
          immédiatement.
        </li>
        <li><strong>Auto-exclusion temporaire :</strong> fermeture de votre compte pour une durée choisie.</li>
        <li><strong>Historique de jeu :</strong> consultez vos gains et pertes réels.</li>
        <li><strong>Modérateurs de temps de jeu :</strong> alertes de durée de session.</li>
      </ul>

      <h2>L'interdiction volontaire de jeux</h2>
      <p>
        Vous pouvez demander à l'ANJ votre inscription au fichier des interdits de jeux. Elle est valable 3 ans, ne
        peut pas être levée avant ce terme, et s'applique à tous les sites agréés ainsi qu'aux casinos et clubs de
        jeux. La démarche se fait en ligne sur le{" "}
        <a href="https://anj.fr/" target="_blank" rel="noopener">site de l'ANJ</a>.
      </p>

      <h2>Protéger les mineurs</h2>
      <p>
        Les jeux d'argent sont interdits aux mineurs. Si des mineurs utilisent votre ordinateur ou votre téléphone,
        activez un contrôle parental et ne mémorisez pas vos identifiants de jeu.
      </p>

      <h2>Autres ressources</h2>
      <ul>
        <li>
          <a href={HELPLINE_URL} target="_blank" rel="noopener">Joueurs Info Service</a> – information, aide et
          orientation
        </li>
        <li>
          <a href="https://anj.fr/" target="_blank" rel="noopener">Autorité nationale des jeux (ANJ)</a> – régulateur,
          liste des opérateurs agréés
        </li>
        <li>
          <a href="https://www.sosjoueurs.org/" target="_blank" rel="noopener">SOS Joueurs</a> – association d'aide aux
          joueurs et à leurs proches
        </li>
      </ul>
    </>
  );
}
