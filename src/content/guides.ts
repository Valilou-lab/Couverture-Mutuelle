export const GUIDE_RUBRICS = [
  {
    slug: "comprendre-sa-mutuelle",
    title: "Comprendre sa mutuelle",
    seoTitle: "Comprendre sa mutuelle : BR, 100 % Santé, garanties expliquées",
    description:
      "300 % BR, ticket modérateur, contrat responsable : les termes de votre mutuelle expliqués simplement, avec des exemples.",
    summary:
      "300 % BR, 100 % Santé, ticket modérateur : ce que disent vraiment vos garanties.",
    intro:
      "Pourcentages, sigles, plafonds : un tableau de garanties se lit rarement du premier coup. Cette rubrique traduit les termes de votre contrat en exemples concrets, pour savoir ce que vous toucherez vraiment.",
  },
  {
    slug: "changer-de-mutuelle",
    title: "Changer de mutuelle",
    seoTitle:
      "Changer de mutuelle senior : résiliation, hausse de tarif, démarches",
    description:
      "Résilier à tout moment après un an, réagir à une augmentation, éviter une période sans couverture : les démarches pas à pas.",
    summary:
      "Résilier à tout moment, réagir à une hausse de tarif, éviter les trous de couverture.",
    intro:
      "Depuis décembre 2020, vous pouvez quitter votre mutuelle à tout moment après un an de contrat. Encore faut-il savoir quand le faire, comment, et à quoi faire attention. Tout est expliqué ici.",
  },
  {
    slug: "soins-seniors",
    title: "Soins des seniors",
    seoTitle:
      "Remboursements dentaire, optique, audition, hôpital après 60 ans",
    description:
      "Implants, prothèses, lunettes, appareils auditifs, hospitalisation : ce que rembourse la Sécurité sociale, ce que paie la mutuelle et ce qui reste à votre charge.",
    summary:
      "Dentaire, optique, audition, hospitalisation : ce qui est remboursé et ce qui reste à payer.",
    intro:
      "Avec l’âge, les postes de dépense changent : dentaire, optique, audition et hospitalisation prennent plus de place. Cette rubrique détaille, soin par soin, qui rembourse quoi.",
  },
  {
    slug: "budget",
    title: "Budget et aides",
    seoTitle:
      "Prix d’une mutuelle senior et aides : CSS, économies, bons réflexes",
    description:
      "Combien coûte une mutuelle après 60 ans, qui peut bénéficier de la Complémentaire santé solidaire, et comment payer moins sans perdre en couverture.",
    summary:
      "Prix selon l’âge, Complémentaire santé solidaire, pistes pour payer moins sans se découvrir.",
    intro:
      "Le tarif d’une mutuelle augmente souvent avec l’âge. Cette rubrique vous aide à savoir si vous payez un prix cohérent, quelles aides existent et comment ajuster vos garanties sans prendre de risque.",
  },
] as const;

export type GuideCategorySlug = (typeof GUIDE_RUBRICS)[number]["slug"];

export function getGuideRubric(slug: string) {
  return GUIDE_RUBRICS.find((rubric) => rubric.slug === slug);
}
