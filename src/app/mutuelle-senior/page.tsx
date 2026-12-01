import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { MutuelleSeniorLanding } from "@/components/landing/mutuelle-senior/MutuelleSeniorLanding";

/* Page headings and copy in Montserrat; the form uses the system font stack. */
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat-ms",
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
      className={`${montserrat.variable} lp-mutuelle-senior`}
    />
  );
}
