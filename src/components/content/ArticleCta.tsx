import Link from "next/link";

/** Call to action inside articles: sends readers to the homepage form. */
export function ArticleCta({
  title = "Faites le point sur votre mutuelle",
  text = "Répondez à quelques questions en 1 minute. Un courtier immatriculé à l’ORIAS étudie votre situation, gratuitement et sans engagement.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <aside className="my-8 rounded-3xl bg-[#f5f3ff] px-6 py-6 sm:px-8">
      <p className="text-lg font-extrabold text-[#3b0764]">{title}</p>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
        {text}
      </p>
      <Link
        href="/#devis"
        className="mt-4 inline-flex min-h-12 items-center rounded-full bg-[#6d28d9] px-6 text-sm font-semibold text-white hover:bg-[#5b21b6]"
      >
        Faire le point gratuitement
      </Link>
      <p className="mt-3 text-xs text-zinc-500">
        Personne ne vous appelle sans votre accord.
      </p>
    </aside>
  );
}
