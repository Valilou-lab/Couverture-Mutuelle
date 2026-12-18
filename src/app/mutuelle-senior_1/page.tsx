import type { Metadata } from "next";
import { MutuelleSeniorLanding } from "@/components/landing/mutuelle-senior/MutuelleSeniorLanding";
import { mutuelleSenior1Hero } from "@/content/mutuelle-senior-variants";

const TITLE = "Mutuelle senior : comparez gratuitement — Couverture Mutuelle";
const DESCRIPTION =
  "Mutuelle senior : comparez gratuitement les offres adaptées après 55 ans (dentaire, optique, audition, hospitalisation). Service sans engagement.";

/** Same paid landing as `/mutuelle-senior`, with its own title and violet bar. Not indexed. */
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: false, follow: true },
};

export default function MutuelleSenior1Page() {
  return (
    <MutuelleSeniorLanding
      className="lp-mutuelle-senior lp-mutuelle-senior-1"
      hero={mutuelleSenior1Hero}
    />
  );
}
