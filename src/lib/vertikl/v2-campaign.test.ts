import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  createV2EligibilityToken,
  verifyV2EligibilityToken,
} from "@/lib/v2/eligibility-token";
import {
  resolveV2VertiklCampaign,
  TIKTOK_VERTIKL_CAMPAIGN_ID,
  V2_VERTIKL_CAMPAIGN_ID,
} from "@/lib/vertikl/v2-campaign";

describe("resolveV2VertiklCampaign", () => {
  it("sends the /tiktok landing to the TikTok campaign", () => {
    const r = resolveV2VertiklCampaign({
      consentLandingPageUrl: "https://couverturemutuelle.fr/tiktok",
    });
    assert.equal(r.campaignId, TIKTOK_VERTIKL_CAMPAIGN_ID);
    assert.equal(r.channel, "tiktok");
  });

  it("sends /tiktok-pierre to the TikTok campaign", () => {
    assert.equal(
      resolveV2VertiklCampaign({ landingPageUrl: "https://couverturemutuelle.fr/tiktok-pierre?x=1" }).campaignId,
      TIKTOK_VERTIKL_CAMPAIGN_ID,
    );
  });

  it("sends /tiktok-implant to the TikTok campaign", () => {
    assert.equal(
      resolveV2VertiklCampaign({
        consentLandingPageUrl: "https://couverturemutuelle.fr/tiktok-implant",
        landingPageUrl:
          "https://couverturemutuelle.fr/tiktok-implant?utm_source=tiktok&utm_medium=paid&utm_campaign=implant",
      }).campaignId,
      TIKTOK_VERTIKL_CAMPAIGN_ID,
    );
  });

  it("uses TikTok UTMs and ttclid on other pages", () => {
    assert.equal(
      resolveV2VertiklCampaign({ acquisition: { utm_source: "TikTok", utm_medium: "paid" } }).campaignId,
      TIKTOK_VERTIKL_CAMPAIGN_ID,
    );
    assert.equal(
      resolveV2VertiklCampaign({ landingPageUrl: "https://couverturemutuelle.fr/mutuelle-senior?ttclid=abc" }).campaignId,
      TIKTOK_VERTIKL_CAMPAIGN_ID,
    );
    assert.equal(
      resolveV2VertiklCampaign({ acquisition: { acquisition_channel: "tiktok / paid" } }).campaignId,
      TIKTOK_VERTIKL_CAMPAIGN_ID,
    );
  });

  it("keeps Meta and direct traffic on the V2 campaign", () => {
    assert.equal(
      resolveV2VertiklCampaign({
        landingPageUrl: "https://couverturemutuelle.fr/mutuelle-senior?utm_source=facebook&utm_medium=paid&fbclid=x",
        consentLandingPageUrl: "https://couverturemutuelle.fr/mutuelle-senior",
        acquisition: { utm_source: "facebook", acquisition_channel: "facebook / paid" },
      }).campaignId,
      V2_VERTIKL_CAMPAIGN_ID,
    );
    assert.equal(resolveV2VertiklCampaign({}).campaignId, V2_VERTIKL_CAMPAIGN_ID);
    assert.equal(
      resolveV2VertiklCampaign({ consentLandingPageUrl: "https://couverturemutuelle.fr/tiktokeur" }).campaignId,
      V2_VERTIKL_CAMPAIGN_ID,
    );
  });
});

describe("eligibility token carries the campaign", () => {
  const base = {
    precheckId: "p1",
    expiresAt: new Date(Date.now() + 60_000).toISOString(),
    buyerIds: ["b1"],
    partnerIds: [],
    criteria: {},
  };

  it("round-trips the TikTok campaign", () => {
    const token = createV2EligibilityToken({ ...base, campaignId: TIKTOK_VERTIKL_CAMPAIGN_ID });
    const r = verifyV2EligibilityToken(token);
    assert.ok(r.ok);
    assert.equal(r.ok && r.payload.campaignId, TIKTOK_VERTIKL_CAMPAIGN_ID);
  });

  it("drops an unknown campaign and old tokens have none", () => {
    const r1 = verifyV2EligibilityToken(createV2EligibilityToken({ ...base, campaignId: "evil" }));
    assert.ok(r1.ok && r1.payload.campaignId === undefined);
    const r2 = verifyV2EligibilityToken(createV2EligibilityToken(base));
    assert.ok(r2.ok && r2.payload.campaignId === undefined);
  });
});
