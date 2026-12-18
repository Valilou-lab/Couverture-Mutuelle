"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CalendarClock, FileText, HeartPulse, Hospital, LockKeyhole, UserRound } from "lucide-react";
import { QuoteFormV2 } from "@/components/form/v2/QuoteFormV2";
import { useCookieConsent } from "@/context/CookieConsentContext";

/*
 * `/mutuelle-senior` and `/tiktok`: same layout, fonts and form flow as the
 * competitor senior LP Romain picked, in Couverture Mutuelle colours. The form
 * is QuoteFormV2 with `leaderSkin` (same OTP → Vertikl precheck → consent →
 * acquire tail and tracking as every CM lead LP). `/tiktok` and
 * `/tiktok-pierre` set `combineEmailAndPhone`, so email and phone share one
 * screen. Pierre can pass its own `hero` copy; the default stays this page.
 */

const H2 =
  "text-center font-bold uppercase leading-[1.2] text-[#3b0764] text-[1.75rem] lg:text-[2.2rem]";
const CTA =
  "inline-block rounded-[6px] bg-[#3b0764] px-7 py-3 text-center text-[1rem] font-bold uppercase tracking-[0.03em] text-white transition hover:bg-[#4c1d95]";

/** White tooth pictogram (lucide has no tooth icon). */
function ToothIcon() {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- local pictogram tinted white
    <img
      src="/images/Pictos/picto-dent.png"
      alt=""
      aria-hidden
      className="h-7 w-7 object-contain brightness-0 invert"
    />
  );
}

const ICON = "h-7 w-7";

/** « 4 bonnes raisons de vérifier votre mutuelle » — senior conversion section under the form. */
const REASONS: { icon: ReactNode; title: string; text: ReactNode }[] = [
  {
    icon: <CalendarClock aria-hidden className={ICON} strokeWidth={2.2} />,
    title: "Comparez avant la prochaine hausse",
    text: (
      <>
        Votre <strong>tarif peut augmenter</strong> alors que vos garanties, elles, ne s’améliorent pas.
        <br />
        Comparer maintenant permet de vérifier si vous payez encore <strong>le juste prix</strong>.
      </>
    ),
  },
  {
    icon: <ToothIcon />,
    title: "Jusqu’à 1 500 € par implant",
    text: (
      <>
        Le dentaire peut vite laisser un <strong>reste à charge important</strong>.
        <br />
        Certains contrats prévoient <strong>jusqu’à 1 500 € par implant</strong>, selon les garanties choisies.
      </>
    ),
  },
  {
    icon: <Hospital aria-hidden className={ICON} strokeWidth={2.2} />,
    title: "Hospitalisation : vérifiez vos garanties",
    text: (
      <>
        Chirurgien, anesthésiste, chambre particulière… <strong>les frais peuvent vite grimper</strong>.
        <br />
        Une bonne mutuelle senior doit surtout vous protéger <strong>quand la facture devient importante</strong>.
      </>
    ),
  },
  {
    icon: <LockKeyhole aria-hidden className={ICON} strokeWidth={2.2} />,
    title: "Vos coordonnées restent sous contrôle",
    text: (
      <>
        Nous vérifions votre numéro <strong>par code SMS</strong> pour sécuriser votre demande et limiter les faux
        dossiers.
        <br />
        Vous savez <strong>à quels courtiers</strong> vos informations sont transmises.
      </>
    ),
  },
];

/** Three simple price factors — no amounts on purpose (reassuring, not anxiety-inducing). */
const PRICE_FACTORS = [
  {
    Icon: UserRound,
    title: "Votre âge",
    text: "Le tarif évolue avec l’âge, mais tous les contrats n’augmentent pas de la même façon.",
  },
  {
    Icon: HeartPulse,
    title: "Vos besoins",
    text: "Dentaire, hospitalisation, optique… choisissez de bonnes garanties là où elles vous sont réellement utiles.",
  },
  {
    Icon: FileText,
    title: "Votre contrat actuel",
    text: "Un contrat souscrit il y a plusieurs années n’est pas forcément encore le plus intéressant aujourd’hui.",
  },
] as const;

