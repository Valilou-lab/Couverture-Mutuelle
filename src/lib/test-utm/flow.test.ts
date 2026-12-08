/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * /test_utm — simulated two-step Vertikl flow (fetch mocked, nothing sent).
 * Run: npx tsx --conditions=react-server --test src/lib/test-utm/flow.test.ts
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { NextRequest } from "next/server";

process.env.VERTIKL_API_KEY = "dummy-key-for-test";
process.env.VERTIKL_API_MODE = "production";

type Call = { url: string; headers: Record<string, string>; body: any };
const calls: Call[] = [];
let precheckStatus = 200;
let buyersOverride: { id: string; name: string }[] | null = null;

globalThis.fetch = (async (url: string, init: RequestInit) => {
  const body = JSON.parse(String(init.body));
  calls.push({ url, headers: init.headers as Record<string, string>, body });
  if (url.endsWith("/api/leads/precheck")) {
    if (precheckStatus === 503) {
      precheckStatus = 200;
      return new Response(JSON.stringify({ status: "TECHNICAL_ERROR", buyers: [] }), { status: 503 });
    }
    return new Response(
      JSON.stringify({
        status: "RESERVED",
        precheck_id: "pc-1",
        expires_at: new Date(Date.now() + 120_000).toISOString(),
        buyers: buyersOverride ?? [
          { id: "7bd46d26-abc0-4167-9404-bed4fe4a5754", name: "Skarlett Courtage" },
          { id: "11111111-2222-3333-4444-555555555555", name: "Inconnu SAS" },
        ],
      }),
      { status: 200 },
    );
  }
  return new Response(
    JSON.stringify({ leadId: "L1", status: "ACCEPTED", success: true, precheck_id: "pc-1", buyers: [], exclusions: [] }),
    { status: 200 },
  );
}) as typeof fetch;

const LANDING =
  "https://www.couverturemutuelle.fr/test_utm?utm_source=fb&utm_medium=paid_social&utm_campaign=c1&utm_content=a01&fbclid=XYZ";
const person = {
  firstName: "Jean",
  lastName: "Test",
  email: "jean.test@gmail.com",
  phone: "+33947382915",
  birthDate: "15/01/1955",
  postalCode: "75011",
  city: "Paris",
  coveredPersons: "moi",
  professionalStatus: "self_employed",
  alreadyInsured: "oui",
};

test("precheck and acquire send identical fields with UTMs in the URL", async () => {
  precheckStatus = 503; // first precheck fails → one retry, same key
  const { POST: eligibility } = await import("@/app/api/test-utm/eligibility/route");
  const { POST: leads } = await import("@/app/api/test-utm/leads/route");

  const eRes = await eligibility(
    new NextRequest("http://localhost/api/test-utm/eligibility", {
      method: "POST",
      body: JSON.stringify({
        ...person,
        healthInsuranceGoal: "",
        landingPageUrl: LANDING,
        consentLandingPageUrl: "https://www.couverturemutuelle.fr/test_utm",
        acquisition: { utm_source: "fb", utm_medium: "paid_social", utm_campaign: "c1", utm_content: "a01", fbclid: "XYZ" },
        idempotencyKey: "abc12345-sub",
      }),
    }),
  );
  const eJson = await eRes.json();
  assert.equal(eJson.status, "reserved", JSON.stringify(eJson));
  assert.deepEqual(eJson.partners.map((p: any) => p.name), ["Skarlett Courtage", "Inconnu SAS"]);

  const prechecks = calls.filter((c) => c.url.endsWith("/precheck"));
  assert.equal(prechecks.length, 2);
  assert.equal(prechecks[0].headers["Idempotency-Key"], prechecks[1].headers["Idempotency-Key"]);
  assert.equal(
    prechecks[1].body.fields.consent_landing_page_url,
    "https://www.couverturemutuelle.fr/test_utm?utm_source=fb&utm_medium=paid_social&utm_campaign=c1&utm_content=a01",
  );

  // Acquire with a DIFFERENT landing URL / city in the browser payload:
  // the server must still reuse the precheck fields verbatim.
  const form = {
    careNeeds: [], coveredPersons: "moi", spouseBirthDate: "", birthDate: "15/01/1955",
    familyStatus: "", postalCode: "75011", city: "Lyon", citiesOptions: [], professionalStatus: "self_employed",
    currentMutualTariff: "", healthInsuranceGoal: "", alreadyInsured: "oui", insurer: "", civility: "",
    firstName: "Jean", lastName: "Test", phone: "0947382915", email: "jean.test@gmail.com",
    whatsappAvailable: false, consent: true, partnerConsent: false,
  };
  const lRes = await leads(
    new NextRequest("http://localhost/api/test-utm/leads", {
      method: "POST",
      body: JSON.stringify({
        form,
        meta: { landingPageUrl: "https://www.couverturemutuelle.fr/autre?utm_source=zz", acquisition: { utm_source: "zz" } },
        eligibilityToken: eJson.eligibilityToken,
        displayedPartnerIds: eJson.partners.map((p: any) => p.id),
        partnerConsentGiven: true,
      }),
    }),
  );
  const lJson = await lRes.json();
  assert.equal(lJson.success, true, JSON.stringify(lJson));

  const acquire = calls.find((c) => c.url.endsWith("/api/leads"))!;
  assert.deepEqual(acquire.body.fields, prechecks[1].body.fields);
  assert.equal(JSON.stringify(acquire.body.fields), JSON.stringify(prechecks[1].body.fields));
  assert.equal(acquire.body.precheck_id, "pc-1");
  assert.deepEqual(acquire.body.consent.buyer_ids, [
    "7bd46d26-abc0-4167-9404-bed4fe4a5754",
    "11111111-2222-3333-4444-555555555555",
  ]);
  assert.match(acquire.body.consent.collected_at, /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/);
  assert.equal(acquire.headers["X-API-KEY"], prechecks[0].headers["X-API-KEY"]);
  assert.equal("consent_datetime" in acquire.body.fields, false);
  assert.equal(acquire.body.fields.professional_statut, "travailleur_non_salarié");
});

