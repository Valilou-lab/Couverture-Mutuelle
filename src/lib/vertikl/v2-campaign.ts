/**
 * Which Vertikl campaign a V2 lead (precheck + acquire) goes to.
 *
 * Default: the Couverture Mutuelle V2 campaign (Meta landing pages).
 * TikTok traffic goes to the TikTok campaign so leads land on the TikTok API:
 * https://ebre.vertikl.app/public/campaigns/8ff4ebb1-04a9-4aa5-ae6a-17f4e18618e2/api
 *
 * The campaign is chosen once, at precheck, and carried in the eligibility token:
 * the acquire must use the same campaign as the precheck that reserved the buyers.
 */

/** Couverture Mutuelle V2 campaign — acquire after consent. */
export const V2_VERTIKL_CAMPAIGN_ID = "fed07381-9b38-4ff1-8cef-2d92d6b12989";

/** TikTok landing pages (`/tiktok`, `/tiktok-pierre`, `/tiktok-implant`) and TikTok-tagged traffic. */
export const TIKTOK_VERTIKL_CAMPAIGN_ID = "8ff4ebb1-04a9-4aa5-ae6a-17f4e18618e2";

export type V2CampaignChannel = "tiktok" | "default";

export type V2CampaignInput = {
  /** First-touch landing URL (full, with its query string). */
  landingPageUrl?: string;
  /** Page the form was submitted from (origin + pathname). */
  consentLandingPageUrl?: string;
  /** Stored first-touch acquisition (utm_*, acquisition_channel…). */
  acquisition?: Record<string, unknown>;
};

function parseUrl(raw: string | undefined): URL | null {
  const value = raw?.trim();
  if (!value) return null;
  try {
    return new URL(value, "https://couverturemutuelle.fr");
  } catch {
    return null;
  }
}

function isTikTokPath(url: URL | null): boolean {
  if (!url) return false;
  return /^\/tiktok(?:-[a-z0-9-]+)?\/?$/i.test(url.pathname);
}

function isTikTokToken(value: unknown): boolean {
  if (typeof value !== "string") return false;
  const token = value.trim().toLowerCase();
  return token === "tiktok" || token === "tt" || token.startsWith("tiktok ") || token.startsWith("tiktok/");
}

export function resolveV2VertiklCampaign(input: V2CampaignInput): {
  campaignId: string;
  channel: V2CampaignChannel;
} {
  const landing = parseUrl(input.landingPageUrl);
  const consent = parseUrl(input.consentLandingPageUrl);
  const acquisition = input.acquisition ?? {};

  const tiktok =
    isTikTokPath(consent) ||
    isTikTokPath(landing) ||
    isTikTokToken(acquisition.utm_source) ||
    isTikTokToken(landing?.searchParams.get("utm_source")) ||
    Boolean(landing?.searchParams.get("ttclid")?.trim()) ||
    isTikTokToken(
      typeof acquisition.acquisition_channel === "string"
        ? acquisition.acquisition_channel.split("/")[0]
        : undefined,
    );

  return tiktok
    ? { campaignId: TIKTOK_VERTIKL_CAMPAIGN_ID, channel: "tiktok" }
    : { campaignId: V2_VERTIKL_CAMPAIGN_ID, channel: "default" };
}

/** Campaigns a V2 eligibility token may carry (anything else falls back to the default). */
export function isKnownV2CampaignId(value: unknown): value is string {
  return value === V2_VERTIKL_CAMPAIGN_ID || value === TIKTOK_VERTIKL_CAMPAIGN_ID;
}
