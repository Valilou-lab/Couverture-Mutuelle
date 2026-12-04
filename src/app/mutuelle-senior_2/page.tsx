import type { Metadata } from "next";
import { MutuelleSeniorLanding } from "@/components/landing/mutuelle-senior/MutuelleSeniorLanding";

const TITLE = "Mutuelle senior : comparez gratuitement — Couverture Mutuelle";
const DESCRIPTION =
  "Mutuelle senior : comparez gratuitement les offres adaptées après 55 ans (dentaire, optique, audition, hospitalisation). Service sans engagement.";

/** Same paid landing as `/mutuelle-senior`. Not indexed. */
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: false, follow: true },
};

export default function MutuelleSenior2Page() {
  return <MutuelleSeniorLanding className="lp-mutuelle-senior" />;
}
