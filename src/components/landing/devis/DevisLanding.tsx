"use client";

import { useCallback, useRef, useState } from "react";
import { trackMetaFormStep } from "@/lib/meta/pixel";
import type { V2StepId } from "@/components/form/v2/v2Types";
import { QuoteFormV2 } from "@/components/form/v2/QuoteFormV2";
import { SeniorFooter } from "@/components/landing/senior/SeniorFooter";
import { SeniorHeader } from "@/components/landing/senior/SeniorHeader";
import { TranchesAgeDesktopAside } from "@/components/landing/senior/TranchesAgeDesktopAside";
import {
  RacCta,
  RacFaq,
} from "@/components/landing/reste-a-charge/ResteAChargeSections";
import { HomeHeroTitles } from "@/components/landing/home/HomeHero";
import { HomeServiceTrustLine } from "@/components/landing/home/HomeFormTrustButtons";
import { HomeHowItWorksSchema } from "@/components/landing/home/HomeHowItWorksSchema";
import { HomeLpBelowForm } from "@/components/landing/home/HomeLpBelowForm";
import { DevisSeniorNeeds } from "./DevisSeniorNeeds";

const FAQ = [
  {
    question: "Ma mutuelle augmente avec l’âge, est-ce normal ?",
    answer:
      "Oui, la plupart des contrats augmentent avec l’âge. Comparer permet de vérifier si vous payez le bon prix pour vos garanties.",
  },
  {
    question: "Puis-je être mieux remboursé en dentaire, optique et audition ?",
    answer:
      "C’est ce que le courtier compare pour vous : il vous montre, poste par poste, ce qui restera à votre charge.",
  },
  {
    question: "Le comparatif est-il vraiment gratuit ?",
    answer: "Oui, entièrement gratuit et sans engagement.",
  },
  {
    question: "Êtes-vous une mutuelle ?",
    answer:
      "Non. Nous vous mettons en relation avec des partenaires qui comparent les offres pour vous.",
  },
  {
    question: "Puis-je comparer si j’ai déjà une mutuelle ?",
    answer: "Oui. Après un an de contrat, vous pouvez changer à tout moment.",
  },
  {
    question: "Comment sont utilisées mes données ?",
    answer:
      "Uniquement pour vous proposer des offres de complémentaire santé. Vous pouvez retirer votre accord à tout moment.",
  },
] as const;

/**
 * Order of every screen of the shared V2 funnel, used only to number the
 * Meta « FormStep » event. Read-only mirror: the form itself is not changed.
 */
const DEVIS_SCREENS: V2StepId[] = [
  "currentMutualTariff",
  "coveredPersons",
  "professionalStatus",
  "birthAndPostal",
  "identity",
  "email",
  "phone",
  "phoneVerify",
  "searching",
  "eligiblePartners",
  "confirmation",
];

/** Compact so Q1 + Google avis fit above the fold on typical laptop viewports. */
const DESKTOP_H1 =
  "mx-auto max-w-[26rem] font-extrabold leading-[1.12] tracking-[-0.03em] [font-family:var(--font-inter-tranches),ui-sans-serif,sans-serif] text-[clamp(1.35rem,1.7vw,1.7rem)]";

/**
 * `/devis`: homepage `/` chrome (mobile + desktop) with QuoteFormV2 inside.
 * One form in the DOM. V2 steps, APIs and tracking stay in QuoteFormV2.
 */