/** « Les questions que vous vous posez avant de changer de mutuelle » — classic, high-trust layout. */
const FAQ: { question: string; answer: ReactNode }[] = [
  {
    question: "Est-ce que je serai vraiment bien remboursé(e) ?",
    answer: (
      <>
        <p>
          Une bonne mutuelle n’est pas celle qui vous promet le plus de garanties, mais celle qui{" "}
          <strong>rembourse bien ce qui compte réellement pour vous</strong>.
        </p>
        <p>
          Dentaire, hospitalisation, optique, spécialistes : indiquez au conseiller vos dépenses prioritaires afin qu’il
          recherche une couverture adaptée.
        </p>
        <p>
          L’objectif : <strong>être mieux protégé sur vos vrais besoins</strong>, sans payer chaque mois pour des
          garanties que vous utilisez peu ou jamais.
        </p>
      </>
    ),
  },
  {
    question: "Est-ce que je vais perdre mes avantages si je change de mutuelle ?",
    answer: (
      <>
        <p>
          Votre fidélité <strong>ne garantit pas automatiquement</strong> un meilleur tarif ou de meilleurs
          remboursements.
        </p>
        <p>
          Au fil des années, votre cotisation peut augmenter alors que votre contrat n’est plus forcément le plus
          intéressant pour votre situation.
        </p>
        <p>
          Après la première année d’un contrat individuel éligible à la résiliation infra-annuelle, il est possible de{" "}
          <strong>changer sans attendre l’échéance annuelle</strong>.
        </p>
        <p>
          Comparer régulièrement permet surtout de protéger votre pouvoir d’achat et de vérifier que votre argent est
          toujours dépensé au bon endroit.
        </p>
      </>
    ),
  },
  {
    question: "Pourquoi garder une mutuelle après 55 ans ?",
    answer: (
      <>
        <p>
          Avec l’âge, certaines dépenses deviennent plus fréquentes ou plus coûteuses : hospitalisation, dentaire,
          optique, spécialistes ou dépassements d’honoraires.
        </p>
        <p>
          La complémentaire santé reste donc un élément important pour{" "}
          <strong>limiter ce qui reste réellement à votre charge</strong>.
        </p>
        <div className="my-5 border border-[#bdbdbd] bg-white px-5 py-4">
          <p className="text-[1.25rem] font-bold leading-[1.4] text-[#2e1065]">
            96,6 % des Français sont couverts par une complémentaire santé.
          </p>
          <p className="mt-1 text-[0.9rem] text-[#666]">
            Donnée officielle DREES publiée en 2026, portant sur l’année 2023.
          </p>
          <p className="mt-3 text-[1.1rem] font-bold leading-[1.5] text-[#2e1065]">
            91 % des retraités sont couverts par un contrat individuel.
          </p>
        </div>
        <p>
          Le vrai enjeu n’est donc pas seulement d’avoir une mutuelle : c’est de{" "}
          <strong>vérifier qu’elle est encore adaptée à vos besoins et à votre budget</strong>.
        </p>
      </>
    ),
  },
];

/** Classic « old-school » trust list — only facts that are true for this service. */
const TRUST: { title: string; text: string }[] = [
  {
    title: "Service gratuit et sans engagement",
    text: "Votre demande ne vous coûte rien et ne vous oblige jamais à souscrire.",
  },
  {
    title: "Personne ne vous appelle sans votre accord",
    text: "Vous êtes recontacté uniquement si vous cochez la case de consentement.",
  },
  {
    title: "Vous savez qui va vous contacter",
    text: "Le nom des courtiers vous est affiché avant l’envoi de votre demande.",
  },
  {
    title: "Des courtiers immatriculés à l’ORIAS",
    text: "Des professionnels de l’assurance encadrés par la réglementation française.",
  },
  {
    title: "Votre numéro vérifié par code SMS",
    text: "Pour sécuriser votre demande et éviter les faux dossiers.",
  },
  {
    title: "Votre accord peut être retiré à tout moment",
    text: "Vous restez maître de vos informations personnelles.",
  },
];

