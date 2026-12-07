import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/content/ArticleBody";
import { ArticleCta } from "@/components/content/ArticleCta";
import { ContentPage } from "@/components/site/ContentPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { ARTICLES, getArticle } from "@/content/articles";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: `Article — ${SITE_NAME}` };

  const path = `/articles/${article.slug}`;
  return {
    title: `${article.title} — ${SITE_NAME}`,
    description: article.description,
    alternates: { canonical: path },
    robots: article.indexable
      ? undefined
      : { index: false, follow: true },
    openGraph: {
      type: "article",
      locale: "fr_FR",
      url: path,
      siteName: SITE_NAME,
      title: article.title,
      description: article.description,
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const url = absoluteUrl(`/articles/${article.slug}`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.description,
        datePublished: article.datePublished,
        dateModified: article.dateModified,
        inLanguage: "fr-FR",
        mainEntityOfPage: url,
        image: absoluteUrl("/og-share.jpg"),
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: SITE_NAME,
          logo: absoluteUrl("/icon.png"),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Accueil",
            item: SITE_URL,
          },
          { "@type": "ListItem", position: 2, name: article.title, item: url },
        ],
      },
    ],
  };

  return (
    <ContentPage title={article.title}>
      <JsonLd data={jsonLd} />
      <p className="text-xs font-medium text-zinc-500">
        Lecture {article.readingTime} · Mis à jour le{" "}
        <time dateTime={article.dateModified}>
          {new Date(article.dateModified).toLocaleDateString("fr-FR", {
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "UTC",
          })}
        </time>
      </p>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-600 sm:text-[15px] [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
        <ArticleBody blocks={article.content} />
      </div>
      <ArticleCta title="Besoin d’y voir clair sur votre contrat ?" />
    </ContentPage>
  );
}
