import Link from "next/link";
import { ARTICLES, GUIDE_CATEGORIES } from "@/content/articles";
import { PARTNERS } from "@/lib/partners";

const STEPS = [
  {
    n: "1",
    title: "Vous décrivez votre situation",
    text: "Votre âge, votre mutuelle actuelle, ce qui compte pour vous : dentaire, optique, hospitalisation… Deux minutes suffisent.",
  },
  {
    n: "2",
    title: "Un courtier partenaire vous rappelle",
    text: "Votre demande est transmise à un courtier immatriculé à l’ORIAS, avec votre accord. Vous savez à l’avance qui peut vous contacter.",
  },
  {
    n: "3",
    title: "Vous décidez, sans pression",
    text: "Le courtier vous explique vos garanties et vous présente des solutions. Vous restez libre de ne rien changer.",
  },
] as const;

const FAQ = [
  {
    question: "Le service est-il vraiment gratuit ?",
    answer:
      "Oui. Vous ne payez rien et vous ne vous engagez à rien. Couverture Mutuelle est rémunérée par ses partenaires, pas par vous.",
  },
  {
    question: "Qui va me rappeler ?",
    answer:
      "Un courtier partenaire immatriculé à l’ORIAS. La liste de nos partenaires est publique, avec leurs numéros d’immatriculation.",
  },
  {
    question: "Est-ce que je suis obligé(e) de changer de mutuelle ?",
    answer:
      "Non. Le courtier fait le point avec vous. Si votre contrat actuel vous convient, vous le gardez.",
  },
  {
    question: "Puis-je résilier ma mutuelle en cours d’année ?",
    answer:
      "Oui, après un an de contrat, vous pouvez résilier à tout moment. La résiliation prend effet un mois après réception de votre demande par votre mutuelle. Votre nouvelle mutuelle peut s’occuper des démarches.",
  },
  {
    question: "Que deviennent mes informations ?",
    answer:
      "Elles servent uniquement à traiter votre demande et ne sont transmises aux partenaires qu’avec votre consentement. Vous pouvez retirer ce consentement à tout moment.",
  },
  {
    question: "Couverture Mutuelle est-elle une mutuelle ?",
    answer:
      "Non. Nous ne vendons pas de contrat. Nous vous mettons en relation avec des courtiers qui, eux, peuvent vous conseiller et vous présenter des offres.",
  },
] as const;

function SectionTitle({
  eyebrow,
  title,
  id,
}: {
  eyebrow: string;
  title: string;
  id: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#9b4ff0]">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-2 font-extrabold tracking-[-0.03em] text-[#3b0764] text-[1.6rem] sm:text-[2rem]"
      >
        {title}
      </h2>
    </div>
  );
}

