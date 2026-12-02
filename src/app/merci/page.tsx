import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { StepConfirmationV2 } from "@/components/form/v2/StepConfirmationV2";
import { SeniorFooter } from "@/components/landing/senior/SeniorFooter";
import { SeniorHeader } from "@/components/landing/senior/SeniorHeader";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter-tranches",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Merci — Couverture Mutuelle",
  description:
    "Votre demande a bien été transmise. Un conseiller vous appelle dans quelques minutes.",
  robots: { index: false, follow: false },
};

/**
 * `/merci`: thank-you page for Meta instant-form leads (form « website » link).
 * Shows the same final screen as the V2 form (StepConfirmationV2), with no broker.
 *
 * Tracking: this page must NEVER count as a conversion.
 * - No Lead / CAPI / lead_completed / SubmitForm event is sent from here.
 * - Only the site-wide PageView (root layout) fires, like on any page.
 * - Do not reuse /confirmation: that URL is the LP's Meta + Google Ads conversion.
 */
export default function MerciPage() {
  return (
    <div
      className={`${inter.variable} lp-v2-type lp-devis main-lp-redesign flex min-h-screen flex-1 flex-col bg-white text-[18px] leading-[1.55] text-foreground`}
    >
      <div className="bg-[#ede9fe]">
        <SeniorHeader
          bordered={false}
          logoCentered
          showWhatsApp={false}
          showAudienceBadge={false}
          backgroundClassName="bg-transparent"
        />
      </div>
      <main className="flex-1 bg-gradient-to-b from-[#ede9fe] to-white">
        <div className="mx-auto w-full max-w-[560px] px-4 pb-12 pt-4 sm:pt-8">
          <div className="rounded-[28px] border border-[#ddd6fe] bg-white px-4 py-4 shadow-[0_10px_30px_-18px_rgba(98,41,208,0.45)] sm:px-6 sm:py-6">
            <StepConfirmationV2
              firstName=""
              partners={[]}
              showPickupHintWithoutBroker
            />
          </div>
        </div>
      </main>
      <SeniorFooter />
    </div>
  );
}
