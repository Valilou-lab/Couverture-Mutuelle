import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { initialFormData, type QuoteFormData } from "@/components/form/types";
import { tiktokImplantHero } from "@/content/tiktok-implant";
import {
  tiktokPierreContactNotice,
  tiktokPierreContactTitle,
  tiktokPierreHero,
} from "@/content/tiktok-pierre";
import { deriveAcquisitionChannel } from "@/lib/acquisition";
import {
  isPaidLandingPath,
  parseLandingVariant,
} from "@/lib/landing-variant";
import {
  buildConsentLandingPageUrl,
  buildVertiklFields,
} from "@/lib/vertikl/build-payload";
import {
  getV2FlowSteps,
  getV2QuestionSteps,
} from "@/components/form/v2/v2Types";
import {
  buildV2VertiklCoreFields,
  buildV2VertiklCoreFieldsFromForm,
  compareV2VertiklCoreFields,
  pickV2VertiklCoreFields,
  splitVertiklAcquireFields,
  V2_VERTIKL_CORE_FIELD_KEYS,
} from "@/lib/vertikl/v2-core-fields";

function sampleForm(overrides: Partial<QuoteFormData> = {}): QuoteFormData {
  return {
    ...initialFormData,
    alreadyInsured: "non",
    coveredPersons: "moi-conjoint",
    professionalStatus: "employee",
    birthDate: "01/01/1960",
    postalCode: "69001",
    city: "Lyon",
    firstName: "Camille",
    lastName: "Dupont",
    phone: "06 12 34 56 78",
    email: "camille.dupont@example.com",
    consent: true,
    civility: "mme",
    spouseBirthDate: "15/03/1962",
    healthInsuranceGoal: "pay_less",
    ...overrides,
  };
}

describe("V2 Vertikl core fields (precheck ↔ acquire)", () => {
  it("builds exactly the 9 Vertikl qualification fields", () => {
    const core = buildV2VertiklCoreFields({
      firstName: "  Camille ",
      lastName: " Dupont",
      phone: "0612345678",
      email: " camille.dupont@example.com ",
      birthDate: "01/01/1960",
      postalCode: "69001",
      alreadyInsured: "non",
      coveredPersons: "moi-conjoint",
      professionalStatus: "employee",
    });

    assert.deepEqual(Object.keys(core).sort(), [...V2_VERTIKL_CORE_FIELD_KEYS].sort());
    assert.equal(core.first_name, "Camille");
    assert.equal(core.last_name, "Dupont");
    assert.equal(core.phone, "+33612345678");
    assert.equal(core.email, "camille.dupont@example.com");
    assert.equal(core.date_of_birth, "1960-01-01");
    assert.equal(core.postal_code, "69001");
    assert.equal(core.currently_insured, false);
    assert.equal(core.people_to_cover, "moi_conjoint");
    assert.equal(core.professional_statut, "salarié");
    assert.equal(Object.prototype.hasOwnProperty.call(core, "city"), false);
    assert.equal(
      Object.prototype.hasOwnProperty.call(core, "consent_given"),
      false,
    );
  });

  it("keeps the 9 core fields identical between precheck and acquire", () => {
    const form = sampleForm();
    const precheck = buildV2VertiklCoreFieldsFromForm(form);
    const acquire = buildVertiklFields({
      form,
      consentAt: new Date("2026-11-23T10:00:00.000Z"),
    });

    const acquireCore = pickV2VertiklCoreFields(
      acquire as Record<string, unknown>,
    );
    assert.ok(acquireCore, "acquire must include all 9 core fields");
    assert.deepEqual(
      compareV2VertiklCoreFields(precheck, acquireCore),
      { identical: true, differentKeys: [] },
    );
  });

  it("forwards documented acquire extras without inventing unknown keys", () => {
    const form = sampleForm();
    const acquire = buildVertiklFields({
      form,
      consentAt: new Date("2026-11-23T10:00:00.000Z"),
    });
    const split = splitVertiklAcquireFields(acquire);

    assert.ok(split.core);
    assert.deepEqual(split.unknownKeys, []);
    assert.ok(split.extraKeys.includes("city"));
    assert.ok(split.extraKeys.includes("gender"));
    assert.ok(split.extraKeys.includes("partner_date_of_birth"));
    assert.ok(split.extraKeys.includes("health_insurance_goal"));
    assert.equal(acquire.city, "Lyon");
    assert.equal(acquire.gender, "Madame");
    assert.equal(acquire.partner_date_of_birth, "1962-03-15");
    assert.deepEqual(acquire.health_insurance_goal, ["save_money"]);
    assert.equal(
      Object.prototype.hasOwnProperty.call(acquire, "consent_given"),
      false,
    );
  });

  it("rejects incomplete qualification before precheck", () => {
    assert.throws(
      () =>
        buildV2VertiklCoreFields({
          firstName: "",
          lastName: "Dupont",
          phone: "0612345678",
          email: "a@b.fr",
          birthDate: "01/01/1960",
          postalCode: "69001",
          alreadyInsured: "non",
          coveredPersons: "moi",
          professionalStatus: "employee",
        }),
      /firstName/,
    );
  });

  it("keeps the same OTP→precheck→consent→acquire tail on every LP variant", () => {
    const tails = [
      getV2FlowSteps(),
      getV2FlowSteps({ askAgeInsteadOfBirthDate: true }),
      getV2FlowSteps({ askCareNeedsFirst: true }),
    ].map((steps) =>
      steps.slice(steps.indexOf("phoneVerify")),
    );
    assert.deepEqual(tails[0], [
      "phoneVerify",
      "searching",
      "eligiblePartners",
      "confirmation",
    ]);
    assert.deepEqual(tails[1], tails[0]);
    assert.deepEqual(tails[2], tails[0]);
    assert.ok(getV2QuestionSteps({ askAgeInsteadOfBirthDate: true })[0] === "age");
    assert.ok(getV2QuestionSteps({ askCareNeedsFirst: true })[0] === "careNeeds");
  });

  it("starts Pierre on care needs and drops the coverage question", () => {
    const steps = getV2QuestionSteps({
      askCareNeedsFirst: true,
      skipCurrentMutualTariff: true,
      combineEmailAndPhone: true,
    });
    assert.deepEqual(steps, [
      "careNeeds",
      "coveredPersons",
      "professionalStatus",
      "birthAndPostal",
      "identity",
      "email",
    ]);
    assert.equal(getV2QuestionSteps()[0], "currentMutualTariff");
    assert.equal(
      getV2QuestionSteps({ combineEmailAndPhone: true })[0],
      "currentMutualTariff",
    );
    assert.equal(
      getV2QuestionSteps({ askCareNeedsFirst: true }).includes(
        "currentMutualTariff",
      ),
      true,
    );
    assert.deepEqual(
      getV2FlowSteps({
        askCareNeedsFirst: true,
        skipCurrentMutualTariff: true,
        combineEmailAndPhone: true,
      }).slice(
        getV2FlowSteps({
          askCareNeedsFirst: true,
          skipCurrentMutualTariff: true,
          combineEmailAndPhone: true,
        }).indexOf("phoneVerify"),
      ),
      ["phoneVerify", "searching", "eligiblePartners", "confirmation"],
    );
  });

  it("drops only the separate phone question when email and phone are combined", () => {
    const base = getV2QuestionSteps();
    const combined = getV2QuestionSteps({ combineEmailAndPhone: true });
    assert.equal(combined.length, base.length - 1);
    assert.equal(combined.includes("phone"), false);
    assert.equal(combined.at(-1), "email");
    assert.deepEqual(
      getV2FlowSteps({ combineEmailAndPhone: true }).slice(
        getV2FlowSteps({ combineEmailAndPhone: true }).indexOf("phoneVerify"),
      ),
      ["phoneVerify", "searching", "eligiblePartners", "confirmation"],
    );
  });
});