/** Editorial blocks under the homepage form only. Not used on /tiktok. */
export function HomeEditorial() {
  const latest = ARTICLES.filter((article) => article.indexable)
    .sort((a, b) => (a.datePublished < b.datePublished ? 1 : -1))
    .slice(0, 3);

  return (
    <div className="border-t border-[#ede9fe] bg-white">
      <section
        aria-labelledby="accueil-comment-ca-marche"
        className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
      >
        <SectionTitle
          id="accueil-comment-ca-marche"
          eyebrow="Comment ça marche"
          title="Faire le point sur sa mutuelle, en 3 étapes"
        />
        <ol className="mt-8 grid gap-4 sm:grid-cols-3">
          {STEPS.map((step) => (
            <li key={step.n} className="rounded-3xl bg-[#ede9fe] px-5 py-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#6d28d9] text-sm font-extrabold text-white">
                {step.n}
              </span>
              <h3 className="mt-4 text-lg font-extrabold text-[#3b0764]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-zinc-500">
          Gratuit et sans engagement. Couverture Mutuelle n’est ni assureur ni
          courtier.
        </p>
        <Link
          href="/comment-ca-marche"
          className="mt-4 inline-flex text-sm font-semibold text-[#6d28d9] hover:underline"
        >
          Comment ça marche, en détail
        </Link>
      </section>

      <section aria-labelledby="accueil-rubriques" className="bg-[#faf8ff]">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <SectionTitle
            id="accueil-rubriques"
            eyebrow="Nos rubriques"
            title="Comprendre avant de choisir"
          />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {GUIDE_CATEGORIES.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/guides/${category.slug}`}
                  className="block h-full rounded-3xl border border-[#ede9fe] bg-white px-5 py-6 hover:border-[#c4b5fd]"
                >
                  <h3 className="text-lg font-extrabold text-[#3b0764]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {category.summary}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:gap-6">
            <Link
              href="/guides"
              className="inline-flex text-sm font-semibold text-[#6d28d9] hover:underline"
            >
              Voir tous les guides →
            </Link>
            <Link
              href="/lexique"
              className="inline-flex text-sm font-semibold text-[#6d28d9] hover:underline"
            >
              Les mots de la mutuelle expliqués
            </Link>
          </div>
        </div>
      </section>

      {latest.length > 0 ? (
        <section
          aria-labelledby="accueil-guides"
          className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
        >
          <SectionTitle
            id="accueil-guides"
            eyebrow="Derniers guides"
            title="Nos derniers guides"
          />
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {latest.map((article) => (
              <li
                key={article.slug}
                className="flex flex-col rounded-3xl border border-[#ede9fe] bg-white p-5"
              >
                <p className="text-xs font-medium text-zinc-500">
                  {GUIDE_CATEGORIES.find((item) => item.slug === article.category)
                    ?.title ?? "Guide"}
                  {" · "}
                  {article.readingTime}
                </p>
                <h3 className="mt-3 text-base font-extrabold text-[#3b0764]">
                  {article.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">
                  {article.excerpt}
                </p>
                <Link
                  href={`/articles/${article.slug}`}
                  className="mt-5 text-sm font-semibold text-[#6d28d9] hover:underline"
                >
                  Lire le guide
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section aria-labelledby="accueil-orias" className="bg-[#3b0764] text-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#e9d5ff]">
            Courtiers partenaires
          </p>
          <h2
            id="accueil-orias"
            className="mt-2 max-w-2xl text-[1.6rem] font-extrabold tracking-[-0.03em] sm:text-[2rem]"
          >
            Des courtiers identifiés, immatriculés à l’ORIAS
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#ddd3f7]">
            Votre demande n’est transmise qu’à des courtiers partenaires connus
            et immatriculés à l’ORIAS, le registre officiel des intermédiaires
            en assurance. Leur numéro est affiché : vous pouvez le vérifier
            vous-même sur{" "}
            <a
              href="https://www.orias.fr"
              className="font-semibold text-white underline underline-offset-2"
            >
              orias.fr
            </a>
            .
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PARTNERS.map((partner) => (
              <li key={partner.orias} className="rounded-2xl bg-white/10 px-4 py-4">
                <p className="font-extrabold">{partner.name}</p>
                <p className="mt-1 text-sm text-[#ddd3f7]">ORIAS {partner.orias}</p>
              </li>
            ))}
          </ul>
          <Link
            href="/partenaires"
            className="mt-8 inline-flex text-sm font-semibold text-white underline underline-offset-4"
          >
            Voir nos partenaires →
          </Link>
        </div>
      </section>

      <section
        aria-labelledby="accueil-faq"
        className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
      >
        <SectionTitle
          id="accueil-faq"
          eyebrow="FAQ"
          title="Les questions avant de se lancer"
        />
        <div className="mt-8 divide-y divide-[#ede9fe] rounded-3xl border border-[#ede9fe]">
          {FAQ.map((item) => (
            <details key={item.question} className="group px-5 py-4">
              <summary className="cursor-pointer list-none font-extrabold text-[#3b0764] [&::-webkit-details-marker]:hidden">
                {item.question}
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
