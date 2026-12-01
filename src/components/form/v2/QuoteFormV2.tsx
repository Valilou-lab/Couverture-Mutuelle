"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import {
  COVERED_PERSONS,
  PROFESSIONAL_STATUSES,
  initialFormData,
  type CareNeedId,
  type CivilityId,
  type CoveredPersonId,
  type ProfessionalStatusId,
  type FormStepId,
  type QuoteFormData,
} from "@/components/form/types";
import {
  validateStep,
  type FieldErrors,
} from "@/components/form/validation";
import { birthDateFromDeclaredAge } from "@/lib/age-to-birth-date";
import type { ConsentVariantId } from "@/lib/consent";
import {
  trackTikTokFormStart,
  trackTikTokFormStepCompleted,
  trackTikTokSubmitForm,
} from "@/lib/tiktok-funnel";
import { normalizeV2PhoneToE164 } from "@/lib/v2/phone";
import { requiresSmsPhoneVerification } from "@/lib/vertikl/normalize";
import {
  validateV2EmailOnServer,
  validateV2EmailPhone,
  V2_EMAIL_INVALID_MESSAGE,
} from "./emailValidation";
import { FormBackButton } from "@/components/form/FormBackButton";
import { ProgressBar } from "@/components/form/ProgressBar";
import { StepAge } from "@/components/form/StepAge";
import { StepCareNeeds } from "@/components/form/StepCareNeeds";
import { StepCoveredPersons } from "@/components/form/StepCoveredPersons";
import { StepProfessionalStatusV2 } from "./StepProfessionalStatusV2";
import { StepCurrentMutualTariff } from "@/components/form/StepCurrentMutualTariff";
import { StepBirthAndPostalV2 } from "./StepBirthAndPostalV2";
import {
  RedesignFormContext,
  SeniorFormContext,
} from "@/components/form/seniorForm";
import { scrollQuoteFormIntoView } from "@/components/form/scrollQuoteFormIntoView";
import {
  ELIGIBILITY_MIN_LOADING_MS,
  getV2FlowSteps,
  getV2QuestionSteps,
  isV2FormFocusStep,
  type EligiblePartner,
  type V2FormVariantOptions,
  type V2StepId,
} from "./v2Types";
import { useDevisLandingFocus } from "./useDevisLandingFocus";
import { fetchEligiblePartners } from "./adapters/eligibilityClient";
import {
  OtpClientError,
  startPhoneOtp,
  verifyPhoneOtp,
} from "./adapters/otpClient";
import { submitV2Lead } from "./adapters/leadClient";
import { StepEmailV2 } from "./StepEmailV2";
import { StepPhoneV2 } from "./StepPhoneV2";
import {
  StepIdentityV2,
  validateV2IdentityNames,
} from "./StepIdentityV2";
import { StepSearchingV2 } from "./StepSearchingV2";
import { StepEligiblePartnersV2 } from "./StepEligiblePartnersV2";
import { StepPhoneVerifyV2 } from "./StepPhoneVerifyV2";
import { StepConfirmationV2 } from "./StepConfirmationV2";
import {
  FemaleIcon,
  LeaderChoiceStep,
  LeaderIdentityStep,
  MaleIcon,
} from "./leader/LeaderSteps";

const ADVANCE_DELAY_MS = 320;

/* `/mutuelle-senior` (leader skin) question content. */
const LEADER_REGIMES = [
  { id: "general", label: "Général" },
  { id: "tns", label: "Travailleur Non Salarié" },
  { id: "autre", label: "Autres régimes ..." },
] as const;
const LEADER_COVERED: { id: CoveredPersonId; label: string }[] = [
  { id: "moi", label: "Moi" },
  { id: "moi-conjoint", label: "Conjoint(e) et moi" },
  { id: "moi-enfants", label: "Mes enfant(s) et moi" },
  { id: "moi-conjoint-enfants", label: "Conjoint(e), enfant(s) et moi" },
];
const LEADER_LEVELS = [
  { id: "economique", label: "Économique" },
  { id: "moyen", label: "Moyen" },
  { id: "maximum", label: "Maximum" },
] as const;
type LeaderNeedStep = "needSoins" | "needHospi" | "needOptique" | "needDentaire";
const LEADER_NEEDS: Record<
  LeaderNeedStep,
  { title: string; care: CareNeedId }
> = {
  needSoins: {
    title: "Quels sont vos besoins en soins médicaux ?",
    care: "soins-courants",
  },
  needHospi: {
    title: "Quels sont vos besoins en hospitalisation ?",
    care: "hospitalisation",
  },
  needOptique: { title: "Quels sont vos besoins en optique ?", care: "optique" },
  needDentaire: {
    title: "Quels sont vos besoins en dentaire ?",
    care: "dentaire",
  },
};
const LEADER_NEED_STEPS = Object.keys(LEADER_NEEDS) as LeaderNeedStep[];
function isLeaderNeedStep(step: V2StepId): step is LeaderNeedStep {
  return (LEADER_NEED_STEPS as string[]).includes(step);
}
const ELIGIBILITY_ERROR =
  "Impossible de vérifier vos offres pour le moment. Merci de réessayer.";