test("a tampered reservation token is refused", async () => {
  const { unwrapTestUtmReservation, wrapTestUtmReservation } = await import("./reservation");
  const tok = wrapTestUtmReservation("v2e2.x", { a: 1 });
  assert.equal(unwrapTestUtmReservation(tok).ok, true);
  const [head, mac] = [tok.slice(0, tok.lastIndexOf(".")), tok.slice(tok.lastIndexOf(".") + 1)];
  const forged = Buffer.from(JSON.stringify({ t: "v2e2.x", f: { a: 2 } })).toString("base64url");
  assert.equal(unwrapTestUtmReservation(`tu1.${forged}.${mac}`).ok, false);
  void head;
});

test("test buyer Fiore alone can be acquired on /test_utm", async () => {
  buyersOverride = [{ id: "fffff000-0000-4000-8000-000000000001", name: "Fiore" }];
  calls.length = 0;
  const { POST: eligibility } = await import("@/app/api/test-utm/eligibility/route");
  const { POST: leads } = await import("@/app/api/test-utm/leads/route");
  const eRes = await eligibility(
    new NextRequest("http://localhost/api/test-utm/eligibility", {
      method: "POST",
      body: JSON.stringify({ ...person, landingPageUrl: LANDING, acquisition: { utm_source: "fb" }, idempotencyKey: "fiore-0001" }),
    }),
  );
  const eJson = await eRes.json();
  assert.deepEqual(eJson.partners.map((p: any) => p.name), ["Fiore"]);
  const form = {
    careNeeds: [], coveredPersons: "moi", spouseBirthDate: "", birthDate: "15/01/1955",
    familyStatus: "", postalCode: "75011", city: "Paris", citiesOptions: [], professionalStatus: "self_employed",
    currentMutualTariff: "", healthInsuranceGoal: "", alreadyInsured: "oui", insurer: "", civility: "",
    firstName: "Jean", lastName: "Test", phone: "0947382915", email: "jean.test@gmail.com",
    whatsappAvailable: false, consent: true, partnerConsent: false,
  };
  const lRes = await leads(
    new NextRequest("http://localhost/api/test-utm/leads", {
      method: "POST",
      body: JSON.stringify({
        form, meta: { landingPageUrl: LANDING },
        eligibilityToken: eJson.eligibilityToken,
        displayedPartnerIds: eJson.partners.map((p: any) => p.id),
        partnerConsentGiven: true,
      }),
    }),
  );
  const lJson = await lRes.json();
  assert.equal(lJson.success, true, JSON.stringify(lJson));
  const acquire = calls.find((c) => c.url.endsWith("/api/leads"))!;
  assert.deepEqual(acquire.body.consent.buyer_ids, ["fffff000-0000-4000-8000-000000000001"]);
  buyersOverride = null;
});
