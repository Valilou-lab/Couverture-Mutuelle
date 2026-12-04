import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/site/ContentPage";

const TITLE =
  "Comment fonctionne Couverture Mutuelle ? Mise en relation avec un courtier ORIAS";
const DESCRIPTION =
  "Ce qui se passe après votre demande, qui vous rappelle, comment nous sommes rémunérés et comment vos données sont protégées.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/comment-ca-marche" },
};

export default function CommentCaMarchePage() {
  return (
    <ContentPage
      title="Comment fonctionne Couverture Mutuelle"
      intro="Couverture Mutuelle est un service gratuit de mise en relation. Vous nous décrivez votre situation, et un courtier partenaire, immatriculé à l’ORIAS, vous rappelle pour faire le point sur votre mutuelle. Voici exactement ce qui se passe, étape par étape."
    >
      <div className="space-y-8 text-sm leading-relaxed text-zinc-600 sm:text-base">
        <section>
          <h2 className="text-xl font-extrabold text-[#3b0764]">
            Ce que nous sommes, et ce que nous ne sommes pas
          </h2>
          <p className="mt-3">
            Couverture Mutuelle n’est ni assureur ni courtier. Nous ne vendons
            pas de contrat et nous ne vous recommandons pas d’offre. Notre
            rôle : vous aider à comprendre votre mutuelle grâce à nos guides,
            et vous mettre en relation avec un professionnel habilité si vous
            le souhaitez.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#3b0764]">
            Étape 1 — Vous remplissez le formulaire
          </h2>
          <p className="mt-3">
            Vous indiquez votre âge, votre situation et ce qui compte le plus
            pour vous. Cela prend environ deux minutes. Aucune information
            bancaire n’est demandée.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#3b0764]">
            Étape 2 — Vous choisissez d’être recontacté(e)
          </h2>
          <p className="mt-3">
            Avant tout envoi, vous voyez quels partenaires peuvent recevoir
            votre demande et vous donnez, ou non, votre accord. Sans votre
            consentement, rien n’est transmis.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#3b0764]">
            Étape 3 — Un courtier vous rappelle
          </h2>
          <p className="mt-3">
            Un courtier partenaire vous contacte en 5 minutes. Il fait le point
            sur vos garanties actuelles, vos besoins et votre budget, puis peut
            vous présenter des solutions adaptées.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#3b0764]">
            Étape 4 — Vous décidez
          </h2>
          <p className="mt-3">
            Vous restez entièrement libre. Vous pouvez garder votre mutuelle
            actuelle, demander à réfléchir ou changer. Les garanties et tarifs
            définitifs sont ceux fixés par l’assureur dans le contrat proposé.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#3b0764]">
            Qui sont nos partenaires ?
          </h2>
          <p className="mt-3">
            Uniquement des courtiers en assurance immatriculés à l’ORIAS
            (registre unique des intermédiaires en assurance). Leur nom et leur
            numéro sont publiés sur notre page{" "}
            <Link href="/partenaires" className="font-semibold text-[#6d28d9] hover:underline">
              Partenaires
            </Link>{" "}
            et vérifiables sur{" "}
            <a
              href="https://www.orias.fr"
              className="font-semibold text-[#6d28d9] hover:underline"
            >
              orias.fr
            </a>
            .
          </p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#3b0764]">
            Comment sommes-nous rémunérés ?
          </h2>
          <p className="mt-3">
            Le service est gratuit pour vous. Couverture Mutuelle est rémunérée
            par ses partenaires dans le cadre de ses relations commerciales avec
            eux. Cette rémunération ne change rien au prix de votre contrat.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-extrabold text-[#3b0764]">Vos données</h2>
          <p className="mt-3">
            Vos informations servent uniquement à traiter votre demande. Vous
            pouvez retirer votre consentement à tout moment depuis la page{" "}
            <Link
              href="/retirer-mon-consentement"
              className="font-semibold text-[#6d28d9] hover:underline"
            >
              Retirer mon consentement
            </Link>
            . Le détail figure dans notre{" "}
            <Link
              href="/politique-de-confidentialite"
              className="font-semibold text-[#6d28d9] hover:underline"
            >
              politique de confidentialité
            </Link>
            .
          </p>
        </section>
        <Link
          href="/#devis"
          className="inline-flex min-h-11 items-center rounded-full bg-[#6d28d9] px-5 text-sm font-semibold text-white hover:bg-[#5b21b6]"
        >
          Faire le point sur ma mutuelle →
        </Link>
      </div>
    </ContentPage>
  );
}
