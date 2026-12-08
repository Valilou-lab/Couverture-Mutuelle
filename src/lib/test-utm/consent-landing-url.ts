import type { LeadSubmissionMeta } from "@/lib/vertikl/types";
import { normalizeConsentLandingPageUrl } from "@/lib/vertikl/build-payload";

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

/**
 * `/test_utm` only — Vertikl `consent_landing_page_url`.
 *
 * Landing page address + the first-touch utm_* parameters (never fbclid,
 * gclid or other ids). Own copy so UTM experiments never change what the
 * other pages send.
 *
 * Built ONCE on the precheck, stored with the reservation and reused
 * verbatim on the acquire (Vertikl rule: same string in both calls).
 */
export function buildTestUtmConsentLandingPageUrl(
  meta: LeadSubmissionMeta | undefined,
): string | undefined {
  const str = (value: unknown) =>
    typeof value === "string" ? value.trim() : "";
  const base = normalizeConsentLandingPageUrl(
    str(meta?.landingPageUrl) || str(meta?.consentLandingPageUrl),
  );
  if (!base) return undefined;
  const acquisition = (meta?.acquisition ?? {}) as Record<string, unknown>;
  const params = new URLSearchParams();
  for (const key of UTM_KEYS) {
    const value = str(acquisition[key]);
    if (value) params.set(key, value.slice(0, 200));
  }
  const query = params.toString();
  return query ? `${base}?${query}` : base;
}
