import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import type {
  CoveredPersonId,
  ProfessionalStatusId,
} from "@/components/form/types";
import {
  PHONE_VERIFY_COOKIE,
  normalizePhoneForProof,
  verifyPhoneProofToken,
} from "@/lib/phone-verify-proof";
import { createV2EligibilityToken } from "@/lib/v2/eligibility-token";
import { wrapTestUtmReservation } from "@/lib/test-utm/reservation";
import {
  FIORE_TEST_PARTNER_ID,
  isFioreTestBuyerName,
} from "@/lib/test-utm/test-buyers";
import { mapVertiklBuyerToDisplay } from "@/lib/v2/vertikl-buyer-map";
import { buildTestUtmConsentLandingPageUrl as buildConsentLandingPageUrl } from "@/lib/test-utm/consent-landing-url";
import {
  buildVertiklRuntimeDiag,
  storePrecheckFieldsSnapshot,
} from "@/lib/vertikl/fields-snapshot";
import { VertiklMappingError } from "@/lib/vertikl/mappers";
import { requiresSmsPhoneVerification } from "@/lib/vertikl/normalize";
import {
  runVertiklPrecheck,
  V2_VERTIKL_CAMPAIGN_ID,
} from "@/lib/vertikl/precheck";
import {
  buildV2VertiklCoreFields,
  listFieldNames,
  V2_VERTIKL_CORE_FIELD_KEYS,
} from "@/lib/vertikl/v2-core-fields";

export const runtime = "nodejs";

type EligibilityBody = {
  firstName?: unknown;
  lastName?: unknown;
  email?: unknown;
  phone?: unknown;
  birthDate?: unknown;
  postalCode?: unknown;
  city?: unknown;
  coveredPersons?: unknown;
  professionalStatus?: unknown;
  alreadyInsured?: unknown;
  healthInsuranceGoal?: unknown;
  landingPageUrl?: unknown;
  consentLandingPageUrl?: unknown;
  acquisition?: unknown;
  /** Stable per form submission — used as Vertikl Idempotency-Key. */
  idempotencyKey?: unknown;
};

/**
 * V2 eligibility for `/devis`.
 * Front → this route → Vertikl precheck. Never expose Vertikl to the browser.
 */
