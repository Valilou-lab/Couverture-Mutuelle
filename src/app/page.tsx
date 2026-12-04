import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { HomeEditorial } from "@/components/home/HomeEditorial";
import { HomeLanding } from "@/components/landing/home/HomeLanding";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter-tranches",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mutuelle senior : faites le point gratuitement | Couverture Mutuelle",
  alternates: { canonical: "/" },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: absoluteUrl("/icon.png"),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "fr-FR",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={homeJsonLd} />
      <HomeLanding
        desktopBlurBackdrop
        className={`${inter.variable} lp-v2-type`}
        editorial={<HomeEditorial />}
        siteHome
      />
    </>
  );
}