describe("buildConsentLandingPageUrl", () => {
  it("sends origin and pathname only, even when the visit has UTMs", () => {
    const url = buildConsentLandingPageUrl({
      landingPageUrl:
        "https://www.couverturemutuelle.fr/mutuelle-senior?utm_source=fb&utm_medium=paid_social&utm_campaign=test_creas_oct2026&utm_content=19_tortue_1970&fbclid=IwAR123",
      acquisition: {
        utm_source: "fb",
        utm_medium: "paid_social",
        utm_campaign: "test_creas_oct2026",
        utm_content: "19_tortue_1970",
        fbclid: "IwAR123",
        gclid: "abc",
      },
    });
    assert.equal(url, "https://www.couverturemutuelle.fr/mutuelle-senior");
  });

  it("sends the bare page address when the query has only a click id", () => {
    assert.equal(
      buildConsentLandingPageUrl({
        landingPageUrl: "https://www.couverturemutuelle.fr/mutuelle-senior?fbclid=x",
      }),
      "https://www.couverturemutuelle.fr/mutuelle-senior",
    );
  });

  it("ignores acquisition values from the request body", () => {
    assert.equal(
      buildConsentLandingPageUrl({
        landingPageUrl: "https://www.couverturemutuelle.fr/",
        acquisition: { utm_source: 42, utm_content: "a07" } as never,
      }),
      "https://www.couverturemutuelle.fr/",
    );
  });

  it("returns undefined without any page URL", () => {
    assert.equal(buildConsentLandingPageUrl(undefined), undefined);
  });

  it("keeps /tiktok-implant as the consent page and drops the ad query", () => {
    assert.equal(
      buildConsentLandingPageUrl({
        landingPageUrl:
          "https://www.couverturemutuelle.fr/tiktok-implant?utm_source=tiktok&utm_medium=paid&utm_campaign=implant&ttclid=abc",
        acquisition: {
          utm_source: "tiktok",
          utm_medium: "paid",
          utm_campaign: "implant",
          acquisition_channel: "tiktok / paid",
        },
      }),
      "https://www.couverturemutuelle.fr/tiktok-implant",
    );
  });

  it("keeps /tiktok-pierre as the consent page and drops the ad query", () => {
    assert.equal(
      buildConsentLandingPageUrl({
        landingPageUrl:
          "https://www.couverturemutuelle.fr/tiktok-pierre?utm_source=tiktok&utm_medium=paid&utm_campaign=pierre&ttclid=abc",
        acquisition: {
          utm_source: "tiktok",
          utm_medium: "paid",
          utm_campaign: "pierre",
          acquisition_channel: "tiktok / paid",
        },
      }),
      "https://www.couverturemutuelle.fr/tiktok-pierre",
    );
  });

  it("is an allowed acquire extra, not an unknown key", () => {
    const split = splitVertiklAcquireFields({
      consent_landing_page_url: "https://www.couverturemutuelle.fr/",
    } as never);
    assert.deepEqual(split.unknownKeys, []);
    assert.deepEqual(split.extraKeys, ["consent_landing_page_url"]);
  });
});