export async function POST(request: NextRequest) {
  let body: EligibilityBody = {};
  try {
    body = (await request.json()) as EligibilityBody;
  } catch {
    body = {};
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phoneRaw = typeof body.phone === "string" ? body.phone.trim() : "";
  // Same normalizer as createPhoneVerifyProof / verifyPhoneProofToken (06 ↔ +336).
  const phone = normalizePhoneForProof(phoneRaw) || phoneRaw;

  console.info("[api/test-utm/eligibility] request received", {
    hasEmail: Boolean(email),
    hasPhone: Boolean(phone),
    hasFirstName:
      typeof body.firstName === "string" && Boolean(body.firstName.trim()),
    hasLastName:
      typeof body.lastName === "string" && Boolean(body.lastName.trim()),
    hasBirthDate: typeof body.birthDate === "string" && Boolean(body.birthDate),
    hasPostalCode:
      typeof body.postalCode === "string" && Boolean(body.postalCode),
  });

  if (!email || !phone.startsWith("+33")) {
    return NextResponse.json(
      {
        eligible: false,
        status: "technical_error",
        partners: [],
        eligibilityToken: null,
        reason: "invalid_contact",
      },
      { status: 400 },
    );
  }

  // Same gate as /api/v2/leads: 06/07 require a signed OTP proof bound to this phone.
  // Landlines bypass. verifyPhoneProofToken rejects number A cookie used with number B.
  if (requiresSmsPhoneVerification(phone)) {
    const phoneProof = request.cookies.get(PHONE_VERIFY_COOKIE)?.value;
    const phoneVerified = verifyPhoneProofToken(phoneProof, phone);
    console.info("[api/test-utm/eligibility] phone proof gate", {
      required: true,
      hasCookie: Boolean(phoneProof),
      phoneVerified,
      phonePrefix: phone.slice(0, 6),
    });
    if (!phoneVerified) {
      console.info("[api/test-utm/eligibility] phone not verified");
      return NextResponse.json(
        {
          eligible: false,
          status: "technical_error",
          partners: [],
          eligibilityToken: null,
          reason: "phone_not_verified",
        },
        { status: 403 },
      );
    }
  }

  let fields;
  try {
    fields = buildV2VertiklCoreFields({
      firstName: typeof body.firstName === "string" ? body.firstName : "",
      lastName: typeof body.lastName === "string" ? body.lastName : "",
      phone,
      email,
      birthDate: typeof body.birthDate === "string" ? body.birthDate : "",
      postalCode: typeof body.postalCode === "string" ? body.postalCode : "",
      alreadyInsured:
        body.alreadyInsured === "oui" || body.alreadyInsured === "non"
          ? body.alreadyInsured
          : "",
      coveredPersons:
        typeof body.coveredPersons === "string"
          ? (body.coveredPersons as CoveredPersonId | "")
          : "",
      professionalStatus:
        typeof body.professionalStatus === "string"
          ? (body.professionalStatus as ProfessionalStatusId | "")
          : "",
    });
  } catch (error) {
    const reason =
      error instanceof VertiklMappingError
        ? "invalid_qualification"
        : "invalid_qualification";
    console.info("[api/test-utm/eligibility] core fields mapping failed", {
      reason,
      message: error instanceof Error ? error.message : String(error),
    });
    return NextResponse.json(
      {
        eligible: false,
        status: "technical_error",
        partners: [],
        eligibilityToken: null,
        reason,
      },
      { status: 400 },
    );
  }

  console.info("[api/test-utm/eligibility] precheck field names", {
    fieldNames: listFieldNames(fields as Record<string, unknown>),
    expectedCoreKeys: [...V2_VERTIKL_CORE_FIELD_KEYS],
    coreKeyCount: V2_VERTIKL_CORE_FIELD_KEYS.length,
  });

  const criteria: Record<string, unknown> = {
    firstName: typeof body.firstName === "string" ? body.firstName : "",
    lastName: typeof body.lastName === "string" ? body.lastName : "",
    email,
    phone,
    birthDate: typeof body.birthDate === "string" ? body.birthDate : "",
    postalCode: typeof body.postalCode === "string" ? body.postalCode : "",
    city: typeof body.city === "string" ? body.city : "",
    coveredPersons:
      typeof body.coveredPersons === "string" ? body.coveredPersons : "",
    professionalStatus:
      typeof body.professionalStatus === "string"
        ? body.professionalStatus
        : "",
    alreadyInsured:
      typeof body.alreadyInsured === "string" ? body.alreadyInsured : "",
  };

  // Origin + pathname only. Same value is stored and reused on acquire.
  const consentLandingPageUrl = buildConsentLandingPageUrl({
    landingPageUrl:
      typeof body.landingPageUrl === "string"
        ? body.landingPageUrl.slice(0, 2000)
        : undefined,
    consentLandingPageUrl:
      typeof body.consentLandingPageUrl === "string"
        ? body.consentLandingPageUrl.slice(0, 2000)
        : undefined,
    acquisition:
      body.acquisition && typeof body.acquisition === "object"
        ? (body.acquisition as Record<string, string>)
        : undefined,
  });
  // Built ONCE here; stored in the signed reservation token and reused
  // verbatim on acquire (never rebuilt). No consent date, no random id.
  const precheckFields = {
    ...fields,
    // Vertikl campaign doc: ENUM value is "travailleur_non_salarié".
    ...((fields.professional_statut as string) === "travailleur non salarié"
      ? { professional_statut: "travailleur_non_salarié" as never }
      : {}),
    ...(consentLandingPageUrl
      ? { consent_landing_page_url: consentLandingPageUrl }
      : {}),
  };

  // One stable Idempotency-Key per form submission (sent by the browser),
  // reused for the retry below so a resend never books a second slot.
  const rawKey =
    typeof body.idempotencyKey === "string" ? body.idempotencyKey.trim() : "";
  const idempotencyKey = /^[A-Za-z0-9-]{8,80}$/.test(rawKey)
    ? `test-utm-${rawKey}`
    : randomUUID();

  let precheck = await runVertiklPrecheck({
    fields: precheckFields,
    idempotencyKey,
  });
  if (precheck.status === "TECHNICAL_ERROR" && precheck.httpStatus === 503) {
    console.info("[api/test-utm/eligibility] precheck 503, retry same key", {
      idempotencyKey,
    });
    precheck = await runVertiklPrecheck({
      fields: precheckFields,
      idempotencyKey,
    });
  }

  if (precheck.status === "TECHNICAL_ERROR") {
    console.error("[api/test-utm/eligibility] technical error", {
      reason: precheck.reason,
      httpStatus: precheck.httpStatus,
    });
    return NextResponse.json(
      {
        eligible: false,
        status: "technical_error",
        partners: [],
        eligibilityToken: null,
        reason: precheck.reason,
      },
      { status: 503 },
    );
  }

  if (precheck.status === "REFUSED") {
    console.info("[api/test-utm/eligibility] no eligible partner", {
      reason: precheck.reason,
    });
    return NextResponse.json({
      eligible: false,
      status: "no_eligible_partner",
      partners: [],
      eligibilityToken: null,
      reason: precheck.reason,
    });
  }

  // RESERVED
  // /test_utm safety: test leads must never reach a real broker. If Vertikl
  // reserves any buyer other than the test buyer "Fiore", stop here: no
  // consent screen, no finalization (the reservation simply expires, nothing
  // is acquired or sold). Buyers are never filtered (Vertikl rule).
  const realBuyers = precheck.buyers.filter(
    (buyer) => !isFioreTestBuyerName(buyer.name),
  );
  if (realBuyers.length > 0) {
    console.warn("[api/test-utm/eligibility] real buyer reserved, test stopped", {
      precheckId: precheck.precheckId,
      buyers: precheck.buyers,
      consentLandingPageUrl: consentLandingPageUrl ?? null,
    });
    return NextResponse.json({
      eligible: false,
      status: "no_eligible_partner",
      partners: [],
      eligibilityToken: null,
      reason: "test_utm_real_buyer_blocked",
    });
  }
  // /test_utm only: Romain's test buyer "Fiore" is accepted on this page.
  const mappedBuyers = precheck.buyers.map((buyer) => {
    const mapped = mapVertiklBuyerToDisplay(buyer);
    return !mapped.partnerId && isFioreTestBuyerName(buyer.name)
      ? { ...mapped, id: FIORE_TEST_PARTNER_ID, partnerId: FIORE_TEST_PARTNER_ID }
      : mapped;
  });
  const unknownBuyers = mappedBuyers.filter((buyer) => !buyer.partnerId);
  for (const buyer of unknownBuyers) {
    console.warn("[api/test-utm/eligibility] unknown Vertikl buyer (not in registry)", {
      vertiklBuyerId: buyer.vertiklBuyerId,
      name: buyer.name,
    });
  }

  const mappedPartnerIds = mappedBuyers
    .map((buyer) => buyer.partnerId)
    .filter((id): id is NonNullable<typeof id> => Boolean(id));

  // TEMP diagnostic — SAFE fields snapshot tied to this precheck_id.
  // Also embedded in the eligibility token for Vercel serverless compare.
  const precheckFieldsSnap = storePrecheckFieldsSnapshot(
    precheck.precheckId,
    precheckFields as Record<string, unknown>,
  );
  const runtime = buildVertiklRuntimeDiag({
    campaignId: V2_VERTIKL_CAMPAIGN_ID,
    kind: "precheck",
  });
  console.info("[api/test-utm/eligibility] precheck fields SAFE snapshot", {
    precheckId: precheck.precheckId,
    expiresAt: precheck.expiresAt,
    endpoint: runtime.endpoint,
    vertiklApiMode: runtime.vertiklApiMode,
    campaignId: runtime.campaignId,
    apiKey: runtime.apiKey,
    keys: precheckFieldsSnap.keys,
    entries: precheckFieldsSnap.entries,
    emailFp: precheckFieldsSnap.emailFp,
    phoneFp: precheckFieldsSnap.phoneFp,
  });

  console.info("[api/test-utm/eligibility] reserved", {
    precheckId: precheck.precheckId,
    expiresAt: precheck.expiresAt,
    buyerIds: mappedBuyers.map((buyer) => buyer.vertiklBuyerId),
    mappedPartnerIds,
    unknownBuyerIds: unknownBuyers.map((buyer) => buyer.vertiklBuyerId),
  });

  const innerToken = createV2EligibilityToken({
    precheckId: precheck.precheckId,
    expiresAt: precheck.expiresAt,
    buyerIds: mappedBuyers.map((buyer) => buyer.vertiklBuyerId),
    partnerIds: mappedPartnerIds,
    criteria,
    fieldsSnap: precheckFieldsSnap,
    landingUrl: consentLandingPageUrl ?? "",
  });
  const eligibilityToken = wrapTestUtmReservation(
    innerToken,
    precheckFields as Record<string, unknown>,
    mappedBuyers.some((buyer) => buyer.partnerId === FIORE_TEST_PARTNER_ID)
      ? [FIORE_TEST_PARTNER_ID]
      : [],
  );

  return NextResponse.json({
    eligible: mappedBuyers.length > 0,
    status: mappedBuyers.length > 0 ? "reserved" : "no_eligible_partner",
    partners: mappedBuyers.map((buyer, index) => ({
      id: buyer.id,
      // Vertikl rule: show exactly the names returned by the precheck.
      name: precheck.buyers[index]?.name?.trim() || buyer.name,
      vertiklBuyerId: buyer.vertiklBuyerId,
    })),
    eligibilityToken: mappedBuyers.length > 0 ? eligibilityToken : null,
    expiresAt: precheck.expiresAt,
    precheckId: precheck.precheckId,
  });
}
