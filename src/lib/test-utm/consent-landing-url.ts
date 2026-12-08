import type { LeadSubmissionMeta } from "@/lib/vertikl/types";
import { normalizeConsentLandingPageUrl } from "@/lib/vertikl/build-payload";

/**
 * `/test_utm` only — Vertikl `consent_landing_page_url` for the test page.
 *
 * Own copy so UTM experiments never change what the other pages send.
 * Starts identical to the live pages (origin + pathname, no query string).
 * Sent identically on precheck and on acquire.
 */
export function buildTestUtmConsentLandingPageUrl(
  meta: LeadSubmissionMeta | undefined,
): string | undefined {
  const str = (value: unknown) =>
    typeof value === "string" ? value.trim() : "";
  const base = normalizeConsentLandingPageUrl(
    str(meta?.landingPageUrl) || str(meta?.consentLandingPageUrl),
  );
  return base || undefined;
}
