/**
 * Liste des partenaires (popup + page /partenaires + mentions légales §7 +
 * politique de confidentialité §5, ancre #partenaires).
 * Modifiez simplement ce tableau pour ajouter, retirer ou corriger une entrée,
 * et mettez à jour PARTNERS_UPDATED_AT le même jour : la date est affichée
 * aux prospects et sert de preuve de la liste en vigueur.
 */
export type Partner = {
  name: string;
  orias: string;
  /** Official partner privacy / data-protection policy URL. */
  privacyPolicyUrl: string;
};

export const PARTNERS: Partner[] = [
  {
    name: "Skarlett",
    orias: "23004755",
    privacyPolicyUrl: "https://www.skarlett.fr/politique-de-confidentialite1",
  },
  {
    name: "L’Aveyronnaise",
    orias: "18001058",
    privacyPolicyUrl: "https://www.laveyronnaisedassurances.fr/",
  },
  {
    name: "Santiane",
    orias: "07006282",
    privacyPolicyUrl: "https://www.santiane.fr/politique-de-confidentialite",
  },
  {
    name: "IKI Assurances / Filiassur",
    orias: "10056778",
    privacyPolicyUrl:
      "https://iki-assurances.fr/politique-de-protection-des-donnees",
  },
];

/** Date de la dernière mise à jour de PARTNERS, affichée telle quelle. */
export const PARTNERS_UPDATED_AT = "15 décembre 2026";

export const PARTNERS_INTRO =
  "Votre demande pourra être transmise à un ou plusieurs de nos courtiers partenaires ci-dessous. Tous sont des professionnels identifiés et immatriculés.";

export const PARTNERS_INTRO_NOTE =
  "Vous savez ainsi précisément qui peut vous rappeler.";
