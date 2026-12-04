import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/site/ContentPage";
import { ARTICLES, guidesReadyToIndex } from "@/content/articles";
import { GUIDE_RUBRICS, getGuideRubric } from "@/content/guides";
import { SITE_NAME } from "@/lib/site";

type PageProps = {
  params: Promise<{ category: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDE_RUBRICS.map((rubric) => ({ category: rubric.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { category } = await params;
  const rubric = getGuideRubric(category);
  if (!rubric) return { title: `Guides — ${SITE_NAME}` };

  return {
    title: `${rubric.seoTitle} | ${SITE_NAME}`,
    description: rubric.description,
    alternates: { canonical: `/guides/${rubric.slug}` },
    robots: guidesReadyToIndex()
      ? undefined
      : { index: false, follow: true },
  };
}

export default async function GuideRubricPage({ params }: PageProps) {
  const { category } = await params;
  const rubric = getGuideRubric(category);
  if (!rubric) notFound();

  const articles = ARTICLES.filter((article) => article.category === rubric.slug);

  return (
    <ContentPage title={rubric.title} intro={rubric.intro}>
      {articles.length > 0 ? (
        <ul className="space-y-4">
          {articles.map((article) => (
            <li
              key={article.slug}
              className="rounded-3xl border border-[#ede9fe] px-5 py-5"
            >
              <p className="text-xs font-medium text-zinc-500">
                {article.readingTime}
              </p>
              <h2 className="mt-2 text-lg font-extrabold text-[#3b0764]">
                <Link
                  href={`/articles/${article.slug}`}
                  className="hover:underline"
                >
                  {article.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {article.excerpt}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-zinc-500">Guides à venir.</p>
      )}
    </ContentPage>
  );
}
