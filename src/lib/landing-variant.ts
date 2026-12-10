/**
 * Internal LP version tagging for ads A/B (V1 vs V2).
 * Does not change Vertikl field names, GTM conversion events, or pixels.
 * Pathname is the source of truth — no cookie, no redirect.
 */

export const PAID_LANDING_IDS = [
  "home",
  "tranches-age",
  "reste-a-charge",
  "tiktok",
  "mutuelle-senior",
  "mutuelle-senior_1",
  "mutuelle-senior_2",
  "tiktok-pierre",
  "tiktok-implant",
  "test_utm",
] as const;

export type PaidLandingId = (typeof PAID_LANDING_IDS)[number];
export type LandingVersion = "v1" | "v2";

export type LandingVariant = {
  lp_id: PaidLandingId | "other";
  lp_version: LandingVersion;
};

const BY_PATH: Record<string, LandingVariant> = {
  "/": { lp_id: "home", lp_version: "v1" },
  "/tranches-age": { lp_id: "tranches-age", lp_version: "v1" },
  "/reste-a-charge": { lp_id: "reste-a-charge", lp_version: "v1" },
  "/tiktok": { lp_id: "tiktok", lp_version: "v1" },
  "/tiktok-pierre": { lp_id: "tiktok-pierre", lp_version: "v1" },
  "/tiktok-implant": { lp_id: "tiktok-implant", lp_version: "v1" },
  "/mutuelle-senior": { lp_id: "mutuelle-senior", lp_version: "v2" },
  "/mutuelle-senior_1": { lp_id: "mutuelle-senior_1", lp_version: "v2" },
  "/mutuelle-senior_2": { lp_id: "mutuelle-senior_2", lp_version: "v2" },
  "/test_utm": { lp_id: "test_utm", lp_version: "v2" },
};

function normalizePathname(pathname: string): string {
  const trimmed = pathname.trim();
  if (!trimmed || trimmed === "/") return "/";
  try {
    if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
      return normalizePathname(new URL(trimmed).pathname);
    }
  } catch {
    /* keep raw path */
  }
  const path = trimmed.split("?")[0]?.split("#")[0] ?? trimmed;
  const stripped = path.replace(/\/+$/, "");
  return stripped || "/";
}

export function parseLandingVariant(pathname: string): LandingVariant {
  return BY_PATH[normalizePathname(pathname)] ?? { lp_id: "other", lp_version: "v1" };
}

export function isPaidLandingPath(pathname: string): boolean {
  return parseLandingVariant(pathname).lp_id !== "other";
}