export function DevisLanding({
  className,
}: {
  className?: string;
} = {}) {
  const [formFocused, setFormFocused] = useState(false);
  const onFocusChange = useCallback((focused: boolean) => {
    setFormFocused(focused);
  }, []);

  /**
   * Drop-off measurement: one Meta « FormStep » per screen reached (pixel +
   * CAPI, consent-gated in trackMetaEvent). step_key = screen id, never an answer.
   */
  const seenScreens = useRef(new Set<V2StepId>());
  const onStepChange = useCallback((step: V2StepId) => {
    if (seenScreens.current.has(step)) return;
    seenScreens.current.add(step);
    const n = DEVIS_SCREENS.indexOf(step) + 1;
    if (n < 1) return;
    trackMetaFormStep(n, step);
    if (typeof window !== "undefined") {
      const w = window as Window & { dataLayer?: Array<Record<string, unknown>> };
      if (!Array.isArray(w.dataLayer)) w.dataLayer = [];
      w.dataLayer.push({
        event: "Devis_Step_View",
        step_number: n,
        step_key: step,
        page: window.location.pathname,
      });
    }
  }, []);

  return (
    <div
      className={`main-lp-redesign flex min-h-0 flex-1 flex-col bg-white text-[18px] leading-[1.55] text-foreground${
        className ? ` ${className}` : ""
      }`}
    >
      <div className="lg:grid lg:min-h-screen lg:grid-cols-2 lg:items-stretch">
        {/*
          Desktop left column fills the viewport: title stays top,
          form+Google avis center in the white band, « Comment ça se passe »
          pins to the bottom edge of the screen.
        */}
        <div className="min-w-0 lg:flex lg:min-h-screen lg:flex-col lg:bg-white">
          <div
            className={`shrink-0 ${formFocused ? "bg-white" : "bg-[#ede9fe]"}`}
          >
            <SeniorHeader
              bordered={false}
              logoCentered={!formFocused}
              showWhatsApp={false}
              showAudienceBadge={!formFocused}
              funnelChrome={formFocused}
              showLogo={false}
              compact={!formFocused}
              backgroundClassName={
                formFocused ? "bg-white" : "bg-transparent"
              }
            />
            {!formFocused ? (
              <div className="lg:hidden">
                <div className="mx-auto w-full max-w-[640px] px-4 min-[700px]:max-w-[1000px]">
                  <HomeHeroTitles className="pb-2" />
                </div>
              </div>
            ) : null}
            {!formFocused ? (
              <div className="hidden px-6 pb-1 pt-1 text-center lg:block xl:px-10">
                <h1 className={DESKTOP_H1}>
                  <span className="block text-zinc-900">
                    Le bon tarif pour votre mutuelle
                  </span>
                  <span className="block text-[#9b4ff0]">
                    sans perdre les garanties qui comptent
                  </span>
                </h1>
              </div>
            ) : null}
          </div>

          <section className="bg-white lg:flex lg:flex-1 lg:flex-col lg:justify-center">
            <div className="mx-auto w-full max-w-[640px] px-4 min-[700px]:max-w-[1000px] lg:max-w-[34rem] lg:px-6">
              <div
                id="devis"
                className="mx-auto w-full max-w-[560px] scroll-mt-4 pb-5 pt-4 lg:max-w-none lg:pb-2 lg:pt-1.5"
              >
                <QuoteFormV2
                  onFocusChange={onFocusChange}
                  onStepChange={onStepChange}
                />
              </div>
              <div className="hidden pb-2 pt-1 lg:block">
                <HomeServiceTrustLine />
              </div>
            </div>
          </section>

          {!formFocused ? (
            <div className="mt-auto hidden shrink-0 bg-[#ede9fe] px-4 pb-5 pt-1 lg:block xl:px-8">
              <HomeHowItWorksSchema
                headingId="comment-ca-se-passe-schema-desktop"
                needsText="en 1 minute"
              />
            </div>
          ) : null}
        </div>

        <TranchesAgeDesktopAside />
      </div>

      <div className="hidden bg-white px-6 pb-16 lg:block xl:px-10">
        <DevisSeniorNeeds headingId="seniors-titre-desktop" />
        <RacFaq headingId="faq-titre-desktop" items={FAQ} />
        <RacCta label="DEVIS GRATUIT" />
      </div>

      <div className="lg:hidden">
        <HomeLpBelowForm
          showPartnerCarousel={false}
          howItWorksPastel
          showHowItWorks={!formFocused}
          serviceTrust
          needsText="en 1 minute"
        />
        <div className="mx-auto w-full max-w-[640px] px-4 pb-12 min-[700px]:max-w-[1000px]">
          <DevisSeniorNeeds headingId="seniors-titre-mobile" />
          <RacFaq headingId="faq-titre-mobile" items={FAQ} />
          <RacCta label="MON DEVIS GRATUIT" />
        </div>
      </div>

      <SeniorFooter />
    </div>
  );
}
