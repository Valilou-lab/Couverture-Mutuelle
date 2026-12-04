import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/site/ContentPage";
import { ARTICLES, guidesReadyToIndex } from "@/content/articles";
import { GUIDE_RUBRICS } from "@/content/guides";

const TITLE =
  "Guides mutuelle senior : comprendre, comparer ses garanties, changer | Couverture Mutuelle";
const DESCRIPTION =
  "Des guides clairs pour comprendre votre mutuelle, réagir à une hausse de tarif et savoir ce qui est remboursé en dentaire, optique ou hospitalisation.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/guides" },
  robots: guidesReadyToIndex()
    ? undefined
    : { index: false, follow: true },
};

export default function GuidesPage() {
  return (
    <ContentPage
      wide
      title="Les guides de la mutuelle senior"
      intro="Votre mutuelle est un contrat que vous payez chaque mois, souvent sans savoir exactement ce qu’il couvre. Nos guides expliquent, simplement, ce que veulent dire vos garanties, ce qui est remboursé et comment changer si votre contrat ne vous convient plus. Chaque guide indique ses sources officielles et sa date de mise à jour."
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {GUIDE_RUBRICS.map((rubric) => {
          const articles = ARTICLES.filter(
            (article) => article.category === rubric.slug,
          );
          return (
            <li
              key={rubric.slug}
              className="rounded-3xl border border-[#ede9fe] bg-white px-5 py-6"
            >
              <h2 className="text-xl font-extrabold text-[#3b0764]">
                <Link href={`/guides/${rubric.slug}`} className="hover:underline">
                  {rubric.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {rubric.summary}
              </p>
              {articles.length > 0 ? (
                <ul className="mt-4 space-y-2">
                  {articles.map((article) => (
                    <li key={article.slug}>
                      <Link
                        href={`/articles/${article.slug}`}
                        className="text-sm font-semibold text-[#6d28d9] hover:underline"
                      >
                        {article.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm text-zinc-500">Guides à venir</p>
              )}
            </li>
          );
        })}
      </ul>
    </ContentPage>
  );
}
