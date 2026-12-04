/** Canonical public origin (www). Used for sitemap, robots, canonical URLs and JSON-LD. */
export const SITE_URL = "https://www.couverturemutuelle.fr";

export const SITE_NAME = "Couverture Mutuelle";

export const FOOTER_LEGAL_NOTICE =
  "Couverture Mutuelle est un service gratuit de mise en relation avec des courtiers partenaires immatriculés à l’ORIAS. Couverture Mutuelle n’est ni assureur ni courtier et ne commercialise pas de contrats d’assurance. Service édité par VALEADATA SL.";

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}
