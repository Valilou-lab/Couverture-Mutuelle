"use client";

import Image from "next/image";
import { PiggyBank } from "lucide-react";
import { QuoteFormV2 } from "@/components/form/v2/QuoteFormV2";
import { SeniorFooter } from "@/components/landing/senior/SeniorFooter";

/*
 * `/mutuelle-senior`: long senior landing (title, form card, advantages,
 * pricing, FAQ, reassurance). The form is the shared QuoteFormV2, unchanged:
 * same steps, Vertikl submission and tracking as every other CM lead LP.
 */

const HEADING =
  "text-center font-extrabold uppercase tracking-[-0.01em] text-[#3b0764]";
const CTA =
  "inline-flex min-h-14 items-center justify-center rounded-lg bg-[#6d28d9] px-7 text-center text-[0.95rem] font-bold uppercase tracking-[0.02em] text-white shadow-[0_10px_24px_-12px_rgba(109,40,217,0.7)] transition hover:brightness-110";

const ADVANTAGES = [
  {
    icon: "/images/Pictos/picto-soins-courant.png",
    title: "Une couverture adaptée à votre âge",
    text: "Consultations, spécialistes, hospitalisation, prévention : vos garanties sont choisies selon les soins qui comptent vraiment après 55 ans.",
  },
  {
    icon: "/images/Pictos/picto-dent.png",
    title: "Dentaire et prothèses",
    text: "Couronnes, bridges, implants : les remboursements varient beaucoup d’un contrat à l’autre. Nous vous aidons à repérer les plus solides.",
  },
  {
    icon: "/images/Pictos/picto-optique.png",
    title: "Optique et audition",
    text: "Lunettes, verres progressifs, appareils auditifs : comparez les contrats qui prennent réellement en charge ces frais.",
  },
  {
    icon: null,
    title: "Le juste prix",
    text: "Comparer plusieurs offres permet souvent de garder de bonnes garanties pour une cotisation plus légère.",
  },
] as const;

