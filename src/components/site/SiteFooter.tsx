"use client";

import Image from "next/image";
import Link from "next/link";
import { useCookieConsent } from "@/context/CookieConsentContext";
import { FOOTER_LEGAL_NOTICE } from "@/lib/site";

const SITE_LINKS = [
  { href: "/guides", label: "Guides" },
  { href: "/lexique", label: "Lexique" },
  { href: "/comment-ca-marche", label: "Comment ça marche" },
  { href: "/qui-sommes-nous", label: "Qui sommes-nous" },
  { href: "/partenaires", label: "Partenaires" },
] as const;

const LEGAL_LINKS = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/politique-de-confidentialite", label: "Politique de confidentialité" },
  { href: "/cookies", label: "Politique de cookies" },
  { href: "/retirer-mon-consentement", label: "Gérer mon consentement" },
] as const;

const LINK_CLASS = "text-sm text-zinc-300 transition hover:text-white";

export function SiteFooter() {
  const { openPreferences } = useCookieConsent();

  return (
    <footer className="border-t border-border bg-[#0f0f14] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <Image
            src="/logo-couverture-mutuelle-footer.png"
            alt="Couverture Mutuelle"
            width={320}
            height={320}
            className="h-28 w-auto object-contain sm:h-32"
          />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-300">
            {FOOTER_LEGAL_NOTICE}
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold">Le site</p>
          <ul className="mt-3 space-y-2">
            {SITE_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={LINK_CLASS}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold">Informations légales</p>
          <ul className="mt-3 space-y-2">
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={LINK_CLASS}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <button type="button" onClick={openPreferences} className={LINK_CLASS}>
                Gérer mes cookies
              </button>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-zinc-400 sm:px-6">
        © {new Date().getFullYear()} Couverture Mutuelle — Service gratuit ·
        Sans engagement
      </div>
    </footer>
  );
}
