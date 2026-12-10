import type { Metadata } from "next";
import { MutuelleSeniorLanding } from "@/components/landing/mutuelle-senior/MutuelleSeniorLanding";
import { TikTokFunnelTracker } from "@/components/landing/tiktok/TikTokFunnelTracker";
import { tiktokImplantHero } from "@/content/tiktok-implant";

const TITLE = "Mutuelle senior : comparez gratuitement — Couverture Mutuelle";
const DESCRIPTION =
  "Mutuelle senior : comparez gratuitement les offres adaptées après 55 ans (dentaire, optique, audition, hospitalisation). Service sans engagement.";

/** Same paid landing as `/tiktok`, for the dental implant ad. Not indexed. */
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: false, follow: true },
};

export default function TikTokImplantLandingPage() {
  return (
    <>
      <TikTokFunnelTracker />
      <MutuelleSeniorLanding
        className="lp-mutuelle-senior lp-tiktok-implant"
        combineEmailAndPhone
        hero={tiktokImplantHero}
      />
    </>
  );
}
