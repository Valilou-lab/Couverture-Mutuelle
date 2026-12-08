import type {
  V2PartnerId,
  V2RegisteredPartner,
} from "@/lib/v2/partners-registry";

/**
 * `/test_utm` only — Romain's Vertikl test buyer "Fiore", accepted on this
 * page only (not in the shared allowlist, so other pages never use it).
 */
export const FIORE_TEST_PARTNER_ID = "fiore_test" as V2PartnerId;

export const FIORE_TEST_PARTNER: V2RegisteredPartner = {
  id: FIORE_TEST_PARTNER_ID,
  name: "Fiore",
  websiteUrl: "https://www.couverturemutuelle.fr/",
  privacyPolicyUrl:
    "https://www.couverturemutuelle.fr/politique-de-confidentialite",
  contactChannels: ["phone", "email"],
  active: true,
};

export function isFioreTestBuyerName(name: string): boolean {
  return name.trim().toLowerCase().includes("fiore");
}
