import type { Metadata } from "next";
import { TestUtmLanding } from "@/components/landing/test-utm/TestUtmLanding";

const TITLE = "Mutuelle senior : comparez gratuitement — Couverture Mutuelle";
const DESCRIPTION =
  "Mutuelle senior : comparez gratuitement les offres adaptées après 55 ans (dentaire, optique, audition, hospitalisation). Service sans engagement.";

/**
 * Test page for sending Meta UTMs to Vertikl. Same look as `/mutuelle-senior`
 * but its own form copy (`components/form/test-utm`) and its own API routes
 * (`/api/test-utm/*`), so changes here never touch the other pages.
 * Not indexed.
 */
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: false, follow: false },
};

export default function TestUtmPage() {
  return <TestUtmLanding className="lp-mutuelle-senior" />;
}
