export type Operator = {
  slug: string;
  name: string;
  brandBg: string;
  brandFg: string;
  licence: string;
  features: string[];
  affiliateUrl: string;
};

// Le logo officiel se place dans public/img/logos/<slug>.svg ; à défaut, un logotype texte s'affiche.
// Vérifier chaque agrément sur la liste officielle de l'ANJ avant publication.
export const OPERATORS: Operator[] = [
  {
    slug: "betclic",
    name: "Betclic",
    brandBg: "#e30613",
    brandFg: "#ffffff",
    licence: "[à compléter]",
    features: [
      "Large couverture football, tennis, basket",
      "Paris en direct et retransmissions de certains matchs",
      "Limites de dépôt et de mise paramétrables",
    ],
    affiliateUrl: "[LIEN-AFFILIE-BETCLIC]",
  },
  {
    slug: "parionssport",
    name: "Parions Sport En Ligne",
    brandBg: "#0a3d91",
    brandFg: "#ffffff",
    licence: "[à compléter]",
    features: [
      "Opérateur du groupe FDJ United",
      "Offre de paris sportifs en ligne et application mobile",
      "Outils d'auto-limitation et d'auto-exclusion",
    ],
    affiliateUrl: "[LIEN-AFFILIE-PSEL]",
  },
  {
    slug: "pmu",
    name: "PMU Sport",
    brandBg: "#00703c",
    brandFg: "#ffffff",
    licence: "[à compléter]",
    features: [
      "Paris sportifs et, séparément, paris hippiques",
      "Interface web et application mobile",
      "Historique de jeu consultable dans l'espace client",
    ],
    affiliateUrl: "[LIEN-AFFILIE-PMU]",
  },
  {
    slug: "unibet",
    name: "Unibet",
    brandBg: "#147b45",
    brandFg: "#ffffff",
    licence: "[à compléter]",
    features: [
      "Nombreux sports et compétitions internationales",
      "Paris en direct",
      "Limites de dépôt, de mise et de temps de jeu",
    ],
    affiliateUrl: "[LIEN-AFFILIE-UNIBET]",
  },
  {
    slug: "winamax",
    name: "Winamax",
    brandBg: "#111111",
    brandFg: "#ff2a2a",
    licence: "[à compléter]",
    features: [
      "Paris sportifs et application mobile",
      "Statistiques intégrées sur les rencontres",
      "Outils de modération du jeu dans l'espace client",
    ],
    affiliateUrl: "[LIEN-AFFILIE-WINAMAX]",
  },
];
