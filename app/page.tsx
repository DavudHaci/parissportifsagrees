import type { Metadata } from "next";
import Link from "next/link";
import OperatorCard from "@/components/OperatorCard";
import RgBox from "@/components/RgBox";
import { OPERATORS } from "@/lib/operators";
import { ANJ_LIST_URL, HELPLINE, HELPLINE_URL } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <h1>Comparatif des sites de paris sportifs agréés en France</h1>
      <p className="lead">
        Nous présentons uniquement des opérateurs titulaires d&apos;un agrément de l&apos;Autorité nationale des jeux
        (ANJ). Notre objectif : vous aider à comparer les fonctionnalités, les outils de jeu responsable et les
        conditions d&apos;utilisation de chaque site, de manière factuelle.
      </p>
      <p className="updated">
        Dernière mise à jour : <time dateTime="2026-12-07">7 décembre 2026</time>
      </p>

      <div className="disclosure">
        <strong>Transparence :</strong> ce site est un comparateur indépendant financé par l&apos;affiliation. Nous
        pouvons percevoir une commission lorsque vous vous inscrivez chez un opérateur via nos liens. Cela n&apos;a aucun
        coût pour vous et n&apos;influence pas nos critères d&apos;évaluation, décrits dans notre{" "}
        <Link href="/methodologie">méthodologie</Link>. Nous ne sommes pas un opérateur de jeux et n&apos;acceptons aucun
        pari.
      </div>

      <div className="notice">
        <strong>Avant de parier :</strong> vérifiez qu&apos;un site est bien agréé sur la{" "}
        <a href={ANJ_LIST_URL} target="_blank" rel="noopener">
          liste officielle de l&apos;ANJ
        </a>
        . Les sites non agréés sont illégaux en France et n&apos;offrent aucune protection aux joueurs.
      </div>

      <h2 id="comparatif">Opérateurs agréés ANJ</h2>
      <p>Classement par ordre alphabétique. Aucun opérateur ne peut payer pour améliorer sa position.</p>

      <div className="operators">
        {OPERATORS.map((op) => (
          <OperatorCard key={op.slug} operator={op} />
        ))}
      </div>

      <h2>Comment comparer les sites de paris ?</h2>
      <div className="grid-3">
        <div className="card">
          <h3>1. L&apos;agrément ANJ</h3>
          <p>
            C&apos;est le critère indispensable. Un opérateur agréé est contrôlé, protège vos fonds et applique les
            règles françaises de protection des joueurs.
          </p>
        </div>
        <div className="card">
          <h3>2. Les outils de modération</h3>
          <p>
            Limites de dépôt et de mise, auto-exclusion temporaire, historique de jeu : un bon site rend ces outils
            faciles à trouver.
          </p>
        </div>
        <div className="card">
          <h3>3. Les conditions d&apos;utilisation</h3>
          <p>Délais de retrait, justificatifs demandés, conditions des offres : lisez-les avant de vous inscrire.</p>
        </div>
      </div>
      <p>
        Pour aller plus loin, consultez notre <Link href="/guide">guide des paris sportifs</Link> : fonctionnement des
        cotes, types de paris et vérification d&apos;identité.
      </p>

      <h2>Questions fréquentes</h2>
      <h3>Les paris sportifs en ligne sont-ils légaux en France ?</h3>
      <p>
        Oui, depuis la loi du 12 mai 2010, à condition de jouer sur un site agréé par l&apos;ANJ. Les paris sont
        interdits aux mineurs.
      </p>
      <h3>Peut-on gagner de l&apos;argent de manière régulière ?</h3>
      <p>
        Non. Les paris sportifs sont des jeux d&apos;argent : sur la durée, la grande majorité des parieurs perdent de
        l&apos;argent. Ne misez jamais une somme que vous ne pouvez pas vous permettre de perdre, et ne considérez
        jamais les paris comme une source de revenus.
      </p>
      <h3>Comment fixer une limite de dépôt ?</h3>
      <p>
        Lors de l&apos;inscription, chaque opérateur agréé vous demande obligatoirement de fixer une limite de dépôt
        hebdomadaire. Vous pouvez la réduire à tout moment ; une hausse ne prend effet qu&apos;après un délai.
      </p>
      <h3>Comment m&apos;interdire de jeu ?</h3>
      <p>
        Vous pouvez demander une interdiction volontaire de jeux auprès de l&apos;ANJ, valable 3 ans, qui s&apos;applique
        à tous les opérateurs agréés et aux casinos. Voir notre page <Link href="/jeu-responsable">jeu responsable</Link>.
      </p>

      <RgBox title="Jouer de façon responsable">
        <p>
          Le jeu doit rester un divertissement. Si vous jouez pour récupérer vos pertes, si vous mentez sur votre
          pratique ou si le jeu vous cause du stress, demandez de l&apos;aide.
        </p>
        <p>
          <strong>Joueurs Info Service : {HELPLINE}</strong> (appel non surtaxé, 7j/7 de 8h à 2h) –{" "}
          <a href={HELPLINE_URL} target="_blank" rel="noopener">
            joueurs-info-service.fr
          </a>
        </p>
      </RgBox>
    </>
  );
}
