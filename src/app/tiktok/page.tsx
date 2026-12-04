import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { HomeLanding } from "@/components/landing/home/HomeLanding";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter-tranches",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Couverture Mutuelle — Faites le point sur votre mutuelle",
  description:
    "Service gratuit de mise en relation avec des courtiers immatriculés ORIAS : un conseiller fait le point sur votre mutuelle santé. Sans engagement.",
  robots: { index: false, follow: true },
};

/**
 * TikTok LP — same visual as the redesigned homepage (`HomeLanding`).
 * Keeps TikTok-specific infrastructure: noindex metadata, pathname-based
 * acquisition / Vertikl campaign routing, and TikTokFunnelTracker (inside HomeLanding).
 */
export default function TikTokLandingPage() {
  return <HomeLanding className={`${inter.variable} lp-v2-type`} />;
}
