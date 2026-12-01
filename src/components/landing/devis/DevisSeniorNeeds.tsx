import { Check } from "lucide-react";

const H2 =
  "text-balance text-center font-poppins text-[clamp(1.4rem,5.2vw,1.85rem)] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#3b0764]";

const POINTS = [
  {
    title: "Votre cotisation qui augmente avec l’âge",
    text: "Le courtier vérifie si vous payez le bon prix pour vos garanties, et vous montre ce qui existe ailleurs.",
  },
  {
    title: "Le dentaire",
    text: "Couronnes, prothèses, implants : comparez ce qui reste vraiment à votre charge.",
  },
  {
    title: "L’optique",
    text: "Lunettes et verres progressifs : regardez le remboursement réel, en euros.",
  },
  {
    title: "L’audition",
    text: "Appareils auditifs : comparez les garanties, avec ou sans le 100 % Santé.",
  },
] as const;

/**
 * `/devis`: senior-specific needs block (outside the form). Text only,
 * no figures — nothing here needs a source to be checked.
 */
export function DevisSeniorNeeds({ headingId }: { headingId: string }) {
  return (
    <section
      aria-labelledby={headingId}
      className="mx-auto w-full max-w-[44rem] py-8"
    >
      <h2 id={headingId} className={H2}>
        Après 55 ans, ce qui compte vraiment
      </h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {POINTS.map((p) => (
          <li
            key={p.title}
            className="flex items-start gap-3 rounded-[20px] border border-[#ddd6fe] bg-white p-4 sm:p-5"
          >
            <Check
              className="mt-0.5 h-5 w-5 shrink-0 text-[#22c55e]"
              strokeWidth={3}
              aria-hidden
            />
            <div className="min-w-0">
              <p className="font-poppins text-[1.08rem] font-bold leading-snug text-[#3b0764]">
                {p.title}
              </p>
              <p className="mt-1 text-[0.98rem] leading-snug text-zinc-700">
                {p.text}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
