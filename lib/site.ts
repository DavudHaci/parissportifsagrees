export const SITE_NAME = "Paris Sportifs Agréés";
export const SITE_DOMAIN = "parissportifsagrees.com";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${SITE_DOMAIN}`;
export const CONTACT_EMAIL = `contact@${SITE_DOMAIN}`;

// Éditeur du site (LCEN art. 6) : données réelles obligatoires. Un champ vide n'est pas affiché.
export const PUBLISHER = {
  /** Raison sociale, ou nom et prénom pour un entrepreneur individuel. */
  name: "",
  /** Ex. « SARL », « SAS », « Entrepreneur individuel ». */
  legalForm: "",
  /** Capital social en euros (sociétés uniquement). */
  capital: "",
  /** N° RCS / SIRET, ou numéro d'immatriculation dans le pays d'établissement. */
  registration: "",
  vatNumber: "",
  address: "",
  phone: "",
  publicationDirector: "",
};

export const HOST = {
  name: "Vercel Inc.",
  address: "440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis",
  website: "https://vercel.com",
};
export const GOOGLE_TAG_ID = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID ?? "";

export const HELPLINE = "09 74 75 13 13";
export const HELPLINE_URL = "https://www.joueurs-info-service.fr/";
export const ANJ_LIST_URL = "https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees";

export const NAV_LINKS = [
  { href: "/", label: "Comparatif" },
  { href: "/guide", label: "Guide" },
  { href: "/methodologie", label: "Méthodologie" },
  { href: "/jeu-responsable", label: "Jeu responsable" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export const PAGES = [
  "",
  "/guide",
  "/methodologie",
  "/jeu-responsable",
  "/a-propos",
  "/contact",
  "/mentions-legales",
  "/confidentialite",
  "/cookies",
];