/**
 * Real Google reviews only, copied verbatim from the Couverture Mutuelle Google listing.
 * The block stays hidden while this list is empty. Never invent or edit a review.
 */
const REVIEWS: { name: string; date: string; rating: number; text: string }[] = [
  {
    name: "Florence J.",
    date: "novembre 2026",
    rating: 5,
    text: "Ravie d'avoir trouvé ce comparateur, après la hausse de ma mutuelle, je passe de 92 € à 72 €, de plus j'ai échangé avec une personne très sympa et à l'écoute de mes problématiques et ça c'est considérable. Merci !!",
  },
  {
    name: "Maher B.",
    date: "novembre 2026",
    rating: 5,
    text: "rapide, j'ai économisé 24 euros / mois avec les mêmes garanties... Merci à Emma",
  },
  {
    name: "Stf",
    date: "novembre 2026",
    rating: 5,
    text: "Super sympa, très clair, vous pouvez faire votre comparatif ici",
  },
];

const FOOTER_LINKS = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/politique-de-confidentialite", label: "Politique Confidentialité" },
  { href: "/cookies", label: "Politique de cookies" },
  { href: "/partenaires", label: "Partenaires" },
  { href: "/retirer-mon-consentement", label: "Politique de consentement et retrait" },
] as const;

function DevisCta() {
  return (
    <div className="flex justify-center px-4">
      <a href="#devis" className={CTA}>
        J’obtiens un devis en quelques clics
      </a>
    </div>
  );
}

function LightFooter() {
  const { openPreferences } = useCookieConsent();
  return (
    <footer className="mt-10 border-t border-[#ececec] bg-[#f8f8f8] px-4 pb-16 pt-12 text-center text-[0.8rem] text-[#777]">
      <nav
        aria-label="Informations légales"
        className="mx-auto max-w-[1100px] leading-[1.9]"
      >
        {FOOTER_LINKS.map((link, index) => (
          <span key={link.href}>
            {index > 0 ? <span className="px-1">|</span> : null}
            <Link href={link.href} className="text-[#7c3aed] hover:underline">
              {link.label}
            </Link>
          </span>
        ))}
        <span className="px-1">|</span>
        <button
          type="button"
          onClick={openPreferences}
          className="text-[#7c3aed] hover:underline"
        >
          Gérer mes cookies
        </button>
      </nav>
      <p className="mt-5">©Couverturemutuelle.fr 2026</p>
    </footer>
  );
}

const DEFAULT_HERO = {
  h1: "Mutuelle senior : bien protégé, au juste prix",
  /** Optional word inside the title, drawn in `h1AccentColor`. */
  h1Accent: "",
  /** Logo violet. `/tiktok-implant` overrides this with the form pink. */
  h1AccentColor: "#8850f8",
  cardLine1: "Obtenez votre devis",
  cardLine2: "personnalisé en un instant !",
};

function HeroTitle({
  text,
  accent,
  accentColor,
}: {
  text: string;
  accent?: string;
  accentColor: string;
}) {
  if (!accent) return text;
  const index = text.indexOf(accent);
  if (index < 0) return text;
  return (
    <>
      {text.slice(0, index)}
      <span style={{ color: accentColor }}>{accent}</span>
      {text.slice(index + accent.length)}
    </>
  );
}