function validateConsentOnly(
  data: QuoteFormData,
  consentVariant: ConsentVariantId,
): FieldErrors {
  const errors: FieldErrors = {};
  // Safety net — names are collected on the earlier identity step.
  if (!data.firstName.trim()) errors.firstName = "Indiquez votre prénom.";
  if (!data.lastName.trim()) errors.lastName = "Indiquez votre nom.";
  if (!data.consent) {
    errors.consent = "Le consentement est nécessaire pour être contacté(e).";
  }
  if (consentVariant === "iki" && !data.partnerConsent) {
    errors.partnerConsent =
      "Le consentement partenaires Couverture Mutuelle est nécessaire.";
  }
  return errors;
}

export type QuoteFormV2Props = V2FormVariantOptions & {
  /** Landing chrome only — does not change Vertikl APIs or payloads. */
  onFocusChange?: (focused: boolean) => void;
  /**
   * Legacy step callback for older landings. Prefer `onFocusChange`.
   * `questionNumber` is 1-based among question steps (null after questions).
   */
  onStepChange?: (step: V2StepId, questionNumber: number | null) => void;
  /** Defaults to senior CM consent; `"iki"` enables dual opt-ins + consent_partners_cm. */
  consentVariant?: Extract<ConsentVariantId, "senior" | "iki" | "default">;
  coveredPersonsTitle?: string;
  careNeedsTitle?: string;
  /** Progress bar duration hint — RAC uses « 2 minutes ». */
  durationLabel?: string;
};

/**
 * Shared production V2 quote form (`/devis` + all CM lead LPs).
 * OTP → Vertikl precheck → partners consent → Vertikl acquire.
 * LP variants only change early questions / consent chrome — never Vertikl core.
 */
