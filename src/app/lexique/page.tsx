import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContentPage } from "@/components/site/ContentPage";
import { LEXIQUE_TERMS, LEXIQUE_UPDATED_LABEL } from "@/content/lexique";
import { absoluteUrl } from "@/lib/site";

const LEXIQUE_SET_ID = absoluteUrl("/lexique#lexique");

const lexiqueJsonLd = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  "@id": LEXIQUE_SET_ID,
  name: "Lexique de la mutuelle santé",
  url: absoluteUrl("/lexique"),
  inLanguage: "fr-FR",
  hasDefinedTerm: LEXIQUE_TERMS.map((item) => ({
    "@type": "DefinedTerm",
    "@id": absoluteUrl(`/lexique#${item.slug}`),
    name: item.term,
    description: item.definition,
    url: absoluteUrl(`/lexique#${item.slug}`),
    inDefinedTermSet: { "@id": LEXIQUE_SET_ID },
  })),
};

const TITLE =
  "Lexique de la mutuelle santé : tous les termes expliqués simplement";
const DESCRIPTION =
  "BR, ticket modérateur, OPTAM, 100 % Santé, dépassement d’honoraires… Le vocabulaire de la mutuelle expliqué en une phrase, avec des exemples.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/lexique" },
};

export default function LexiquePage() {
  return (
    <ContentPage
      title="Le lexique de la mutuelle"
      intro="Les contrats de mutuelle ont leur propre vocabulaire. Voici les termes les plus courants, expliqués simplement."
    >
      <JsonLd data={lexiqueJsonLd} />
      <dl className="divide-y divide-[#ede9fe] rounded-3xl border border-[#ede9fe]">
        {LEXIQUE_TERMS.map((item) => (
          <div key={item.slug} id={item.slug} className="px-5 py-4">
            <dt className="font-extrabold text-[#3b0764]">{item.term}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-zinc-600">
              {item.definition}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-8 text-sm text-zinc-500">
        Sources : ameli.fr, service-public.fr, orias.fr. Mis à jour le{" "}
        {LEXIQUE_UPDATED_LABEL}.
      </p>
    </ContentPage>
  );
}
