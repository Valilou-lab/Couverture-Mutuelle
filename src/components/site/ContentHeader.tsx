import Image from "next/image";
import Link from "next/link";

const LINKS = [
  { href: "/guides", label: "Guides" },
  { href: "/lexique", label: "Lexique" },
  { href: "/comment-ca-marche", label: "Comment ça marche" },
  { href: "/qui-sommes-nous", label: "Qui sommes-nous" },
] as const;

export function ContentHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#ede9fe] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="shrink-0" aria-label="Couverture Mutuelle">
          <Image
            src="/logo-couverture-mutuelle.png"
            alt="Couverture Mutuelle"
            width={280}
            height={72}
            priority
            className="h-9 w-auto object-contain object-left sm:h-12"
          />
        </Link>
        <nav
          aria-label="Pages du site"
          className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2"
        >
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#3b0764] hover:text-[#6d28d9]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#devis"
            className="inline-flex min-h-10 items-center rounded-full bg-[#6d28d9] px-4 text-sm font-semibold text-white hover:bg-[#5b21b6]"
          >
            Faire le point
          </Link>
        </nav>
      </div>
    </header>
  );
}
