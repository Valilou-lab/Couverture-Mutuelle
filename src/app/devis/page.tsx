import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { DevisLanding } from "@/components/landing/devis/DevisLanding";

const TITLE = "Devis mutuelle — Couverture Mutuelle";
const DESCRIPTION =
  "Service gratuit de mise en relation avec des courtiers immatriculés ORIAS : un conseiller fait le point sur votre mutuelle santé. Sans engagement.";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter-tranches",
  display: "swap",
});

/**
 * Future production LP at /devis.
 * Scaffold only on Preview — noindex until go-live.
 */
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: false, follow: false },
};

export default function DevisPage() {
  return <DevisLanding className={`${inter.variable} lp-v2-type lp-devis`} />;
}
