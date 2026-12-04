import type { Metadata } from "next";
import { ContentPage } from "@/components/site/ContentPage";

const TITLE = "Qui sommes-nous ? L’équipe derrière Couverture Mutuelle";
const DESCRIPTION =
  "Couverture Mutuelle aide les seniors à comprendre leur mutuelle et les met en relation avec des courtiers ORIAS. Découvrez qui nous sommes et nos engagements.";

const TEAM = [
  { name: "Romain Fiore", role: "Directeur Acquisition" },
  { name: "Valentine Damame", role: "CEO" },
  { name: "Lucas Plenet", role: "Directeur commercial" },
  { name: "Paul Damame", role: "Content Manager" },
] as const;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/qui-sommes-nous" },
  // Photos d’équipe encore absentes : la page reste noindex.
  robots: { index: false, follow: true },
};

export default function QuiSommesNousPage() {
  return (
    <ContentPage
      title="Qui sommes-nous"
      intro="Couverture Mutuelle est née d’un constat simple : beaucoup de seniors paient leur mutuelle de plus en plus cher chaque année, sans savoir vraiment ce qu’elle couvre, ni qu’ils ont le droit d’en changer. Nous voulons que chacun puisse comprendre son contrat et parler à un professionnel avant de décider."
    >
      <div className="space-y-8 text-sm leading-relaxed text-zinc-600 sm:text-base">
        <section>
          <h2 className="text-xl font-extrabold text-[#3b0764]">L’entreprise</h2>
          <p className="mt-3">
            Couverture Mutuelle est un service édité par VALEADATA SL, société
            basée à Barcelone (NIF B88944939), spécialisée dans la mise en
            relation entre particuliers et professionnels de l’assurance.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#3b0764]">L’équipe</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {TEAM.map((person) => (
              <li
                key={person.name}
                className="rounded-3xl border border-[#ede9fe] px-5 py-4"
              >
                <p className="font-extrabold text-[#3b0764]">{person.name}</p>
                <p className="mt-1 text-sm">{person.role}</p>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#3b0764]">
            Comment nous écrivons nos guides
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              Nos guides s’appuient sur des sources officielles : ameli.fr,
              service-public.fr, textes de loi.
            </li>
            <li>
              Chaque guide affiche sa date de mise à jour, et nous les révisons
              lorsque la réglementation change.
            </li>
            <li>
              Nous expliquons, nous ne vendons pas : aucun guide ne recommande
              un contrat ou un assureur.
            </li>
          </ul>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#3b0764]">
            Nos engagements
          </h2>
          <ul className="mt-3 space-y-3">
            <li>
              <strong className="text-[#3b0764]">Transparence</strong> : nos
              partenaires sont nommés, avec leur numéro ORIAS.
            </li>
            <li>
              <strong className="text-[#3b0764]">Consentement</strong> : rien
              n’est transmis sans votre accord, et vous pouvez le retirer à
              tout moment.
            </li>
            <li>
              <strong className="text-[#3b0764]">Liberté</strong> : un appel
              n’engage à rien.
            </li>
            <li>
              <strong className="text-[#3b0764]">Clarté</strong> : pas de
              promesse d’économie chiffrée sans connaître votre situation.
            </li>
          </ul>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#3b0764]">
            Nous contacter
          </h2>
          <p className="mt-3">
            <a
              href="mailto:conseiller.couverturemutuelle@gmail.com"
              className="font-semibold text-[#6d28d9] hover:underline"
            >
              conseiller.couverturemutuelle@gmail.com
            </a>
          </p>
        </section>
      </div>
    </ContentPage>
  );
}
