import "server-only";

import { createHmac, timingSafeEqual } from "crypto";

/**
 * `/test_utm` only — carries the EXACT `fields` object sent on the Vertikl
 * precheck to the acquire call, so step 2 never rebuilds them (Vertikl rule:
 * identical keys and values in both calls).
 *
 * The token wraps the normal V2 eligibility token. It is signed (HMAC) so the
 * browser cannot change the stored fields between the two calls.
 */

const PREFIX = "tu1.";

type Envelope = {
  /** Inner V2 eligibility token (`v2e2.…`). */
  t: string;
  /** Exact precheck `fields`, reused verbatim on acquire. */
  f: Record<string, unknown>;
  /** /test_utm-only partner ids (e.g. "fiore_test"), not in the shared registry. */
  p?: string[];
};

function secret(): string {
  return (
    process.env.TEST_UTM_TOKEN_SECRET?.trim() ||
    process.env.VERTIKL_API_KEY?.trim() ||
    ""
  );
}

function sign(body: string): string {
  return createHmac("sha256", `test-utm:${secret()}`)
    .update(body)
    .digest("base64url");
}

export function wrapTestUtmReservation(
  innerToken: string,
  precheckFields: Record<string, unknown>,
  localPartnerIds: string[] = [],
): string {
  const body = Buffer.from(
    JSON.stringify({
      t: innerToken,
      f: precheckFields,
      ...(localPartnerIds.length ? { p: localPartnerIds } : {}),
    } satisfies Envelope),
    "utf8",
  ).toString("base64url");
  return `${PREFIX}${body}.${sign(body)}`;
}

export function unwrapTestUtmReservation(
  token: unknown,
):
  | {
      ok: true;
      innerToken: string;
      precheckFields: Record<string, unknown>;
      localPartnerIds: string[];
    }
  | { ok: false; reason: "malformed" | "bad_signature" } {
  if (typeof token !== "string" || !token.startsWith(PREFIX)) {
    return { ok: false, reason: "malformed" };
  }
  const rest = token.slice(PREFIX.length);
  const dot = rest.lastIndexOf(".");
  if (dot <= 0) return { ok: false, reason: "malformed" };
  const body = rest.slice(0, dot);
  const mac = rest.slice(dot + 1);
  const expected = sign(body);
  const a = Buffer.from(mac);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return { ok: false, reason: "bad_signature" };
  }
  try {
    const parsed = JSON.parse(
      Buffer.from(body, "base64url").toString("utf8"),
    ) as Partial<Envelope>;
    if (
      typeof parsed.t !== "string" ||
      !parsed.f ||
      typeof parsed.f !== "object" ||
      Array.isArray(parsed.f)
    ) {
      return { ok: false, reason: "malformed" };
    }
    const localPartnerIds = Array.isArray(parsed.p)
      ? parsed.p.filter((id): id is string => typeof id === "string")
      : [];
    return {
      ok: true,
      innerToken: parsed.t,
      precheckFields: parsed.f,
      localPartnerIds,
    };
  } catch {
    return { ok: false, reason: "malformed" };
  }
}
