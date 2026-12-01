"use client";

import Image from "next/image";
import Link from "next/link";
import { Glasses, HeartPulse, PiggyBank, ShieldCheck } from "lucide-react";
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

const ADVANTAGES = [
  {
    Icon: ShieldCheck,
    title: "Protection Globale de la Santé",
    text: "Une bonne mutuelle senior couvre vos besoins de santé dans leur ensemble, des soins courants à l’hospitalisation en passant par la prévention, pour que vous restiez serein.",
  },
  {
    Icon: HeartPulse,
    title: "Remboursement Dentaire Avantageux",
    text: "Les contrats pensés pour les seniors remboursent mieux les soins dentaires, notamment les prothèses, pour limiter un reste à charge souvent élevé.",
  },
  {
    Icon: PiggyBank,
    title: "Tarifs Avantageux",
    text: "En comparant, vous trouvez des contrats au bon prix, avec des garanties de qualité, pour vous soigner sans vous ruiner.",
  },
  {
    Icon: Glasses,
    title: "Stabilité des Garanties",
    text: "Une mutuelle senior adaptée garde des garanties stables tout au long du contrat, sans baisse surprise de vos niveaux de remboursement.",
  },
] as const;

const FAQ = [
  {
    question: "A qui s’adresse la mutuelle senior ?",
    answer:
      "La mutuelle senior s’adresse surtout aux personnes de 55 ans et plus qui cherchent une complémentaire santé adaptée à leurs besoins. Elle peut aussi convenir à une personne plus jeune ayant des besoins de santé particuliers.",
  },
  {
    question: "Pourquoi prendre une mutuelle senior ?",
    answer:
      "Avec l’âge, les besoins de soins augmentent. Une mutuelle senior réduit votre reste à charge et vous donne une couverture adaptée à votre âge, pour préserver votre santé et votre tranquillité d’esprit.",
  },
  {
    question: "Comment savoir combien notre mutuelle nous rembourse ?",
    answer:
      "Reportez-vous au tableau de garanties fourni par votre mutuelle. Il détaille la prise en charge de chaque dépense de santé et indique le taux de remboursement ou le forfait dont vous bénéficiez.",
  },
] as const;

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

      {/* Les avantages */}
      <section className="px-4 pt-8 lg:px-8">
        <h2 className={H2}>Les avantages</h2>
        <ul className="mx-auto mt-8 grid max-w-[1300px] gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ADVANTAGES.map(({ Icon, title, text }) => (
            <li
              key={title}
              className="flex flex-col items-center rounded-[18px] bg-white px-8 pb-10 pt-6 text-center shadow-[0_0_24px_rgba(0,0,0,0.08)]"
            >
              <span className="flex h-20 w-10 items-center justify-center rounded-full bg-[#7c3aed] text-white">
                <Icon aria-hidden className="h-6 w-6" strokeWidth={2.2} />
              </span>
              <h3 className="mt-3 text-[1.15rem] font-bold leading-[1.25] text-[#2e1065]">
                {title}
              </h3>
              <p className="mt-5 text-[0.95rem] leading-[1.85] text-[#333]">
                {text}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Tarifs */}
      <section className="px-4 pt-6 lg:px-8">
        <h2 className={H2}>Quels tarifs pour une mutuelle senior ?</h2>
        <div className="mx-auto mt-8 grid max-w-[1300px] items-center gap-6 lg:grid-cols-2">
          <Image
            src="/images/hero-couple-laptops.jpg"
            alt="Couple de seniors comparant leur mutuelle"
            width={1024}
            height={682}
            sizes="(min-width: 1024px) 640px, 100vw"
            className="h-auto w-full rounded-[22px] object-cover"
          />
          <div className="grid gap-4 text-[1rem] leading-[1.55] text-[#2e2e4f]">
            <p>
              Votre lieu d’habitation joue beaucoup dans le tarif d’une mutuelle
              senior : à garanties égales, vivre dans une grande ville coûte
              souvent plus cher qu’en zone rurale.
              <br />
              De plus, plus votre contrat contient des{" "}
              <strong>garanties renforcées,</strong> plus votre cotisation sera
              élevée.
            </p>
            <p>
              Votre <strong>âge</strong> compte aussi : la cotisation augmente
              généralement avec les années. Si vos ressources sont modestes,
              vous pouvez bénéficier de la{" "}
              <strong>Complémentaire santé solidaire (CSS).</strong>
            </p>
            <p>
              Selon les ressources annuelles de votre foyer, elle vous apporte
              une protection santé gratuite ou avec une petite participation
              financière.
            </p>
            <p>
              <strong>
                Comparer gratuitement les offres est le meilleur moyen de payer
                le juste prix.
              </strong>
            </p>
          </div>
        </div>
        <div className="pt-8">
          <DevisCta />
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 pt-10 lg:px-8">
        <h2 className={H2}>Questions fréquentes</h2>
        <div className="mx-auto mt-8 grid max-w-[1300px] gap-5 lg:grid-cols-2">
          {FAQ.map((item, index) => (
            <div
              key={item.question}
              className={`rounded-[18px] bg-[#f3f1fb] px-6 py-6 lg:px-10${
                index === FAQ.length - 1 ? " lg:col-span-2" : ""
              }`}
            >
              <h3 className="text-[1.15rem] font-bold leading-[1.3] text-[#2e1065]">
                {item.question}
              </h3>
              <p className="mt-1 text-[1.05rem] leading-[1.45] text-[#212529]">
                {item.answer}
              </p>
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
