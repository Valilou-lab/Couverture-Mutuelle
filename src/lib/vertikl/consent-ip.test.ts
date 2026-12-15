import { test } from "node:test";
import assert from "node:assert/strict";
import { acquireConsentIp, getClientIp } from "./consent-ip";
import {
  createV2EligibilityToken,
  verifyV2EligibilityToken,
} from "@/lib/v2/eligibility-token";

test("getClientIp takes the first x-forwarded-for address", () => {
  const headers = new Headers({ "x-forwarded-for": "203.0.113.7, 10.0.0.1" });
  assert.equal(getClientIp(headers), "203.0.113.7");
});

test("getClientIp falls back to x-real-ip, then x-vercel-forwarded-for", () => {
  assert.equal(
    getClientIp(new Headers({ "x-real-ip": "198.51.100.2" })),
    "198.51.100.2",
  );
  assert.equal(
    getClientIp(new Headers({ "x-vercel-forwarded-for": "2001:db8::1" })),
    "2001:db8::1",
  );
});

test("getClientIp returns undefined without proxy headers or for junk", () => {
  assert.equal(getClientIp(new Headers()), undefined);
  assert.equal(
    getClientIp(new Headers({ "x-forwarded-for": "x".repeat(200) })),
    undefined,
  );
});

test("acquire reuses the precheck IP and omits it when none was sent", () => {
  assert.equal(acquireConsentIp("203.0.113.7"), "203.0.113.7");
  assert.equal(acquireConsentIp(""), undefined);
  assert.equal(acquireConsentIp(undefined), undefined);
});

test("the precheck IP survives the eligibility token round trip", () => {
  const token = createV2EligibilityToken({
    precheckId: "pc-1",
    expiresAt: new Date(Date.now() + 120_000).toISOString(),
    buyerIds: ["buyer-1"],
    partnerIds: [],
    criteria: {},
    ipAddress: "203.0.113.7",
  });
  const result = verifyV2EligibilityToken(token);
  assert.equal(result.ok, true);
  assert.equal(result.ok && result.payload.ipAddress, "203.0.113.7");
});
