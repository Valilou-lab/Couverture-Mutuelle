"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CalendarClock, Hospital, LockKeyhole } from "lucide-react";
import { QuoteFormV2 } from "@/components/form/v2/QuoteFormV2";
import { useCookieConsent } from "@/context/CookieConsentContext";

/*
 * `/mutuelle-senior`: same layout, fonts and form flow as the competitor
 * senior LP Romain picked, in Couverture Mutuelle colours. The form is
 * QuoteFormV2 with `leaderSkin` (same OTP → Vertikl precheck → consent →
 * acquire tail and tracking as every CM lead LP).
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
    title: "Jusqu’à 500 € par implant",
    text: (
      <>
        Le dentaire peut vite laisser un <strong>reste à charge important</strong>.
        <br />
        Certains contrats prévoient <strong>jusqu’à 500 € par implant</strong>, selon les garanties choisies.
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

/** Average 2026 prices, single person — Meilleurtaux (89,96 € / 110,62 € / 146,91 €), rounded. */
const PRICES_2026 = [
  { age: "50 – 55 ans", price: "90" },
  { age: "56 – 65 ans", price: "111" },
  { age: "66 ans et +", price: "147" },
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

const TRUST = [
  { title: "100 % gratuit", text: "Le comparatif ne vous coûte rien." },
  { title: "Sans engagement", text: "Vous restez libre de votre choix." },
  {
    title: "Courtiers immatriculés à l’ORIAS",
    text: "Des professionnels encadrés vous conseillent.",
  },
] as const;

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

export function MutuelleSeniorLanding({ className }: { className?: string }) {
  return (
    <div
      className={`flex min-h-0 flex-1 flex-col bg-white text-[#212529]${
        className ? ` ${className}` : ""
      }`}
    >
      {/* Logo + titre */}
      <header className="bg-white px-4 pb-5 pt-5 lg:pb-6 lg:pt-4">
        <div className="mx-auto flex max-w-[900px] flex-col items-center gap-5 lg:gap-3">
          <Image
            src="/logo-couverture-mutuelle.png"
            alt="Couverture Mutuelle"
            width={782}
            height={357}
            loading="eager"
            fetchPriority="high"
            className="block h-[78px] w-auto lg:h-[76px]"
          />
          <h1 className="text-center text-[1.95rem] font-bold uppercase leading-[1.3] text-[#3b0764] lg:text-[1.95rem] lg:leading-[1.25]">
            Mutuelle senior : prenez soin de votre santé en toute sérénité
          </h1>
        </div>
      </header>

      {/* Formulaire */}
      <section className="bg-[#f3efff] px-3 py-3 lg:py-2.5">
        <div
          id="devis"
          className="mx-auto max-w-[1024px] scroll-mt-2 overflow-hidden rounded-[16px] border-[5px] border-[#7c3aed] bg-white"
        >
          <p className="leader-card-bar bg-[#7c3aed] px-4 pb-3 pt-2 text-center text-[2.25rem] leading-[1.2] text-white lg:pb-2 lg:pt-1.5 lg:text-[1.95rem]">
            Obtenez votre devis
            <br />
            personnalisé en un instant !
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
            <div className="mx-auto w-full max-w-[520px] px-3 pb-6 pt-4 lg:max-w-none lg:px-0 lg:py-0">
              <QuoteFormV2 leaderSkin />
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

      {/* Tarifs 2026 (remplace « Quels tarifs pour une mutuelle senior ? ») */}
      <section className="px-4 pt-14 lg:px-8 lg:pt-16">
        <h2 className={H2}>Mutuelle senior en 2026&nbsp;: payez-vous trop cher&nbsp;?</h2>
        <p className="mx-auto mt-5 max-w-[760px] text-center text-[1.15rem] leading-[1.6] text-[#2e2e4f] lg:text-[1.25rem]">
          En 2026, le prix d’une mutuelle <strong className="text-[#2e1065]">augmente fortement avec l’âge</strong>.
          Pourtant, à garanties comparables, <strong className="text-[#2e1065]">les écarts entre assureurs peuvent être importants</strong>.
          Avant d’accepter une nouvelle hausse, vérifiez où vous vous situez.
        </p>

        <ul className="mx-auto mt-10 grid max-w-[1000px] gap-5 sm:grid-cols-3">
          {PRICES_2026.map((row) => (
            <li
              key={row.age}
              className="flex flex-col items-center rounded-[18px] border-2 border-[#ddd6fe] bg-[#f8f6ff] px-6 py-8 text-center"
            >
              <p className="text-[1.3rem] font-bold text-[#2e1065] lg:text-[1.4rem]">{row.age}</p>
              <p className="mt-3 flex items-baseline gap-1 text-[#7c3aed]">
                <span className="text-[1.6rem] font-bold">≈</span>
                <span className="text-[3.4rem] font-extrabold leading-none tracking-[-0.03em] lg:text-[3.8rem]">{row.price}</span>
                <span className="text-[1.6rem] font-bold">€</span>
              </p>
              <p className="mt-1 text-[1.05rem] font-semibold text-[#555]">par mois</p>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-4 max-w-[760px] text-center text-[0.95rem] leading-[1.5] text-[#666]">
          Prix moyens constatés en 2026 pour une personne seule (source&nbsp;: Meilleurtaux). Ce ne sont pas des tarifs garantis&nbsp;:
          votre prix dépend de votre âge, de votre lieu de vie et des garanties choisies.
        </p>

        <div className="mx-auto mt-10 max-w-[860px] rounded-[18px] border-l-[6px] border-[#7c3aed] bg-[#f3efff] px-6 py-7 lg:px-10">
          <p className="text-[1.35rem] font-bold leading-[1.3] text-[#2e1065] lg:text-[1.5rem]">
            Un prix bas, oui. Mais pas au détriment de vos besoins.
          </p>
          <p className="mt-3 text-[1.12rem] leading-[1.6] text-[#2e2e4f]">
            Certaines offres d’entrée de gamme peuvent être nettement moins chères. Mais le bon contrat est surtout celui qui
            couvre correctement vos besoins importants&nbsp;:{" "}
            <strong className="text-[#2e1065]">hospitalisation, dentaire, optique et spécialistes</strong>.
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center px-2 text-center">
          <a
            href="#devis"
            className="inline-flex min-h-[64px] w-full max-w-[420px] items-center justify-center rounded-[12px] bg-[#7c3aed] px-8 text-[1.35rem] font-bold text-white shadow-[0_14px_30px_-12px_rgba(124,58,237,0.75)] transition hover:bg-[#6d28d9]"
          >
            Comparer mon tarif
          </a>
          <p className="mt-4 max-w-[560px] text-[1.05rem] leading-[1.55] text-[#444]">
            Quelques minutes suffisent pour vérifier si votre mutuelle est encore adaptée à votre âge et à vos besoins.
          </p>
        </div>
      </section>

      {/* FAQ — design volontairement classique pour la cible senior */}
      <section className="px-4 pt-12 lg:px-8">
        <h2 className={H2}>Les questions que vous vous posez avant de changer de mutuelle</h2>
        <div className="mx-auto mt-8 grid max-w-[1100px] gap-6">
          {FAQ.map((item) => (
            <div key={item.question} className="rounded-[2px] border border-[#cfcfcf] bg-[#f4f4f4] px-5 py-6 sm:px-8 sm:py-7">
              <h3 className="text-[1.4rem] font-bold leading-[1.35] text-[#2e1065] sm:text-[1.55rem]">{item.question}</h3>
              <div className="mt-3 grid gap-3 text-[1.12rem] leading-[1.75] text-[#222] sm:text-[1.15rem] [&_strong]:text-[#2e1065]">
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

      {/* Réassurance (à la place des avis clients) */}
      <section className="px-4 pt-6 lg:px-8">
        <h2 className="text-center text-[1.9rem] font-bold text-[#2e1065]">
          Pourquoi nous faire confiance
        </h2>
        <ul className="mx-auto mt-6 grid max-w-[940px] gap-5 sm:grid-cols-3">
          {TRUST.map((item) => (
            <li
              key={item.title}
              className="rounded-[6px] border border-[#e5e5e5] bg-white px-5 py-6 text-center"
            >
              <p className="text-[1.05rem] font-bold text-[#555]">
                {item.title}
              </p>
              <p className="mt-2 text-[0.95rem] leading-[1.5] text-[#444]">
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <LightFooter />
    </div>
  );
}