export function QuoteFormV2({
  onFocusChange,
  onStepChange,
  askAgeInsteadOfBirthDate = false,
  askCareNeedsFirst = false,
  leaderSkin = false,
  consentVariant = "senior",
  coveredPersonsTitle = "Qui doit être assuré ?",
  careNeedsTitle = "Sur quels soins voulez-vous être mieux remboursé(e)\u00a0?",
  durationLabel,
}: QuoteFormV2Props = {}) {
  const variantOptions = useMemo<V2FormVariantOptions>(
    () => ({ askAgeInsteadOfBirthDate, askCareNeedsFirst, leaderSkin }),
    [askAgeInsteadOfBirthDate, askCareNeedsFirst, leaderSkin],
  );
  const questionSteps = useMemo(
    () => getV2QuestionSteps(variantOptions),
    [variantOptions],
  );
  const flowSteps = useMemo(
    () => getV2FlowSteps(variantOptions),
    [variantOptions],
  );
  const progressDurationLabel =
    durationLabel ?? (askCareNeedsFirst ? "2 minutes" : "1 minute");

  const formRootRef = useRef<HTMLDivElement>(null);
  const otpSendLock = useRef(false);
  /** Sync lock — React state alone cannot block autofill + button double fire. */
  const otpVerifyLock = useRef(false);
  const funnelStartedRef = useRef(false);
  const [data, setData] = useState<QuoteFormData>(initialFormData);
  const [step, setStep] = useState<V2StepId>(() => questionSteps[0]!);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isAdvancing, setIsAdvancing] = useState(false);
  const [isCheckingEligibility, setIsCheckingEligibility] = useState(false);
  const [eligibilityError, setEligibilityError] = useState<string | null>(null);
  const [eligiblePartners, setEligiblePartners] = useState<EligiblePartner[]>(
    [],
  );
  const [eligibilityToken, setEligibilityToken] = useState<string | null>(null);
  const [otpVerifying, setOtpVerifying] = useState(false);
  const [otpSending, setOtpSending] = useState(false);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [otpErrorCode, setOtpErrorCode] = useState<string | null>(null);
  /** Bumps on every OTP reject so the field clears even if the message is identical. */
  const [otpErrorNonce, setOtpErrorNonce] = useState(0);
  const [otpStatus, setOtpStatus] = useState<string | null>(null);
  /** Friendly acquire failure on partners step — never Vertikl raw text. */
  const [acquireError, setAcquireError] = useState(false);
  const [phoneProofReady, setPhoneProofReady] = useState(false);
  const [resendCooldownSec, setResendCooldownSec] = useState(0);
  /** Leader skin only — régime is asked but not sent (no Vertikl field). */
  const [leaderRegime, setLeaderRegime] = useState("");
  const [leaderNeedLevels, setLeaderNeedLevels] = useState<
    Partial<Record<LeaderNeedStep, string>>
  >({});

  const questionStepIndex = questionSteps.indexOf(step);
  const showProgress = questionStepIndex >= 0;
  const flowIndex = flowSteps.indexOf(step);
  const canGoBack =
    step !== "confirmation" &&
    !(step === "searching" && isCheckingEligibility) &&
    !(step === "phoneVerify" && (otpVerifying || otpSending)) &&
    flowIndex > 0;

  const progressCurrent = useMemo(() => {
    if (!showProgress) return questionSteps.length;
    return questionStepIndex + 1;
  }, [questionStepIndex, questionSteps.length, showProgress]);

  const questionNumber = showProgress ? progressCurrent : null;
  const formFocused = isV2FormFocusStep(step, questionNumber);
  useDevisLandingFocus(formFocused, formRootRef);
  useEffect(() => {
    onFocusChange?.(formFocused);
  }, [formFocused, onFocusChange]);
  useEffect(() => {
    onStepChange?.(step, questionNumber);
  }, [onStepChange, questionNumber, step]);

  const patch = useCallback((partial: Partial<QuoteFormData>) => {
    setData((prev) => ({ ...prev, ...partial }));
    setErrors((prev) => {
      const next = { ...prev };
      for (const key of Object.keys(partial) as (keyof QuoteFormData)[]) {
        delete next[key];
      }
      return next;
    });
  }, []);

  const goTo = useCallback((next: V2StepId) => {
    // TEMP diagnostic — step transitions around OTP → precheck.
    console.info("V2_STEP_GOTO", { next });
    setStep(next);
    setErrors({});
    setEligibilityError(null);
    setOtpError(null);
    setOtpErrorCode(null);
    scrollQuoteFormIntoView(formRootRef.current);
  }, []);

  const goBack = useCallback(() => {
    if (isAdvancing || isCheckingEligibility || otpVerifying) return;
    if (step === "eligiblePartners" || step === "searching") {
      goTo(
        requiresSmsPhoneVerification(data.phone) ? "phoneVerify" : "phone",
      );
      return;
    }
    if (step === "phoneVerify") {
      goTo("phone");
      return;
    }
    const idx = flowSteps.indexOf(step);
    if (idx <= 0) return;
    goTo(flowSteps[idx - 1]!);
  }, [
    data.phone,
    flowSteps,
    goTo,
    isAdvancing,
    isCheckingEligibility,
    otpVerifying,
    step,
  ]);

  const advanceAfterDelay = useCallback(
    (next: V2StepId) => {
      setIsAdvancing(true);
      window.setTimeout(() => {
        setIsAdvancing(false);
        goTo(next);
      }, ADVANCE_DELAY_MS);
    },
    [goTo],
  );

  const selectAndAdvance = useCallback(
    (partial: Partial<QuoteFormData>, current: V2StepId) => {
      if (isAdvancing) return;
      if (!funnelStartedRef.current) {
        funnelStartedRef.current = true;
        trackTikTokFormStart();
      }
      const nextData = { ...data, ...partial };
      setData(nextData);
      const formStep = current as FormStepId;
      const stepErrors = validateStep(formStep, nextData);
      if (Object.keys(stepErrors).length > 0) {
        setErrors(stepErrors);
        return;
      }
      setErrors({});
      const idx = questionSteps.indexOf(current);
      if (idx >= 0) trackTikTokFormStepCompleted(idx + 1, current);
      const next = questionSteps[idx + 1];
      if (next) advanceAfterDelay(next);
    },
    [advanceAfterDelay, data, isAdvancing, questionSteps],
  );

  const goNextFromBirthAndPostal = useCallback(() => {
    if (isAdvancing) return;
    // When age was collected first, DOB is already synthesized — only postal.
    const stepErrors = validateStep("birthAndPostal", data, {
      skipOwnBirthDate: askAgeInsteadOfBirthDate,
    });
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    const idx = questionSteps.indexOf("birthAndPostal");
    if (idx >= 0) trackTikTokFormStepCompleted(idx + 1, "birthAndPostal");
    advanceAfterDelay(questionSteps[idx + 1] ?? "identity");
  }, [
    advanceAfterDelay,
    askAgeInsteadOfBirthDate,
    data,
    isAdvancing,
    questionSteps,
  ]);

  const goNextFromIdentity = useCallback(() => {
    if (isAdvancing) return;
    const stepErrors = validateV2IdentityNames(data);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    const idx = questionSteps.indexOf("identity");
    advanceAfterDelay(questionSteps[idx + 1] ?? "email");
  }, [advanceAfterDelay, data, isAdvancing, questionSteps]);

  const goNextFromEmail = useCallback(() => {
    if (isAdvancing) return;
    setErrors({});
    advanceAfterDelay("phone");
  }, [advanceAfterDelay, isAdvancing]);

  const eligibilityInFlightRef = useRef(false);
  const lastEligibilityTokenRef = useRef<string | null>(null);
  const eligibilityCallSeqRef = useRef(0);

  const checkEligibility = useCallback(
    async (options?: {
      skipFieldValidation?: boolean;
      /** Exact E.164 from OTP proof — avoids 06 vs +336 mismatch with the cookie. */
      phoneOverride?: string;
    }) => {
      if (
        eligibilityInFlightRef.current ||
        isCheckingEligibility ||
        isAdvancing
      ) {
        console.warn("PRECHECK_START skipped", {
          eligibilityInFlight: eligibilityInFlightRef.current,
          isCheckingEligibility,
          isAdvancing,
        });
        return;
      }
      eligibilityInFlightRef.current = true;
      const callSeq = ++eligibilityCallSeqRef.current;

      const phoneE164 =
        normalizeV2PhoneToE164(options?.phoneOverride || data.phone) ||
        (options?.phoneOverride?.trim() || null);

      if (!options?.skipFieldValidation) {
        const stepErrors = validateV2EmailPhone(data);
        if (Object.keys(stepErrors).length > 0) {
          eligibilityInFlightRef.current = false;
          setErrors(stepErrors);
          return;
        }

        if (!phoneE164) {
          eligibilityInFlightRef.current = false;
          setErrors({
            phone: "Veuillez saisir un numéro de téléphone valide.",
          });
          return;
        }

        const emailCheck = await validateV2EmailOnServer(data.email);
        if (!emailCheck.ok) {
          eligibilityInFlightRef.current = false;
          setErrors({
            email: emailCheck.message || V2_EMAIL_INVALID_MESSAGE,
          });
          return;
        }
      }

      if (phoneE164 && phoneE164 !== data.phone.trim()) {
        patch({ phone: phoneE164 });
      }

      setErrors({});
      setEligibilityError(null);
      setEligiblePartners([]);
      // TEMP diagnostic — clear prior reservation before a new Vertikl precheck.
      console.info("PRECHECK_TOKEN_CLEARED", {
        callSeq,
        previousTokenPresent: Boolean(lastEligibilityTokenRef.current),
        at: new Date().toISOString(),
      });
      lastEligibilityTokenRef.current = null;
      setEligibilityToken(null);
      goTo("searching");
      setIsCheckingEligibility(true);

      try {
        const payload = {
          firstName: data.firstName,
          lastName: data.lastName,
          healthInsuranceGoal: data.healthInsuranceGoal,
          coveredPersons: data.coveredPersons,
          professionalStatus: data.professionalStatus,
          alreadyInsured: data.alreadyInsured,
          birthDate: data.birthDate,
          postalCode: data.postalCode,
          city: data.city,
          phone: phoneE164 || data.phone,
          email: data.email,
        };

        console.info("PRECHECK_START", {
          callSeq,
          skipFieldValidation: Boolean(options?.skipFieldValidation),
          at: new Date().toISOString(),
          payloadFieldNames: Object.keys(payload).sort(),
          hasFirstName: Boolean(data.firstName.trim()),
          hasLastName: Boolean(data.lastName.trim()),
          hasEmail: Boolean(data.email.trim()),
          hasPhone: Boolean(phoneE164 || data.phone.trim()),
          hasBirthDate: Boolean(data.birthDate.trim()),
          hasPostalCode: Boolean(data.postalCode.trim()),
          hasCity: Boolean(data.city.trim()),
          hasCoveredPersons: Boolean(data.coveredPersons),
          hasProfessionalStatus: Boolean(data.professionalStatus),
          hasAlreadyInsured: Boolean(data.alreadyInsured),
        });

        const [result] = await Promise.all([
          fetchEligiblePartners(payload),
          new Promise<void>((resolve) => {
            window.setTimeout(resolve, ELIGIBILITY_MIN_LOADING_MS);
          }),
        ]);

        // Stale response: a newer checkEligibility started after this one.
        if (callSeq !== eligibilityCallSeqRef.current) {
          console.warn("PRECHECK_STALE_RESPONSE_IGNORED", {
            callSeq,
            latestCallSeq: eligibilityCallSeqRef.current,
            at: new Date().toISOString(),
          });
          return;
        }

        lastEligibilityTokenRef.current = result.eligibilityToken;
        setEligiblePartners(result.partners);
        setEligibilityToken(result.eligibilityToken);
        console.info("PRECHECK_TOKEN_SET", {
          callSeq,
          tokenPresent: Boolean(result.eligibilityToken),
          partnerCount: result.partners.length,
          at: new Date().toISOString(),
        });
        goTo("eligiblePartners");
      } catch (error) {
        console.error("PRECHECK_ERROR", {
          callSeq,
          caughtInCheckEligibility: true,
          error:
            error instanceof Error
              ? { name: error.name, message: error.message }
              : error,
        });
        setEligibilityError(ELIGIBILITY_ERROR);
      } finally {
        if (callSeq === eligibilityCallSeqRef.current) {
          eligibilityInFlightRef.current = false;
          setIsCheckingEligibility(false);
        }
      }
    },
    [data, goTo, isAdvancing, isCheckingEligibility, patch],
  );

  const startResendCooldown = useCallback(() => {
    setResendCooldownSec(30);
  }, []);

  useEffect(() => {
    if (resendCooldownSec <= 0) return;
    const id = window.setTimeout(() => {
      setResendCooldownSec((sec) => Math.max(0, sec - 1));
    }, 1000);
    return () => window.clearTimeout(id);
  }, [resendCooldownSec]);

  const submitV2Dossier = useCallback(async () => {
    if (!eligibilityToken) {
      throw new Error(
        "Preuve d’éligibilité manquante. Relancez la vérification des offres.",
      );
    }
    // TEMP diagnostic — confirm submit uses the same token as last precheck.
    let tokenMeta: Record<string, unknown> | null = null;
    try {
      if (eligibilityToken.startsWith("v2e2.")) {
        const raw = JSON.parse(
          atob(eligibilityToken.slice(5).replace(/-/g, "+").replace(/_/g, "/")),
        ) as {
          precheckId?: string;
          issuedAt?: string;
          expiresAt?: string;
          buyerIds?: string[];
        };
        const now = Date.now();
        const issuedMs = raw.issuedAt ? Date.parse(raw.issuedAt) : NaN;
        tokenMeta = {
          precheckId: raw.precheckId ?? null,
          issuedAt: raw.issuedAt ?? null,
          expiresAt: raw.expiresAt ?? null,
          buyerIds: raw.buyerIds ?? null,
          elapsedSinceIssuedMs: Number.isFinite(issuedMs)
            ? now - issuedMs
            : null,
          sameAsLastTokenRef:
            lastEligibilityTokenRef.current === eligibilityToken,
          callSeq: eligibilityCallSeqRef.current,
        };
      }
    } catch {
      tokenMeta = { decodeError: true };
    }
    console.info("SUBMIT_RESERVATION_STATE", {
      at: new Date().toISOString(),
      tokenMeta,
    });
    await submitV2Lead({
      data,
      partners: eligiblePartners,
      eligibilityToken,
      consentVariant,
    });
    trackTikTokSubmitForm();
    goTo("confirmation");
  }, [consentVariant, data, eligibilityToken, eligiblePartners, goTo]);

  const sendPhoneOtp = useCallback(async () => {
    if (otpSendLock.current || otpSending) return false;
    otpSendLock.current = true;
    setOtpSending(true);
    setOtpError(null);
    setOtpStatus("Envoi du code…");
    try {
      await startPhoneOtp(data.phone);
      setOtpStatus("Code envoyé par SMS");
      startResendCooldown();
      return true;
    } catch (error) {
      setOtpStatus(null);
      setOtpError(
        error instanceof OtpClientError
          ? error.message
          : "Nous n’avons pas pu vérifier votre numéro pour le moment. Merci de réessayer.",
      );
      return false;
    } finally {
      setOtpSending(false);
      otpSendLock.current = false;
    }
  }, [data.phone, otpSending, startResendCooldown]);

  /** After phone: SMS OTP for mobiles, else buyer precheck directly. */
  const goNextFromPhone = useCallback(() => {
    if (isAdvancing || isCheckingEligibility || otpSending || otpVerifying) {
      return;
    }

    const stepErrors = validateV2EmailPhone(data);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }

    const phoneE164 = normalizeV2PhoneToE164(data.phone);
    if (!phoneE164) {
      setErrors({
        phone: "Veuillez saisir un numéro de téléphone valide.",
      });
      return;
    }
    if (phoneE164 !== data.phone.trim()) {
      patch({ phone: phoneE164 });
    }

    if (requiresSmsPhoneVerification(phoneE164)) {
      setPhoneProofReady(false);
      setOtpError(null);
      setOtpErrorCode(null);
      setOtpStatus(null);
      // SMS is sent from StepPhoneVerifyV2 via onReadyForSms — only after
      // the WebOTP listener is armed, so Android can bind the incoming SMS.
      goTo("phoneVerify");
      return;
    }

    void checkEligibility({ skipFieldValidation: true });
  }, [
    checkEligibility,
    data,
    goTo,
    isAdvancing,
    isCheckingEligibility,
    otpSending,
    otpVerifying,
    patch,
  ]);

  /** Partners consent → acquire (phone already verified earlier when required). */
  const confirmDossier = useCallback(() => {
    if (otpVerifying || otpSending || isCheckingEligibility) return;
    const stepErrors = validateConsentOnly(data, consentVariant);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    void (async () => {
      setOtpError(null);
      setAcquireError(false);
      setOtpVerifying(true);
      try {
        await submitV2Dossier();
      } catch (error) {
        // Technical Vertikl/API detail stays in logs only — never in the UI.
        console.error("[v2/acquire] final acquire failed", {
          name: error instanceof Error ? error.name : undefined,
          message: error instanceof Error ? error.message : String(error),
          detail:
            error &&
            typeof error === "object" &&
            "detail" in error &&
            typeof (error as { detail?: unknown }).detail === "string"
              ? (error as { detail: string }).detail
              : null,
        });
        setAcquireError(true);
      } finally {
        setOtpVerifying(false);
      }
    })();
  }, [
    consentVariant,
    data,
    isCheckingEligibility,
    otpSending,
    otpVerifying,
    submitV2Dossier,
  ]);

  /** SMS OK (server Twilio) → cookie set → buyer precheck with same E.164. */
  const confirmOtp = useCallback(
    async (code: string) => {
      if (
        otpVerifyLock.current ||
        otpVerifying ||
        otpSending ||
        isCheckingEligibility
      ) {
        console.warn("OTP_CONFIRM skipped", {
          lock: otpVerifyLock.current,
          otpVerifying,
          otpSending,
          isCheckingEligibility,
        });
        return;
      }
      otpVerifyLock.current = true;
      setOtpError(null);
      setOtpErrorCode(null);
      setOtpVerifying(true);
      let verifiedPhoneE164 =
        normalizeV2PhoneToE164(data.phone) || data.phone.trim();
      try {
        if (!phoneProofReady) {
          const otpResult = await verifyPhoneOtp(data.phone, code);
          verifiedPhoneE164 = otpResult.phoneE164;
          // Keep form state aligned with the phone bound into cm_phone_verified.
          if (verifiedPhoneE164 !== data.phone.trim()) {
            patch({ phone: verifiedPhoneE164 });
          }
          setPhoneProofReady(true);
          setOtpStatus("Numéro vérifié ✓");
          // Brief pause so the success state is visible before searching.
          // Cookie from Set-Cookie is available to the next credentialed fetch.
          await new Promise<void>((resolve) => {
            window.setTimeout(resolve, 650);
          });
        } else {
          console.info("OTP_SUCCESS skipped_verify_phoneProofReady_already_true");
        }
        setOtpVerifying(false);
        await checkEligibility({
          skipFieldValidation: true,
          phoneOverride: verifiedPhoneE164,
        });
      } catch (error) {
        // Wrong / expired OTP — stay on phoneVerify, unlock for a clean retry.
        if (error instanceof OtpClientError) {
          console.error("OTP_CHECK_REJECTED", {
            code: error.code,
            message: error.message,
          });
          setPhoneProofReady(false);
          setOtpStatus(null);
          setOtpErrorCode(error.code);
          setOtpError(error.message);
          setOtpErrorNonce((n) => n + 1);
          setOtpVerifying(false);
          return;
        }

        // OTP already approved; eligibility failed further down — don't poison OTP UX.
        console.error("OTP_OR_PRECHECK_CATCH_IN_CONFIRM_OTP", {
          stepWillStayOrReturn: "searching/eligibility (OTP already ok)",
          phoneProofReadyReset: false,
          error:
            error instanceof Error
              ? { name: error.name, message: error.message }
              : error,
        });
        setOtpVerifying(false);
      } finally {
        otpVerifyLock.current = false;
      }
    },
    [
      checkEligibility,
      data.phone,
      isCheckingEligibility,
      otpSending,
      otpVerifying,
      patch,
      phoneProofReady,
    ],
  );

  const skipStepScrollOnMount = useRef(true);
  useEffect(() => {
    if (skipStepScrollOnMount.current) {
      skipStepScrollOnMount.current = false;
      return;
    }
    if (step === "confirmation") return;
    scrollQuoteFormIntoView(formRootRef.current);
  }, [step]);

  const setPostalCode = useCallback(
    (postalCode: string) => patch({ postalCode }),
    [patch],
  );

  const leaderContent = leaderSkin ? (
    <>
      {step === "regime" ? (
        <LeaderChoiceStep
          title="Quel est votre régime de sécurité sociale ?"
          subtitle="Indiquez votre régime de sécurité sociale"
          options={LEADER_REGIMES}
          selectedId={leaderRegime}
          disabled={isAdvancing}
          onSelect={(id) => {
            setLeaderRegime(id);
            selectAndAdvance({}, "regime");
          }}
        />
      ) : null}
      {step === "coveredPersons" ? (
        <LeaderChoiceStep
          title="Qui souhaitez-vous assurer ?"
          subtitle="Sélectionnez le profil qui vous correspond"
          options={LEADER_COVERED}
          selectedId={data.coveredPersons}
          disabled={isAdvancing}
          error={errors.coveredPersons}
          onSelect={(id) =>
            selectAndAdvance(
              { coveredPersons: id as CoveredPersonId, spouseBirthDate: "" },
              "coveredPersons",
            )
          }
        />
      ) : null}
      {isLeaderNeedStep(step) ? (
        <LeaderChoiceStep
          title={LEADER_NEEDS[step].title}
          subtitle="Indiquez le niveau de remboursement souhaité"
          options={LEADER_LEVELS}
          selectedId={leaderNeedLevels[step]}
          disabled={isAdvancing}
          onSelect={(level) => {
            const levels = { ...leaderNeedLevels, [step]: level };
            setLeaderNeedLevels(levels);
            // « Maximum » → Vertikl `priority_care` for that post.
            const careNeeds = LEADER_NEED_STEPS.filter(
              (key) => levels[key] === "maximum",
            ).map((key) => LEADER_NEEDS[key].care);
            selectAndAdvance({ careNeeds }, step);
          }}
        />
      ) : null}
      {step === "civility" ? (
        <LeaderChoiceStep
          title="Vous êtes..."
          subtitle="Choisissez votre civilité"
          tiles
          options={[
            { id: "m", label: "Un homme", icon: <MaleIcon /> },
            { id: "mme", label: "Une femme", icon: <FemaleIcon /> },
          ]}
          selectedId={data.civility}
          disabled={isAdvancing}
          onSelect={(id) =>
            selectAndAdvance({ civility: id as CivilityId }, "civility")
          }
        />
      ) : null}
      {step === "currentMutualTariff" ? (
        <LeaderChoiceStep
          title="Avez-vous déjà une mutuelle ?"
          subtitle="Indiquez si vous êtes couvert(e) aujourd’hui"
          options={[
            { id: "oui", label: "Oui" },
            { id: "non", label: "Non" },
          ]}
          selectedId={data.alreadyInsured}
          disabled={isAdvancing}
          error={errors.alreadyInsured}
          onSelect={(id) =>
            selectAndAdvance(
              { alreadyInsured: id as "oui" | "non" },
              "currentMutualTariff",
            )
          }
        />
      ) : null}
      {step === "professionalStatus" ? (
        <LeaderChoiceStep
          title="Quelle est votre situation professionnelle ?"
          subtitle="Sélectionnez la situation qui vous correspond"
          options={PROFESSIONAL_STATUSES}
          selectedId={data.professionalStatus}
          disabled={isAdvancing}
          error={errors.professionalStatus}
          onSelect={(id) =>
            selectAndAdvance(
              { professionalStatus: id as ProfessionalStatusId },
              "professionalStatus",
            )
          }
        />
      ) : null}
      {step === "identity" ? (
        <LeaderIdentityStep
          data={data}
          errors={errors}
          disabled={isAdvancing}
          onPatch={patch}
          onNext={goNextFromIdentity}
        />
      ) : null}
    </>
  ) : null;

  /** Steps the leader skin draws itself (the rest reuse the V2 components). */
  const leaderOwnsStep =
    leaderSkin &&
    (step === "regime" ||
      step === "coveredPersons" ||
      isLeaderNeedStep(step) ||
      step === "civility" ||
      step === "currentMutualTariff" ||
      step === "professionalStatus" ||
      step === "identity");

  const stepContent = leaderOwnsStep ? (
    <div key={step} className="form-step-enter">
      {leaderContent}
    </div>
  ) : (
    <div key={step} className="form-step-enter">
      {step === "careNeeds" ? (
        <StepCareNeeds
          data={data}
          errors={errors}
          disabled={isAdvancing}
          title={careNeedsTitle}
          racOrder={askCareNeedsFirst}
          onChange={(careNeeds: CareNeedId[]) => patch({ careNeeds })}
          onNext={() => {
            if (isAdvancing) return;
            const stepErrors = validateStep("careNeeds", data);
            if (Object.keys(stepErrors).length > 0) {
              setErrors(stepErrors);
              return;
            }
            setErrors({});
            const idx = questionSteps.indexOf("careNeeds");
            if (idx >= 0) trackTikTokFormStepCompleted(idx + 1, "careNeeds");
            const next = questionSteps[idx + 1];
            if (next) advanceAfterDelay(next);
          }}
        />
      ) : null}

      {step === "age" ? (
        <StepAge
          data={data}
          errors={errors}
          disabled={isAdvancing}
          onConfirm={(age) =>
            selectAndAdvance(
              { birthDate: birthDateFromDeclaredAge(age) },
              "age",
            )
          }
        />
      ) : null}

      {step === "currentMutualTariff" ? (
        <StepCurrentMutualTariff
          data={data}
          errors={errors}
          disabled={isAdvancing}
          onSelectAndAdvance={(alreadyInsured) =>
            selectAndAdvance({ alreadyInsured }, "currentMutualTariff")
          }
        />
      ) : null}

      {step === "coveredPersons" ? (
        <StepCoveredPersons
          data={data}
          errors={errors}
          disabled={isAdvancing}
          title={coveredPersonsTitle}
          onSelectAndAdvance={(coveredPersons: CoveredPersonId) =>
            selectAndAdvance(
              {
                coveredPersons,
                spouseBirthDate: COVERED_PERSONS.find(
                  (item) => item.id === coveredPersons,
                )?.needsSpouseDob
                  ? data.spouseBirthDate
                  : "",
              },
              "coveredPersons",
            )
          }
        />
      ) : null}

      {step === "professionalStatus" ? (
        <StepProfessionalStatusV2
          data={data}
          errors={errors}
          disabled={isAdvancing}
          onSelectAndAdvance={(professionalStatus) =>
            selectAndAdvance({ professionalStatus }, "professionalStatus")
          }
        />
      ) : null}

      {step === "birthAndPostal" ? (
        <StepBirthAndPostalV2
          data={data}
          errors={errors}
          disabled={isAdvancing}
          hideOwnBirthDate={askAgeInsteadOfBirthDate}
          hidePostalCode={false}
          onChangeBirthDate={(birthDate) => patch({ birthDate })}
          onPostalCode={setPostalCode}
          onNext={goNextFromBirthAndPostal}
        />
      ) : null}

      {step === "identity" ? (
        <StepIdentityV2
          data={data}
          errors={errors}
          disabled={isAdvancing}
          onPatch={patch}
          onNext={goNextFromIdentity}
        />
      ) : null}

      {step === "email" ? (
        <StepEmailV2
          data={data}
          errors={errors}
          disabled={isAdvancing}
          onPatch={patch}
          onNext={goNextFromEmail}
        />
      ) : null}

      {step === "phone" ? (
        <StepPhoneV2
          data={data}
          errors={errors}
          disabled={
            isAdvancing ||
            isCheckingEligibility ||
            otpSending ||
            otpVerifying
          }
          onPatch={patch}
          onNext={goNextFromPhone}
        />
      ) : null}

      {step === "searching" ? (
        <StepSearchingV2
          errorMessage={eligibilityError}
          onRetry={() => {
            void checkEligibility({ skipFieldValidation: true });
          }}
        />
      ) : null}

      {step === "eligiblePartners" ? (
        <StepEligiblePartnersV2
          partners={eligiblePartners}
          data={data}
          errors={errors}
          acquireError={acquireError}
          submitting={otpVerifying}
          consentVariant={consentVariant}
          onPatch={(partial) => {
            setAcquireError(false);
            patch(partial);
          }}
          onConfirm={confirmDossier}
        />
      ) : null}

      {step === "phoneVerify" ? (
        <StepPhoneVerifyV2
          phone={data.phone}
          verifying={otpVerifying}
          sending={otpSending}
          errorMessage={otpError}
          errorCode={otpErrorCode}
          errorNonce={otpErrorNonce}
          statusMessage={otpStatus}
          resendCooldownSec={resendCooldownSec}
          onConfirm={(code) => {
            void confirmOtp(code);
          }}
          onReadyForSms={() => {
            void sendPhoneOtp();
          }}
          onEditPhone={() => {
            setPhoneProofReady(false);
            setOtpError(null);
            setOtpErrorCode(null);
            setOtpStatus(null);
            goTo("phone");
          }}
        />
      ) : null}

      {step === "confirmation" ? (
        <StepConfirmationV2
          firstName={data.firstName}
          partners={eligiblePartners}
        />
      ) : null}
    </div>
  );

  return (
    <SeniorFormContext.Provider value>
      <RedesignFormContext.Provider value>
        <div ref={formRootRef} className="w-full scroll-mt-24">
        <div
          id="formulaire-devis"
          className={
            leaderSkin
              ? "form-leader relative bg-white"
              : "relative overflow-hidden rounded-[28px] border border-[#ddd6fe] bg-white shadow-[0_10px_30px_-18px_rgba(98,41,208,0.45)]"
          }
        >
          <div
            className={`relative grid gap-4 px-4 pb-4 min-[760px]:px-7 min-[760px]:pb-5 ${
              step !== "confirmation" && canGoBack
                ? "pt-12 min-[760px]:pt-[3.25rem]"
                : "pt-4 min-[760px]:pt-5"
            }`}
          >
            {step !== "confirmation" && canGoBack ? (
              <FormBackButton
                onBack={goBack}
                disabled={
                  isAdvancing ||
                  isCheckingEligibility ||
                  otpVerifying ||
                  otpSending
                }
                label="Étape précédente"
                className="absolute left-1.5 top-1.5 z-20 sm:left-2.5 sm:top-2"
              />
            ) : null}
            {showProgress && !leaderSkin ? (
              <ProgressBar
                current={progressCurrent}
                total={questionSteps.length}
                durationLabel={progressDurationLabel}
              />
            ) : null}
            {stepContent}

            <p className="form-v2-no-call-note flex items-center justify-center gap-2 text-[0.95rem] text-zinc-600">
              <span
                aria-hidden="true"
                className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border border-emerald-600 bg-emerald-600 text-white"
              >
                <svg
                  viewBox="0 0 16 16"
                  className="h-2.5 w-2.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                </svg>
              </span>
              Personne ne vous appelle sans votre accord
            </p>

            {step === "confirmation" ? (
              <nav
                aria-label="Informations légales"
                className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[0.8125rem] text-zinc-500"
              >
                <Link
                  href="/politique-de-confidentialite"
                  className="underline underline-offset-2 hover:text-brand"
                >
                  Politique de confidentialité
                </Link>
                <span aria-hidden="true">/</span>
                <Link
                  href="/retirer-mon-consentement"
                  className="underline underline-offset-2 hover:text-brand"
                >
                  Gérer mon consentement
                </Link>
                <span aria-hidden="true">/</span>
                <Link
                  href="/partenaires"
                  className="underline underline-offset-2 hover:text-brand"
                >
                  Partenaires
                </Link>
              </nav>
            ) : null}
          </div>
        </div>
        </div>
      </RedesignFormContext.Provider>
    </SeniorFormContext.Provider>
  );
}