describe("/tiktok-pierre attribution", () => {
  it("tags the page on its own without moving /tiktok", () => {
    assert.deepEqual(parseLandingVariant("/tiktok-pierre"), {
      lp_id: "tiktok-pierre",
      lp_version: "v1",
    });
    assert.equal(isPaidLandingPath("/tiktok-pierre"), true);
    assert.deepEqual(parseLandingVariant("/tiktok"), {
      lp_id: "tiktok",
      lp_version: "v1",
    });
    assert.deepEqual(parseLandingVariant("/mutuelle-senior"), {
      lp_id: "mutuelle-senior",
      lp_version: "v2",
    });
  });

  it("keeps a paid TikTok visit on the tiktok / paid channel", () => {
    assert.equal(
      deriveAcquisitionChannel({
        utm_source: "tiktok",
        utm_medium: "paid",
      }),
      "tiktok / paid",
    );
    assert.equal(
      deriveAcquisitionChannel({
        utm_source: "tt",
        utm_medium: "cpc",
      }),
      "tiktok / paid",
    );
  });

  it("uses Pierre's hook and keeps the shared card", () => {
    assert.equal(
      tiktokPierreHero.h1,
      "Comme Pierre, arrêtez de payer une mutuelle qui ne vous rembourse rien",
    );
    assert.equal(tiktokPierreHero.cardLine1, "Obtenez votre devis");
    assert.equal(tiktokPierreHero.cardLine2, "personnalisé en un instant !");
    assert.equal(
      tiktokPierreContactTitle,
      "Plus qu'une étape avant vos résultats personnalisés\u00a0!",
    );
    assert.equal(
      tiktokPierreContactNotice.title,
      "Aucun appel sans votre accord.",
    );
    assert.equal(
      tiktokPierreContactNotice.body,
      "Votre consentement vous sera demandé après l'affichage des courtiers afin de recevoir vos devis.",
    );
  });
});

describe("/tiktok-implant attribution", () => {
  it("tags the page on its own without moving /tiktok or /tiktok-pierre", () => {
    assert.deepEqual(parseLandingVariant("/tiktok-implant"), {
      lp_id: "tiktok-implant",
      lp_version: "v1",
    });
    assert.equal(isPaidLandingPath("/tiktok-implant"), true);
    assert.deepEqual(parseLandingVariant("/tiktok"), {
      lp_id: "tiktok",
      lp_version: "v1",
    });
    assert.deepEqual(parseLandingVariant("/tiktok-pierre"), {
      lp_id: "tiktok-pierre",
      lp_version: "v1",
    });
    assert.deepEqual(parseLandingVariant("/mutuelle-senior"), {
      lp_id: "mutuelle-senior",
      lp_version: "v2",
    });
  });

  it("uses the implant hook and keeps the shared card", () => {
    assert.equal(
      tiktokImplantHero.h1,
      "Implant dentaire : jusqu'à 1 000 € de différence selon votre contrat.",
    );
    assert.equal(tiktokImplantHero.h1Accent, "1 000 €");
    assert.equal(tiktokImplantHero.h1AccentColor, "#ff2d8f");
    assert.equal(tiktokImplantHero.cardLine1, "Obtenez votre devis");
    assert.equal(tiktokImplantHero.cardLine2, "personnalisé en un instant !");
    assert.deepEqual(
      getV2QuestionSteps({ combineEmailAndPhone: true }),
      [
        "currentMutualTariff",
        "coveredPersons",
        "professionalStatus",
        "birthAndPostal",
        "identity",
        "email",
      ],
    );
  });
});
