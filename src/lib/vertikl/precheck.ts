import "server-only";

import { randomUUID } from "crypto";
import {
  buildVertiklRuntimeDiag,
  resolveVertiklPrecheckEndpoint,
} from "@/lib/vertikl/fields-snapshot";
import type { VertiklPriorityCare } from "@/lib/vertikl/types";
import type { V2VertiklCoreFields } from "@/lib/vertikl/v2-core-fields";

import { V2_VERTIKL_CAMPAIGN_ID } from "@/lib/vertikl/v2-campaign";

export { V2_VERTIKL_CAMPAIGN_ID };

export type VertiklPrecheckBuyer = {
  id: string;
  name: string;
};

export type VertiklPrecheckReserved = {
  status: "RESERVED";
  buyers: VertiklPrecheckBuyer[];
  precheckId: string;
  expiresAt: string;
};

export type VertiklPrecheckRefused = {
  status: "REFUSED";
  buyers: [];
  reason: string;
};

export type VertiklPrecheckTechnical = {
  status: "TECHNICAL_ERROR";
  httpStatus: number | null;
  reason: string;
};

export type VertiklPrecheckResult =
  | VertiklPrecheckReserved
  | VertiklPrecheckRefused
  | VertiklPrecheckTechnical;

/**
 * The 9 Vertikl qualification fields (see `buildV2VertiklCoreFields`) plus
 * the landing page address without query string, sent identically on acquire.
 */
export type VertiklPrecheckFields = V2VertiklCoreFields & {
  consent_landing_page_url?: string;
  /** Sent only when answered, so acquire matches the precheck qualification. */
  priority_care?: VertiklPriorityCare[];
};

type RawPrecheckBody = {
  status?: unknown;
  buyers?: unknown;
  precheck_id?: unknown;
  expires_at?: unknown;
  reason?: unknown;
  message?: unknown;
  failureMessage?: unknown;
};

function parseBuyers(raw: unknown): VertiklPrecheckBuyer[] {
  if (!Array.isArray(raw)) return [];
  const buyers: VertiklPrecheckBuyer[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const id = (item as { id?: unknown }).id;
    const name = (item as { name?: unknown }).name;
    if (typeof id !== "string" || !id.trim()) continue;
    if (typeof name !== "string" || !name.trim()) continue;
    buyers.push({ id: id.trim(), name: name.trim() });
  }
  return buyers;
}

/**
 * Vertikl precheck (reservation / buyer eligibility).
 * Server-only — never call from the browser.
 */