export function MutuelleSeniorLanding({
  className,
  combineEmailAndPhone = false,
  askCareNeedsFirst = false,
  skipCurrentMutualTariff = false,
  contactStepTitle,
  contactStepNotice,
  hero,
}: {
  className?: string;
  /** `/tiktok` and `/tiktok-pierre`. Email and phone share one screen. */
  combineEmailAndPhone?: boolean;
  /** `/tiktok-pierre`. Care priorities (dentaire, hospitalisation…) first. */
  askCareNeedsFirst?: boolean;
  /** `/tiktok-pierre`. Removes the mutual-coverage question. */
  skipCurrentMutualTariff?: boolean;
  /** `/tiktok-pierre`. Heading above the combined email and phone fields. */
  contactStepTitle?: string;
  /** `/tiktok-pierre`. Green reassurance under that heading. */
  contactStepNotice?: { title: string; body: string };
  /**
   * Hook shown above the form. Omit it to keep the shared senior copy.
   * `/tiktok-pierre` passes its own so later ad copy does not change `/tiktok`.
   */
  hero?: Partial<typeof DEFAULT_HERO>;
}) {
  const h1 = hero?.h1 ?? DEFAULT_HERO.h1;
  const h1Accent = hero?.h1Accent ?? DEFAULT_HERO.h1Accent;
  const h1AccentColor = hero?.h1AccentColor ?? DEFAULT_HERO.h1AccentColor;
  const cardLine1 = hero?.cardLine1 ?? DEFAULT_HERO.cardLine1;
  const cardLine2 = hero?.cardLine2 ?? DEFAULT_HERO.cardLine2;
  return (
    <div
      className={`flex min-h-0 flex-1 flex-col bg-white text-[#212529]${
        className ? ` ${className}` : ""
      }`}
    >
      {/* Logo + titre */}
      <header className="bg-white px-4 pb-2.5 pt-2 lg:pb-6 lg:pt-4">
        <div className="mx-auto flex max-w-[900px] flex-col items-center gap-1.5 lg:gap-3">
          <Image
            src="/logo-couverture-mutuelle.png"
            alt="Couverture Mutuelle"
            width={782}
            height={357}
            loading="eager"
            fetchPriority="high"
            className="block h-[46px] w-auto lg:h-[76px]"
          />
          <h1 className="whitespace-pre-line text-center text-[1.3rem] font-bold uppercase leading-[1.2] text-[#3b0764] lg:text-[1.95rem] lg:leading-[1.25]">
            <HeroTitle text={h1} accent={h1Accent} accentColor={h1AccentColor} />
          </h1>
        </div>
      </header>

      {/* Formulaire */}
      <section className="bg-[#f3efff] px-3 py-2 lg:py-2.5">
        <div
          id="devis"
          className="mx-auto max-w-[1024px] scroll-mt-2 overflow-hidden rounded-[16px] border-[5px] border-[#7c3aed] bg-white"
        >
          <p className="leader-card-bar bg-[#7c3aed] px-3 pb-2 pt-1 text-center text-[1.25rem] leading-[1.2] text-white lg:pb-2 lg:pt-1.5 lg:text-[1.95rem]">
            {cardLine1}
            <br />
            {cardLine2}
          </p>
          <div className="relative lg:flex lg:min-h-[500px] lg:items-center lg:px-10 lg:py-6">
            <Image
              src="/images/mascotte-sourit-et-salue.png"
              alt=""
              width={1536}
              height={1024}
              sizes="360px"
              loading="eager"
              className="pointer-events-none absolute z-10 left-[4%] top-[58%] hidden h-auto w-[340px] -translate-y-1/2 lg:block"
            />
            <div className="mx-auto w-full max-w-[520px] px-3 pb-6 pt-2 lg:max-w-none lg:px-0 lg:py-0">
              <QuoteFormV2
                leaderSkin
                combineEmailAndPhone={combineEmailAndPhone}
                askCareNeedsFirst={askCareNeedsFirst}
                skipCurrentMutualTariff={skipCurrentMutualTariff}
                contactStepTitle={contactStepTitle}
                contactStepNotice={contactStepNotice}
                durationLabel={
                  askCareNeedsFirst && skipCurrentMutualTariff
                    ? "1 minute"
                    : undefined
                }
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 bonnes raisons (remplace « Les avantages ») */}
      <section className="px-4 pt-8 lg:px-8">
        <h2 className={H2}>4 bonnes raisons de vérifier votre mutuelle</h2>
        <ul className="mx-auto mt-8 grid max-w-[1300px] gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map(({ icon, title, text }) => (
            <li
              key={title}
              className="flex flex-col items-center rounded-[18px] bg-white px-7 pb-9 pt-6 text-center shadow-[0_0_24px_rgba(0,0,0,0.08)]"
            >
              <span className="flex h-20 w-12 items-center justify-center rounded-full bg-[#7c3aed] text-white">
                {icon}
              </span>
              <h3 className="mt-4 text-[1.3rem] font-bold leading-[1.25] text-[#2e1065]">
                {title}
              </h3>
              <p className="mt-4 text-[1.08rem] leading-[1.65] text-[#333] [&_strong]:font-bold [&_strong]:text-[#2e1065]">
                {text}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Bon prix (remplace « Mutuelle senior en 2026 : payez-vous trop cher ? ») */}
      <section className="px-4 pt-14 lg:px-8 lg:pt-16">
        <h2 className={H2}>Votre mutuelle est-elle encore au bon prix&nbsp;?</h2>
        <div className="mx-auto mt-5 grid max-w-[760px] gap-3 text-center text-[1.15rem] leading-[1.65] text-[#2e2e4f] lg:text-[1.22rem]">
          <p>
            À âge égal, deux personnes peuvent payer des tarifs très différents selon leur lieu de résidence, leurs
            garanties et leur contrat.
          </p>
          <p>
            Un tarif élevé <strong className="text-[#2e1065]">n’est donc pas forcément une fatalité</strong>.
          </p>
          <p>
            Le plus important est de comparer ce que vous payez avec{" "}
            <strong className="text-[#2e1065]">les garanties dont vous avez réellement besoin</strong>.
          </p>
        </div>

        <ul className="mx-auto mt-10 grid max-w-[1000px] gap-6 sm:grid-cols-3">
          {PRICE_FACTORS.map(({ Icon, title, text }) => (
            <li key={title} className="flex flex-col items-center px-3 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f3efff] text-[#7c3aed]">
                <Icon aria-hidden className="h-7 w-7" strokeWidth={2} />
              </span>
              <h3 className="mt-3 text-[1.3rem] font-bold text-[#2e1065]">{title}</h3>
              <p className="mt-2 text-[1.08rem] leading-[1.6] text-[#333]">{text}</p>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-10 max-w-[860px] rounded-[18px] bg-[#f3efff] px-6 py-8 text-center lg:px-10">
          <p className="text-[1.4rem] font-bold leading-[1.3] text-[#2e1065] lg:text-[1.55rem]">
            Vous payez peut-être trop cher sans le savoir.
          </p>
          <p className="mx-auto mt-3 max-w-[620px] text-[1.12rem] leading-[1.6] text-[#2e2e4f]">
            Comparer permet simplement de voir s’il existe aujourd’hui une couverture mieux adaptée à votre budget et à
            vos besoins.
          </p>
          <a
            href="#devis"
            className="mt-6 inline-flex min-h-[64px] w-full max-w-[420px] items-center justify-center rounded-[12px] bg-[#7c3aed] px-8 text-[1.35rem] font-bold text-white shadow-[0_14px_30px_-12px_rgba(124,58,237,0.75)] transition hover:bg-[#6d28d9]"
          >
            Comparer mon tarif
          </a>
        </div>
      </section>

      {/* FAQ — design volontairement classique pour la cible senior */}
      <section className="px-4 pt-12 lg:px-8">
        <h2 className={H2}>Les questions que vous vous posez avant de changer de mutuelle</h2>
        <div className="mx-auto mt-8 grid max-w-[1100px] gap-10">
          {FAQ.map((item) => (
            <div key={item.question}>
              <h3 className="text-[1.4rem] font-bold leading-[1.35] text-[#2e1065] sm:text-[1.55rem]">{item.question}</h3>
              <div className="mt-3 grid gap-3 rounded-[2px] border border-[#cfcfcf] bg-[#f4f4f4] px-5 py-6 text-[1.12rem] leading-[1.75] text-[#222] sm:px-8 sm:py-7 sm:text-[1.15rem] [&_strong]:text-[#2e1065]">
                {item.answer}
              </div>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-[640px] text-center text-[1.05rem] font-bold leading-[1.6] text-black">
          D’autres questions ?
          <br />
          Besoin d’être accompagné (e) gratuitement par un expert ?
        </p>
        <div className="pt-12">
          <DevisCta />
        </div>
      </section>

      {/* Pourquoi nous faire confiance — volontairement « à l’ancienne » */}
      <section className="px-4 pt-14 lg:px-8">
        <div className="mx-auto max-w-[1000px] border border-[#bdbdbd] bg-white">
          <h2 className="border-b border-[#bdbdbd] bg-[#ececec] px-5 py-4 text-center text-[1.6rem] font-bold text-[#2e1065] sm:text-[1.8rem]">
            Pourquoi nous faire confiance&nbsp;?
          </h2>
          <ul className="grid sm:grid-cols-2">
            {TRUST.map((item, index) => (
              <li
                key={item.title}
                className={`flex gap-4 border-[#d6d6d6] px-5 py-5 sm:px-7 ${index > 0 ? "border-t" : ""} ${
                  index === 1 ? "sm:border-t-0" : ""
                } ${index % 2 === 1 ? "sm:border-l" : ""}`}
              >
                <span
                  aria-hidden
                  className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#15803d] text-[1rem] font-bold text-white"
                >
                  ✓
                </span>
                <div>
                  <p className="text-[1.2rem] font-bold leading-[1.35] text-[#2e1065]">{item.title}</p>
                  <p className="mt-1 text-[1.08rem] leading-[1.6] text-[#333]">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {REVIEWS.length > 0 ? (
          <div className="mx-auto mt-10 max-w-[1000px] border border-[#bdbdbd] bg-white">
            <h3 className="border-b border-[#bdbdbd] bg-[#ececec] px-5 py-4 text-center text-[1.5rem] font-bold text-[#2e1065] sm:text-[1.6rem]">
              Ce que disent nos utilisateurs
            </h3>
            <ul className="grid md:grid-cols-3">
              {REVIEWS.map((review, index) => (
                <li
                  key={review.name}
                  className={`flex flex-col border-[#d6d6d6] px-5 py-6 ${index > 0 ? "border-t md:border-l md:border-t-0" : ""}`}
                >
                  <p className="text-[1.35rem] leading-none tracking-[0.08em] text-[#f5a623]" aria-label={`${review.rating} étoiles sur 5`}>
                    {"★".repeat(review.rating)}
                    <span className="text-[#cfcfcf]">{"★".repeat(5 - review.rating)}</span>
                  </p>
                  <p className="mt-3 flex-1 text-[1.08rem] italic leading-[1.6] text-[#222]">« {review.text} »</p>
                  <p className="mt-4 border-t border-dotted border-[#bdbdbd] pt-3 text-[1rem] font-bold text-[#2e1065]">
                    {review.name}
                    <span className="block text-[0.92rem] font-normal text-[#666]">Avis Google — {review.date}</span>
                  </p>
                </li>
              ))}
            </ul>
            <p className="border-t border-[#bdbdbd] bg-[#f6f6f6] px-5 py-3 text-center text-[0.9rem] leading-[1.5] text-[#555]">
              Avis publiés par nos utilisateurs sur notre fiche Google. Ils ne font pas l’objet d’une procédure de contrôle
              par Couverture Mutuelle.
            </p>
          </div>
        ) : null}
      </section>

      {/* CTA final */}
      <div className="flex justify-center px-4 pt-12">
        <a
          href="#devis"
          className="inline-flex min-h-[68px] w-full max-w-[460px] items-center justify-center whitespace-nowrap rounded-[12px] bg-[#7c3aed] px-5 text-center text-[1.2rem] font-bold uppercase tracking-[0.02em] sm:px-8 sm:text-[1.4rem] text-white shadow-[0_14px_30px_-12px_rgba(124,58,237,0.75)] transition hover:bg-[#6d28d9]"
        >
          Je compare maintenant
        </a>
      </div>

      <LightFooter />
    </div>
  );
}
