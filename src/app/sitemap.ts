import type { MetadataRoute } from "next";
import { ARTICLES, guidesReadyToIndex } from "@/content/articles";
import { GUIDE_RUBRICS } from "@/content/guides";
import { absoluteUrl } from "@/lib/site";

/**
 * Only indexable pages belong here. Paid-traffic LPs (/tiktok, /iki,
 * /reste-a-charge, /tranches-age), the funnel (/devis) and /confirmation
 * are noindex and deliberately excluded.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    {
      url: absoluteUrl("/partenaires"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: absoluteUrl("/mentions-legales"),
      changeFrequency: "yearly",
      priority: 0.1,
    },
    {
      url: absoluteUrl("/politique-de-confidentialite"),
      changeFrequency: "yearly",
      priority: 0.1,
    },
    { url: absoluteUrl("/cookies"), changeFrequency: "yearly", priority: 0.1 },
    {
      url: absoluteUrl("/lexique"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: absoluteUrl("/comment-ca-marche"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: absoluteUrl("/qui-sommes-nous"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const guidePages: MetadataRoute.Sitemap = guidesReadyToIndex()
    ? [
        {
          url: absoluteUrl("/guides"),
          changeFrequency: "weekly",
          priority: 0.8,
        },
        ...GUIDE_RUBRICS.map((rubric) => ({
          url: absoluteUrl(`/guides/${rubric.slug}`),
          changeFrequency: "weekly" as const,
          priority: 0.7,
        })),
      ]
    : [];

  const articlePages: MetadataRoute.Sitemap = ARTICLES.filter(
    (article) => article.indexable,
  ).map((article) => ({
    url: absoluteUrl(`/articles/${article.slug}`),
    lastModified: new Date(article.dateModified),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...guidePages, ...articlePages];
}
