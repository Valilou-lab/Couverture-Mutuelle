import "server-only";

import {
  fingerprintVertiklApiKey,
  getVertiklApiMode,
  resolveVertiklAcquireEndpoint,
} from "@/lib/vertikl/fields-snapshot";

/**
 * `/test_utm` only — Vertikl step 2 (POST /api/leads) after consent.
 *
 * Body: { campaignId, fields (exact precheck object), precheck_id,
 * consent: { buyer_ids, collected_at } } — precheck_id and consent at the
 * root. Same X-API-KEY as the precheck. Logs HTTP code, status,
 * failureMessage, exclusions, precheck_id and leadId (never the key).
 * One identical retry on HTTP 503 / network error if the reservation is
 * still valid.
 */

export type TestUtmAcquireResult = {
  ok: boolean;
  httpStatus: number | null;
  status: string | null;
  failureMessage: string | null;
  leadId: string | null;
  exclusions: unknown;
  body: unknown;
};

async function postOnce(
  endpoint: string,
  apiKey: string,
  payload: unknown,
): Promise<{ httpStatus: number | null; body: Record<string, unknown> | null }> {
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": apiKey,
      },
      body: JSON.stringify(payload),
    });
    let body: Record<string, unknown> | null = null;
    try {
      body = (await response.json()) as Record<string, unknown>;
    } catch {
      body = null;
    }
    return { httpStatus: response.status, body };
  } catch (error) {
    console.error("[test-utm/acquire] network error", {
      message: error instanceof Error ? error.message : String(error),
    });
    return { httpStatus: null, body: null };
  }
}

export async function acquireTestUtmLead(input: {
  campaignId: string;
  fields: Record<string, unknown>;
  precheckId: string;
  buyerIds: readonly string[];
  collectedAt: string;
  expiresAt: string;
}): Promise<TestUtmAcquireResult> {
  const apiKey = process.env.VERTIKL_API_KEY?.trim();
  const mode = getVertiklApiMode();
  if (!apiKey) {
    console.error("[test-utm/acquire] VERTIKL_API_KEY missing");
    return {
      ok: false,
      httpStatus: null,
      status: null,
      failureMessage: "VERTIKL_API_KEY_MISSING",
      leadId: null,
      exclusions: null,
      body: null,
    };
  }
  const endpoint = resolveVertiklAcquireEndpoint(mode);
  const payload = {
    campaignId: input.campaignId,
    fields: input.fields,
    precheck_id: input.precheckId,
    consent: {
      buyer_ids: [...input.buyerIds],
      collected_at: input.collectedAt,
    },
  };

  let attempt = 1;
  let res = await postOnce(endpoint, apiKey, payload);
  const expiresMs = Date.parse(input.expiresAt);
  if (
    (res.httpStatus === 503 || res.httpStatus === null) &&
    Number.isFinite(expiresMs) &&
    Date.now() < expiresMs - 2000
  ) {
    attempt = 2;
    res = await postOnce(endpoint, apiKey, payload);
  }

  const body = res.body;
  const str = (value: unknown) => (typeof value === "string" ? value : null);
  const result: TestUtmAcquireResult = {
    ok: res.httpStatus === 200 && body?.success === true,
    httpStatus: res.httpStatus,
    status: str(body?.status),
    failureMessage: str(body?.failureMessage) ?? str(body?.message),
    leadId: str(body?.leadId),
    exclusions: body?.exclusions ?? null,
    body,
  };

  console.info("[test-utm/acquire] response", {
    endpoint,
    vertiklApiMode: mode,
    apiKey: fingerprintVertiklApiKey(apiKey),
    attempt,
    httpStatus: result.httpStatus,
    status: result.status,
    success: body?.success ?? null,
    failureMessage: result.failureMessage,
    exclusions: result.exclusions,
    precheckId: str(body?.precheck_id) ?? input.precheckId,
    leadId: result.leadId,
    buyers: body?.buyers ?? null,
    sentFieldKeys: Object.keys(input.fields).sort(),
    consentLandingPageUrl: input.fields.consent_landing_page_url ?? null,
    collectedAt: input.collectedAt,
    buyerIds: input.buyerIds,
  });

  return result;
}
