import { GUIDE_RUBRICS, type GuideCategorySlug } from "@/content/guides";

export type { GuideCategorySlug };
export { GUIDE_RUBRICS as GUIDE_CATEGORIES } from "@/content/guides";

/** Hub and rubrics stay noindex until every rubric has at least one indexable article. */
export function guidesReadyToIndex(): boolean {
  return GUIDE_RUBRICS.every((rubric) =>
    ARTICLES.some(
      (article) => article.category === rubric.slug && article.indexable,
    ),
  );
}

export type Article = {
  slug: string;
  category: GuideCategorySlug;
  title: string;
  /** Meta description (≈ 140–160 caractères). */
  description: string;
  /** Accroche courte pour les cartes. */
  excerpt: string;
  readingTime: string;
  /** ISO date (YYYY-MM-DD). */
  datePublished: string;
  /** ISO date (YYYY-MM-DD). */
  dateModified: string;
  content: string[];
  /**
   * false = brouillon : page en noindex et absente du sitemap.
   * Passer à true uniquement quand le texte définitif est relu.
   */
  indexable: boolean;
};

export const ARTICLES: Article[] = [
  {
    slug: "pourquoi-comparer-sa-mutuelle",
    category: "budget",
    title: "Pourquoi comparer sa mutuelle peut faire la différence",
    description:
      "À garanties proches, deux mutuelles peuvent afficher des cotisations très différentes. Les points à vérifier avant de choisir votre complémentaire santé.",
    excerpt:
      "À garanties proches, les écarts de cotisation peuvent être importants. Voici les points à vérifier avant de choisir.",
    readingTime: "4 min",
    datePublished: "2026-11-24",
    dateModified: "2026-11-24",
    indexable: false,
    content: [
      "À garanties proches, deux contrats peuvent afficher des cotisations très différentes. Comparer permet d’éviter de surpayer pour une couverture inadaptée.",
      "Les écarts portent souvent sur l’hospitalisation, le dentaire, l’optique ou les plafonds annuels. Un conseiller aide à lire ces détails avant de décider.",
      "Cet article est un contenu temporaire : il sera enrichi avec vos textes définitifs.",
    ],
  },
  {
    slug: "hospitalisation-dentaire-optique",
    category: "soins-seniors",
    title: "Hospitalisation, dentaire, optique : que prioriser ?",
    description:
      "Hospitalisation, dentaire ou optique : quels postes renforcer dans votre mutuelle selon votre âge, vos soins et votre budget ? Un guide simple pour y voir clair.",
    excerpt:
      "Selon votre âge et votre situation, certains postes méritent un renfort. Un guide simple pour y voir clair.",
    readingTime: "5 min",
    datePublished: "2026-11-24",
    dateModified: "2026-11-24",
    indexable: false,
    content: [
      "L’hospitalisation reste souvent le poste le plus sensible en cas de coup dur. Dentaire et optique génèrent surtout des restes à charge au quotidien.",
      "La bonne priorité dépend de votre âge, de votre historique de soins et de votre budget. Le formulaire vous aide à clarifier ces choix.",
      "Contenu temporaire à remplacer par vos articles éditoriaux.",
    ],
  },
  {
    slug: "changer-de-mutuelle-sans-stress",
    category: "changer-de-mutuelle",
    title: "Changer de mutuelle sans stress : les étapes clés",
    description:
      "Résiliation, délais de carence, documents : les étapes clés pour changer de mutuelle sans rupture de couverture ni mauvaise surprise.",
    excerpt:
      "Résiliation, délais, documents… les bases à connaître avant de basculer vers une nouvelle couverture.",
    readingTime: "4 min",
    datePublished: "2026-11-24",
    dateModified: "2026-11-24",
    indexable: false,
    content: [
      "Avant de changer, comparez les garanties utiles et vérifiez les éventuels délais de carence. Un accompagnement humain limite les mauvaises surprises.",
      "Vous n’avez aucune obligation de souscrire après une demande de devis. Prenez le temps d’évaluer les propositions.",
      "Page article temporaire — redirection prévue depuis le bas de la landing.",
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}
