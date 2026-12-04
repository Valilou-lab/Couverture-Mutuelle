import type { Metadata } from "next";
import { ContentPage } from "@/components/site/ContentPage";
import { LEXIQUE_TERMS, LEXIQUE_UPDATED_LABEL } from "@/content/lexique";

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
