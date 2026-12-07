import type { CSSProperties } from "react";
import type { Operator } from "@/lib/operators";
import BrandLogo from "./BrandLogo";

export default function OperatorCard({ operator }: { operator: Operator }) {
  const brandStyle = { "--brand-bg": operator.brandBg, "--brand-fg": operator.brandFg } as CSSProperties;

  return (
    <article className="card operator" id={`op-${operator.slug}`}>
      <BrandLogo operator={operator} large />
      <div className="operator-body">
        <h3>{operator.name}</h3>
        <div className="licence">
          <span className="anj-badge">Agréé ANJ</span> n° {operator.licence} – Paris sportifs
        </div>
        <ul>
          {operator.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
      <a
        className="btn btn-brand"
        style={brandStyle}
        href={operator.affiliateUrl}
        target="_blank"
        rel="sponsored nofollow noopener"
      >
        Visiter {operator.name}
      </a>
      <p className="terms">
        Réservé aux personnes majeures résidant en France. Les conditions d&apos;utilisation et les éventuelles offres
        sont fixées par l&apos;opérateur : consultez-les sur son site avant toute inscription. Lien partenaire.
      </p>
    </article>
  );
}
