import type { Metadata } from "next";
import { MutuelleSeniorLanding } from "@/components/landing/mutuelle-senior/MutuelleSeniorLanding";
import { TikTokFunnelTracker } from "@/components/landing/tiktok/TikTokFunnelTracker";
import {
  tiktokPierreContactNotice,
  tiktokPierreContactTitle,
  tiktokPierreHero,
} from "@/content/tiktok-pierre";

const TITLE = "Mutuelle senior : comparez gratuitement — Couverture Mutuelle";
const DESCRIPTION =
  "Mutuelle senior : comparez gratuitement les offres adaptées après 55 ans (dentaire, optique, audition, hospitalisation). Service sans engagement.";

/** Same paid landing as `/tiktok`, for the Pierre ad. Not indexed. */
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: false, follow: true },
};

export default function TikTokPierreLandingPage() {
  return (
    <>
      <TikTokFunnelTracker />
      <MutuelleSeniorLanding
        className="lp-mutuelle-senior lp-tiktok-pierre"
        combineEmailAndPhone
        askCareNeedsFirst
        skipCurrentMutualTariff
        contactStepTitle={tiktokPierreContactTitle}
        contactStepNotice={tiktokPierreContactNotice}
        hero={tiktokPierreHero}
      />
    </>
  );
}