export async function runVertiklPrecheck(input: {
  fields: VertiklPrecheckFields;
  idempotencyKey?: string;
  /** Defaults to the V2 campaign; TikTok traffic passes the TikTok campaign. */
  campaignId?: string;
}): Promise<VertiklPrecheckResult> {
  const campaignId = input.campaignId?.trim() || V2_VERTIKL_CAMPAIGN_ID;
  const apiKey = process.env.VERTIKL_API_KEY?.trim();
  if (!apiKey) {
    console.error("[vertikl/precheck] VERTIKL_API_KEY missing");
    return {
      status: "TECHNICAL_ERROR",
      httpStatus: null,
      reason: "VERTIKL_API_KEY_MISSING",
    };
  }

  const idempotencyKey = input.idempotencyKey?.trim() || randomUUID();
  const endpoint = resolveVertiklPrecheckEndpoint();
  const runtime = buildVertiklRuntimeDiag({
    campaignId,
    kind: "precheck",
  });
  const payload = {
    campaignId,
    fields: input.fields,
  };

  console.info("[vertikl/precheck] request", {
    endpoint: runtime.endpoint,
    campaignId: runtime.campaignId,
    vertiklApiMode: runtime.vertiklApiMode,
    apiKey: runtime.apiKey,
    idempotencyKey,
    fieldKeys: Object.keys(input.fields).sort(),
  });

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": apiKey,
        "Idempotency-Key": idempotencyKey,
      },
      body: JSON.stringify(payload),
    });

    const httpStatus = response.status;
    let body: RawPrecheckBody | null = null;
    try {
      body = (await response.json()) as RawPrecheckBody;
    } catch {
      body = null;
    }

    const precheckId =
      typeof body?.precheck_id === "string" ? body.precheck_id : null;
    const expiresAt =
      typeof body?.expires_at === "string" ? body.expires_at : null;
    const reservedAt = new Date().toISOString();
    const expiresAtMs = expiresAt ? Date.parse(expiresAt) : NaN;
    const ttlMs = Number.isFinite(expiresAtMs)
      ? expiresAtMs - Date.parse(reservedAt)
      : null;

    console.info("[vertikl/precheck] response", {
      httpStatus,
      status: body?.status ?? null,
      reason: typeof body?.reason === "string" ? body.reason : null,
      buyerCount: Array.isArray(body?.buyers) ? body.buyers.length : null,
      precheckId,
      expiresAt,
      reservedAt,
      ttlMs,
      campaignId: runtime.campaignId,
      apiKey: runtime.apiKey,
      // TEMP: full Vertikl precheck body for reservation diagnosis
      rawBody: body,
    });

    if (body?.status === "RESERVED") {
      console.info("VERTIKL_PRECHECK_RESERVED", {
        precheckId,
        reservedAt,
        expiresAt,
        ttlMs,
        ttlSeconds: ttlMs != null ? Math.round(ttlMs / 1000) : null,
        buyers: parseBuyers(body.buyers),
        campaignId: runtime.campaignId,
        apiKey: runtime.apiKey,
        idempotencyKey,
        httpStatus,
        rawBody: body,
      });
    }

    if (httpStatus === 503) {
      return {
        status: "TECHNICAL_ERROR",
        httpStatus,
        reason: "TECHNICAL_ERROR",
      };
    }

    if (httpStatus === 409) {
      return {
        status: "TECHNICAL_ERROR",
        httpStatus,
        reason: "IDEMPOTENCY_CONFLICT",
      };
    }

    if (httpStatus === 401 || httpStatus === 403) {
      return {
        status: "TECHNICAL_ERROR",
        httpStatus,
        reason: `HTTP_${httpStatus}`,
      };
    }

    if (!body || typeof body.status !== "string") {
      return {
        status: "TECHNICAL_ERROR",
        httpStatus,
        reason: "INVALID_PRECHECK_BODY",
      };
    }

    if (body.status === "REFUSED") {
      return {
        status: "REFUSED",
        buyers: [],
        reason:
          typeof body.reason === "string" && body.reason.trim()
            ? body.reason.trim()
            : "precheck.refused",
      };
    }

    if (body.status === "RESERVED") {
      const buyers = parseBuyers(body.buyers);
      const precheckId =
        typeof body.precheck_id === "string" ? body.precheck_id.trim() : "";
      const expiresAt =
        typeof body.expires_at === "string" ? body.expires_at.trim() : "";
      if (!precheckId || !expiresAt) {
        return {
          status: "TECHNICAL_ERROR",
          httpStatus,
          reason: "RESERVED_MISSING_FIELDS",
        };
      }
      return {
        status: "RESERVED",
        buyers,
        precheckId,
        expiresAt,
      };
    }

    if (body.status === "TECHNICAL_ERROR") {
      return {
        status: "TECHNICAL_ERROR",
        httpStatus,
        reason: "TECHNICAL_ERROR",
      };
    }

    return {
      status: "TECHNICAL_ERROR",
      httpStatus,
      reason: `UNEXPECTED_STATUS_${body.status}`,
    };
  } catch (error) {
    console.error("[vertikl/precheck] network error", {
      reason: error instanceof Error ? error.message : "NETWORK_ERROR",
    });
    return {
      status: "TECHNICAL_ERROR",
      httpStatus: null,
      reason: "NETWORK_ERROR",
    };
  }
}