const FAQ = [
  {
    question: "À qui s’adresse une mutuelle senior ?",
    answer:
      "Aux personnes de 55 ans et plus, actives ou retraitées, qui veulent une complémentaire santé adaptée aux soins les plus fréquents à leur âge : dentaire, optique, audition et hospitalisation.",
  },
  {
    question: "Pourquoi comparer sa mutuelle à la retraite ?",
    answer:
      "À la retraite, la mutuelle d’entreprise prend généralement fin et les cotisations augmentent avec l’âge. Comparer permet de garder de bonnes garanties sans payer plus que nécessaire.",
  },
  {
    question: "Comment savoir ce que ma mutuelle me rembourse ?",
    answer:
      "Reportez-vous au tableau de garanties de votre contrat : il indique, pour chaque soin, le taux ou le forfait remboursé. Un conseiller peut aussi vous l’expliquer gratuitement.",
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

function DevisCta({ label }: { label: string }) {
  return (
    <div className="flex justify-center px-4">
      <a href="#devis" className={CTA}>
        {label}
      </a>
    </div>
  );
}

export function MutuelleSeniorLanding({ className }: { className?: string }) {
  return (
    <div
      className={`flex min-h-0 flex-1 flex-col bg-white text-[17px] leading-[1.6] text-zinc-800${
        className ? ` ${className}` : ""
      }`}
    >
      {/* 1. Logo + title */}
      <header className="bg-white px-4 pb-5 pt-5 lg:pb-6 lg:pt-4">
        <div className="mx-auto flex max-w-[900px] flex-col items-center gap-4 lg:gap-3">
          <Image
            src="/logo-couverture-mutuelle.png"
            alt="Couverture Mutuelle"
            width={782}
            height={357}
            loading="eager"
            fetchPriority="high"
            className="block h-14 w-auto lg:h-14"
          />
          <h1
            className={`${HEADING} text-[1.55rem] leading-[1.2] lg:text-[1.9rem] lg:leading-[1.25]`}
          >
            Mutuelle senior : protégez votre santé
            <span className="block text-[#6d28d9]">
              sans payer trop cher
            </span>
          </h1>
        </div>
      </header>

      {/* 2. Form card */}
      <section className="bg-[#f3efff] px-3 py-3 lg:px-6 lg:py-3">
        <div
          id="devis"
          className="mx-auto max-w-[1024px] scroll-mt-2 overflow-hidden rounded-[22px] border-[5px] border-[#6d28d9] bg-white"
        >
          <p className="bg-[#6d28d9] px-4 pb-4 pt-3 text-center text-[1.45rem] font-semibold leading-[1.25] text-white lg:pb-3 lg:pt-2.5 lg:text-[1.75rem]">
            Obtenez votre devis
            <span className="block">personnalisé en quelques clics !</span>
          </p>
          <div className="lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-4 lg:px-8 lg:py-4">
            <div className="hidden justify-center lg:flex">
              <Image
                src="/images/mascotte-sourit-et-salue.png"
                alt=""
                width={1536}
                height={1024}
                sizes="360px"
                className="h-auto w-[340px] max-w-full"
              />
            </div>
            <div className="mx-auto w-full max-w-[560px] px-3 pb-4 pt-3 lg:px-0 lg:py-0">
              <QuoteFormV2 />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Advantages */}
      <section className="px-4 pb-4 pt-10 lg:px-8 lg:pt-12">
        <h2 className={`${HEADING} text-[1.6rem] lg:text-[2.1rem]`}>
          Les avantages
        </h2>
        <ul className="mx-auto mt-6 grid max-w-[1300px] gap-5 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4 lg:gap-6">
          {ADVANTAGES.map((item) => (
            <li
              key={item.title}
              className="flex flex-col items-center rounded-2xl bg-white px-6 pb-7 pt-6 text-center shadow-[0_6px_28px_-8px_rgba(59,7,100,0.18)]"
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#ede9fe]">
                {item.icon ? (
                  <Image
                    src={item.icon}
                    alt=""
                    width={1080}
                    height={1080}
                    sizes="56px"
                    className="h-14 w-14"
                  />
                ) : (
                  <PiggyBank
                    aria-hidden
                    className="h-11 w-11 text-[#7c3aed]"
                    strokeWidth={2.2}
                  />
                )}
              </span>
              <h3 className="mt-4 text-[1.1rem] font-bold leading-[1.3] text-[#3b0764]">
                {item.title}
              </h3>
              <p className="mt-3 text-[0.95rem] leading-[1.7] text-zinc-700">
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Pricing */}
      <section className="px-4 pt-10 lg:px-8 lg:pt-12">
        <h2 className={`${HEADING} text-[1.6rem] leading-[1.25] lg:text-[2.1rem]`}>
          Quel prix pour une mutuelle senior ?
        </h2>
        <div className="mx-auto mt-6 grid max-w-[1300px] items-center gap-6 lg:mt-8 lg:grid-cols-2 lg:gap-8">
          <Image
            src="/images/hero-couple-laptops.jpg"
            alt="Couple de seniors comparant leur mutuelle sur ordinateur"
            width={1024}
            height={682}
            sizes="(min-width: 1024px) 640px, 100vw"
            className="h-auto w-full rounded-2xl object-cover"
          />
          <div className="grid gap-4 text-[1rem] leading-[1.65] text-zinc-700">
            <p>
              Le tarif d’une mutuelle senior dépend surtout de{" "}
              <strong className="text-[#3b0764]">
                votre âge, de votre lieu d’habitation
              </strong>{" "}
              et du niveau de garanties choisi. À garanties égales, une grande
              ville coûte souvent plus cher qu’une zone rurale.
            </p>
            <p>
              Plus les garanties sont{" "}
              <strong className="text-[#3b0764]">renforcées</strong> (dentaire,
              optique, hospitalisation), plus la cotisation augmente.
              L’essentiel est de payer pour ce dont vous avez vraiment besoin.
            </p>
            <p>
              Si vos revenus sont modestes, la{" "}
              <strong className="text-[#3b0764]">
                Complémentaire santé solidaire (CSS)
              </strong>{" "}
              peut prendre en charge tout ou partie de votre complémentaire
              santé.
            </p>
            <p className="font-bold text-[#3b0764]">
              Le comparatif est gratuit et sans engagement : vous voyez les
              offres avant de décider.
            </p>
          </div>
        </div>
        <div className="pt-8">
          <DevisCta label="J’obtiens mon devis en quelques clics" />
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="px-4 pt-12 lg:px-8">
        <h2 className={`${HEADING} text-[1.6rem] lg:text-[2.1rem]`}>
          Questions fréquentes
        </h2>
        <div className="mx-auto mt-6 grid max-w-[1300px] gap-5 lg:mt-8 lg:grid-cols-2">
          {FAQ.map((item, index) => (
            <div
              key={item.question}
              className={`rounded-2xl bg-[#f5f3ff] px-6 py-6 lg:px-10${
                index === FAQ.length - 1 ? " lg:col-span-2" : ""
              }`}
            >
              <h3 className="text-[1.1rem] font-bold leading-[1.35] text-[#3b0764]">
                {item.question}
              </h3>
              <p className="mt-1.5 text-[1rem] leading-[1.6] text-zinc-800">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-[640px] text-center font-bold leading-[1.6] text-zinc-900">
          D’autres questions ?
          <span className="block">
            Un conseiller vous accompagne gratuitement.
          </span>
        </p>
        <div className="pt-6">
          <DevisCta label="J’obtiens mon devis en quelques clics" />
        </div>
      </section>

      {/* 6. Reassurance */}
      <section className="px-4 pb-14 pt-12 lg:px-8">
        <h2 className="text-center text-[1.5rem] font-bold text-[#3b0764] lg:text-[1.9rem]">
          Pourquoi passer par Couverture Mutuelle ?
        </h2>
        <ul className="mx-auto mt-6 grid max-w-[960px] gap-4 sm:grid-cols-3">
          {TRUST.map((item) => (
            <li
              key={item.title}
              className="flex flex-col items-center rounded-xl border border-zinc-200 bg-white px-5 py-6 text-center"
            >
              <Image
                src="/images/Pictos/picto-check-vert.webp"
                alt=""
                width={128}
                height={128}
                sizes="40px"
                className="h-10 w-10"
              />
              <p className="mt-3 text-[1.05rem] font-bold text-[#3b0764]">
                {item.title}
              </p>
              <p className="mt-1 text-[0.95rem] text-zinc-600">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <SeniorFooter />
    </div>
  );
}
