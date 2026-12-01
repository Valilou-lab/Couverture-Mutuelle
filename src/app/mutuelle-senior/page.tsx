import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { MutuelleSeniorLanding } from "@/components/landing/mutuelle-senior/MutuelleSeniorLanding";

/*
 * Bound to the variable name the shared V2 form CSS already reads
 * (`.lp-v2-type` desktop rules), so the whole page — form included —
 * renders in Montserrat without touching the form itself.
 */
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-inter-tranches",
  display: "swap",
});

const TITLE = "Mutuelle senior : comparez gratuitement — Couverture Mutuelle";
const DESCRIPTION =
  "Mutuelle senior : comparez gratuitement les offres adaptées après 55 ans (dentaire, optique, audition, hospitalisation). Service sans engagement.";

/** Paid landing for senior ads. Not indexed: meant for ad traffic only. */
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: false, follow: true },
};

export default function MutuelleSeniorPage() {
  return (
    <MutuelleSeniorLanding
      className={`${montserrat.variable} lp-v2-type lp-devis lp-mutuelle-senior`}
    />
  );
}
