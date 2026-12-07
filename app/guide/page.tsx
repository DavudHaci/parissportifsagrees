import type { Metadata } from "next";
import RgBox from "@/components/RgBox";
import { ANJ_LIST_URL, HELPLINE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Guide des paris sportifs : cotes, types de paris, inscription",
  description:
    "Comprendre les cotes, les types de paris et les étapes d'inscription sur un site agréé ANJ. Guide pédagogique réservé aux majeurs.",
  alternates: { canonical: "/guide" },
};

export default function GuidePage() {
  return (
    <>
      <h1>Guide des paris sportifs en ligne</h1>
      <p className="lead">
        Un guide pédagogique pour comprendre le fonctionnement des paris sportifs avant de vous inscrire sur un site
        agréé. Il ne s'agit pas de conseils pour gagner : aucune méthode ne garantit des gains.
      </p>

      <h2>Comment fonctionne une cote ?</h2>
      <p>
        En France, les cotes sont affichées au format décimal. La cote indique le montant total reversé pour 1 € misé
        en cas de pari gagnant, mise incluse.
      </p>
      <table>
        <thead>
          <tr><th>Mise</th><th>Cote</th><th>Retour si le pari est gagnant</th><th>Si le pari est perdant</th></tr>
        </thead>
        <tbody>
          <tr><td>10 €</td><td>1,50</td><td>15 € (dont 5 € de gain net)</td><td>– 10 €</td></tr>
          <tr><td>10 €</td><td>2,00</td><td>20 € (dont 10 € de gain net)</td><td>– 10 €</td></tr>
          <tr><td>10 €</td><td>4,00</td><td>40 € (dont 30 € de gain net)</td><td>– 10 €</td></tr>
        </tbody>
      </table>
      <p>
        Une cote élevée signifie que l'événement est jugé peu probable. Les cotes intègrent aussi la marge de
        l'opérateur : c'est pourquoi, en moyenne, les parieurs perdent de l'argent sur le long terme.
      </p>

      <h3>Probabilité implicite</h3>
      <p>
        On peut estimer la probabilité retenue par l'opérateur en calculant 1 ÷ cote. Une cote de 2,00 correspond à
        50 %. Si vous additionnez les probabilités implicites de toutes les issues d'un match, vous obtenez plus de
        100 % : la différence représente la marge de l'opérateur.
      </p>

      <h2>Les principaux types de paris</h2>
      <ul>
        <li><strong>Pari simple :</strong> un seul pronostic sur un seul événement.</li>
        <li>
          <strong>Pari combiné :</strong> plusieurs pronostics regroupés. Tous doivent être corrects pour que le pari
          soit gagnant ; le risque de perte est donc nettement plus élevé.
        </li>
        <li>
          <strong>Pari en direct :</strong> pari placé pendant la rencontre. Le rythme rapide peut favoriser une
          pratique impulsive : fixez-vous une limite avant de commencer.
        </li>
        <li>
          <strong>Résultat 1N2 :</strong> victoire de l'équipe à domicile (1), match nul (N) ou victoire de l'équipe à
          l'extérieur (2).
        </li>
        <li><strong>Plus/moins de buts :</strong> pronostic sur le nombre total de buts d'un match.</li>
      </ul>

      <h2>S'inscrire sur un site agréé : les étapes</h2>
      <ol>
        <li>
          Vérifiez que l'opérateur figure sur la{" "}
          <a href={ANJ_LIST_URL} target="_blank" rel="noopener">liste des opérateurs agréés ANJ</a>.
        </li>
        <li>Créez un compte avec vos informations réelles (nom, date de naissance, adresse).</li>
        <li>Fixez obligatoirement vos limites de dépôt et de mise hebdomadaires.</li>
        <li>
          Transmettez une pièce d'identité et un justificatif de RIB pour valider le compte : sans validation, aucun
          retrait n'est possible.
        </li>
      </ol>

      <h2>Fiscalité</h2>
      <p>
        Pour un joueur particulier, les gains issus de paris sportifs sur un site agréé ne sont en principe pas
        imposables en France, les prélèvements étant effectués en amont sur les mises. En cas de doute sur votre
        situation, renseignez-vous auprès de l'administration fiscale.
      </p>

      <RgBox title="Fixez vos limites">
        <p>
          Décidez à l'avance d'un budget dédié au divertissement et n'y ajoutez jamais d'argent pour « vous refaire ».
          Si le jeu devient une source d'inquiétude, appelez <strong>Joueurs Info Service au {HELPLINE}</strong> (appel
          non surtaxé).
        </p>
      </RgBox>
    </>
  );
}
