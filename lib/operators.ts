export type Operator = {
  slug: string;
  name: string;
  brandBg: string;
  brandFg: string;
  /** Société titulaire de l'agrément, telle qu'inscrite sur la liste de l'ANJ. */
  company: string;
  /** Domaine agréé par l'ANJ (doit être en .fr). */
  domain: string;
  website: string;
  /** Lien de tracking fourni par le programme d'affiliation ; laisser vide pour pointer vers le site officiel. */
  affiliateUrl?: string;
  features: string[];
};

// Le logo officiel se place dans public/img/logos/<slug>.svg ; à défaut, un logotype texte s'affiche.
// Source : https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees (vérifiée le 8 décembre 2026).
export const OPERATORS: Operator[] = [
  {
    slug: "betclic",
    name: "Betclic",
    brandBg: "#e30613",
    brandFg: "#ffffff",
    company: "Betclic Enterprises Limited",
    domain: "betclic.fr",
    website: "https://www.betclic.fr/",
    features: [
      "Large couverture football, tennis, basket",
      "Paris sportifs, paris hippiques et poker",
      "Limites de dépôt et de mise paramétrables",
    ],
  },
  {
    slug: "pmu",
    name: "PMU",
    brandBg: "#00703c",
    brandFg: "#ffffff",
    company: "Pari Mutuel Urbain",
    domain: "pmu.fr",
    website: "https://www.pmu.fr/",
    features: [
      "Paris sportifs et paris hippiques",
      "Interface web et application mobile",
      "Historique de jeu consultable dans l'espace client",
    ],
  },
  {
    slug: "unibet",
    name: "Unibet",
    brandBg: "#147b45",
    brandFg: "#ffffff",
    company: "FDJ Online Betting and Gaming France",
    domain: "unibet.fr",
    website: "https://www.unibet.fr/",
    features: [
      "Opérateur du groupe FDJ United",
      "Paris sportifs, paris hippiques et poker",
      "Limites de dépôt, de mise et de temps de jeu",
    ],
  },
  {
    slug: "winamax",
    name: "Winamax",
    brandBg: "#111111",
    brandFg: "#ff2a2a",
    company: "Winamax",
    domain: "winamax.fr",
    website: "https://www.winamax.fr/",
    features: [
      "Paris sportifs et poker",
      "Statistiques intégrées sur les rencontres",
      "Outils de modération du jeu dans l'espace client",
    ],
  },
];

export function operatorHref(operator: Operator): string {
  return operator.affiliateUrl || operator.website;
}

// Google refuse les comparateurs dont un lien opérateur est inaccessible : un lien invalide doit casser le build.
for (const op of OPERATORS) {
  const href = operatorHref(op);
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    throw new Error(`Lien opérateur invalide pour ${op.name} : "${href}"`);
  }
  if (url.protocol !== "https:") throw new Error(`Le lien de ${op.name} doit être en https : "${href}"`);
  if (!op.domain.endsWith(".fr") || !new URL(op.website).hostname.endsWith(op.domain)) {
    throw new Error(`Le site officiel de ${op.name} doit être sur son domaine agréé ${op.domain}`);
  }
}
