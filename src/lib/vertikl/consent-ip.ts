/**
 * Visitor IP for Vertikl `consent_ip_address` (required on the V2 campaigns).
 *
 * Read once on the precheck, carried in the eligibility token, and reused
 * verbatim on acquire: Vertikl rejects an acquire whose fields differ from the
 * precheck, so the IP must never be re-read from the second request.
 */

const MAX_IP_LENGTH = 64;

function firstForwarded(value: string | null): string | undefined {
  if (!value) return undefined;
  const first = value.split(",")[0]?.trim();
  return first ? first : undefined;
}

/** Client IP from the proxy headers set by Vercel, or undefined. */
export function getClientIp(headers: Headers): string | undefined {
  const ip =
    firstForwarded(headers.get("x-forwarded-for")) ??
    (headers.get("x-real-ip")?.trim() || undefined) ??
    firstForwarded(headers.get("x-vercel-forwarded-for"));
  if (!ip || ip.length > MAX_IP_LENGTH) return undefined;
  return ip;
}

/**
 * IP to send on acquire: the exact value the precheck sent, or undefined when
 * the precheck sent none (including tokens issued before the IP was carried).
 */
export function acquireConsentIp(tokenIp: unknown): string | undefined {
  return typeof tokenIp === "string" && tokenIp.length > 0 ? tokenIp : undefined;
}
