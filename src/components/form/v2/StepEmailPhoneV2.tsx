"use client";

import { useEffect, useRef, useState } from "react";
import { type QuoteFormData } from "@/components/form/types";
import { FormNavigation } from "@/components/form/FormNavigation";
import type { FieldErrors } from "@/components/form/validation";
import {
  SENIOR_ERROR,
  SENIOR_LABEL,
  useFormInputClass,
} from "@/components/form/seniorForm";
import {
  getV2PhoneInputError,
  normalizeV2PhoneToE164,
} from "@/lib/v2/phone";
import {
  getV2EmailClientIssue,
  isV2PhoneComplete,
  validateV2EmailOnServer,
  V2_EMAIL_INVALID_MESSAGE,
  V2_EMAIL_VERIFYING_MESSAGE,
} from "./emailValidation";

type Props = {
  data: QuoteFormData;
  errors: FieldErrors;
  disabled?: boolean;
  /** Optional heading above the two fields. `/tiktok-pierre` only. */
  title?: string;
  /** Green reassurance under the heading. `/tiktok-pierre` only. */
  notice?: { title: string; body: string };
  onPatch: (patch: Partial<QuoteFormData>) => void;
  /** Same handler as the phone step: save E.164, then OTP or landline precheck. */
  onNext: () => void;
};

type EmailUiState =
  | { status: "idle" }
  | { status: "verifying" }
  | { status: "ok"; email: string }
  | {
      status: "error";
      email: string;
      message: string;
      suggestion?: string;
    };

/**
 * `/tiktok` only. Email and phone on one screen, with the same fields,
 * help texts, SMS notice and validation as the two separate steps.
 */
export function StepEmailPhoneV2({
  data,
  errors,
  disabled = false,
  title,
  notice,
  onPatch,
  onNext,
}: Props) {
  const inputClass = useFormInputClass();
  const inputErrorClass = `${inputClass} border-error focus:border-error focus:ring-error/20`;
  const [emailUi, setEmailUi] = useState<EmailUiState>({ status: "idle" });
  const [emailTouched, setEmailTouched] = useState(false);
  const [phoneTouched, setPhoneTouched] = useState(false);
  const verifySeq = useRef(0);
  const verifyPromiseRef = useRef<Promise<boolean> | null>(null);
  const nextLock = useRef(false);

  const emailTrimmed = data.email.trim();
  const clientIssue = getV2EmailClientIssue(data.email);
  const emailServerOk =
    emailUi.status === "ok" && emailUi.email === emailTrimmed;
  const phoneOk = isV2PhoneComplete(data);

  const emailErrorMessage = (() => {
    if (errors.email) return errors.email;
    if (!emailTouched) return null;
    if (clientIssue) return clientIssue.message;
    if (emailUi.status === "error" && emailUi.email === emailTrimmed) {
      return emailUi.message;
    }
    return null;
  })();

  const suggestion =
    (clientIssue?.kind === "typo" ? clientIssue.suggestion : undefined) ??
    (emailUi.status === "error" && emailUi.email === emailTrimmed
      ? emailUi.suggestion
      : undefined);

  const showEmailError = Boolean(emailErrorMessage);
  const showVerifying =
    emailUi.status === "verifying" && !clientIssue && !showEmailError;

  const phoneErrorMessage =
    errors.phone || (phoneTouched ? getV2PhoneInputError(data.phone) : null);
  const showPhoneError = Boolean(phoneErrorMessage);

  useEffect(() => {
    setEmailUi((prev) => {
      if (
        (prev.status === "ok" || prev.status === "error") &&
        prev.email !== emailTrimmed
      ) {
        return { status: "idle" };
      }
      return prev;
    });
  }, [emailTrimmed]);

  function runServerValidation(email: string): Promise<boolean> {
    const seq = ++verifySeq.current;
    setEmailUi({ status: "verifying" });

    const promise = (async (): Promise<boolean> => {
      try {
        const result = await validateV2EmailOnServer(email);
        if (seq !== verifySeq.current) return false;

        if (result.ok) {
          setEmailUi({ status: "ok", email });
          return true;
        }

        setEmailUi({
          status: "error",
          email,
          message: result.message || V2_EMAIL_INVALID_MESSAGE,
          ...(result.suggestion ? { suggestion: result.suggestion } : {}),
        });
        return false;
      } catch {
        if (seq !== verifySeq.current) return false;
        setEmailUi({
          status: "error",
          email,
          message: V2_EMAIL_INVALID_MESSAGE,
        });
        return false;
      } finally {
        if (verifySeq.current === seq) {
          verifyPromiseRef.current = null;
        }
      }
    })();

    verifyPromiseRef.current = promise;
    return promise;
  }

  async function handleEmailBlur() {
    setEmailTouched(true);
    const issue = getV2EmailClientIssue(data.email);
    if (issue) {
      verifySeq.current += 1;
      verifyPromiseRef.current = null;
      setEmailUi({
        status: "error",
        email: emailTrimmed,
        message: issue.message,
        ...(issue.kind === "typo" ? { suggestion: issue.suggestion } : {}),
      });
      return;
    }

    if (!emailTrimmed) return;
    if (emailUi.status === "ok" && emailUi.email === emailTrimmed) return;
    if (emailUi.status === "verifying" && verifyPromiseRef.current) return;

    await runServerValidation(emailTrimmed);
  }

  function applySuggestion(nextEmail: string) {
    onPatch({ email: nextEmail });
    setEmailTouched(true);
    verifySeq.current += 1;
    verifyPromiseRef.current = null;
    setEmailUi({ status: "idle" });

    void (async () => {
      const issue = getV2EmailClientIssue(nextEmail);
      if (issue) {
        setEmailUi({
          status: "error",
          email: nextEmail.trim(),
          message: issue.message,
          ...(issue.kind === "typo" ? { suggestion: issue.suggestion } : {}),
        });
        return;
      }
      await runServerValidation(nextEmail.trim());
    })();
  }

  function handlePhoneBlur() {
    setPhoneTouched(true);
    const e164 = normalizeV2PhoneToE164(data.phone);
    if (e164 && e164 !== data.phone.trim()) {
      onPatch({ phone: e164 });
    }
  }

  async function handleNext() {
    if (nextLock.current || disabled) return;
    setEmailTouched(true);
    setPhoneTouched(true);

    const issue = getV2EmailClientIssue(data.email);
    const phoneError = getV2PhoneInputError(data.phone);
    if (issue) {
      setEmailUi({
        status: "error",
        email: emailTrimmed,
        message: issue.message,
        ...(issue.kind === "typo" ? { suggestion: issue.suggestion } : {}),
      });
    }
    if (issue || phoneError || !emailTrimmed || !phoneOk) return;

    const e164 = normalizeV2PhoneToE164(data.phone);
    if (e164 && e164 !== data.phone.trim()) {
      onPatch({ phone: e164 });
    }

    nextLock.current = true;
    try {
      if (!emailServerOk) {
        const ok = verifyPromiseRef.current
          ? await verifyPromiseRef.current
          : await runServerValidation(emailTrimmed);
        if (!ok) return;
      }
      onNext();
    } finally {
      nextLock.current = false;
    }
  }

  return (
    <div>
      {title ? (
        <h2 className="contact-step-title mb-3 text-balance text-center">
          {title}
        </h2>
      ) : null}
      {notice ? (
        <div className="mb-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-left sm:px-4 sm:py-3.5">
          <p className="flex items-start gap-2.5 text-[0.875rem] leading-snug text-emerald-950 sm:text-[0.9rem]">
            <span
              className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[0.65rem] font-bold text-white"
              aria-hidden="true"
            >
              ✓
            </span>
            <span>
              <span className="block font-bold">{notice.title}</span>
              <span className="mt-0.5 block font-medium text-emerald-900">
                {notice.body}
              </span>
            </span>
          </p>
        </div>
      ) : null}
      <div>
        <label htmlFor="v2-email" className={SENIOR_LABEL}>
          Votre adresse e-mail
        </label>
        <input
          id="v2-email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="jean.dupont@exemple.fr"
          value={data.email}
          onChange={(event) => {
            onPatch({ email: event.target.value });
          }}
          onBlur={() => {
            void handleEmailBlur();
          }}
          aria-invalid={showEmailError}
          className={showEmailError ? inputErrorClass : inputClass}
        />
        {showVerifying ? (
          <p className="mt-2 text-sm text-zinc-500" aria-live="polite">
            {V2_EMAIL_VERIFYING_MESSAGE}
          </p>
        ) : null}
        {emailErrorMessage ? (
          <p className={SENIOR_ERROR} role="alert">
            {emailErrorMessage}
          </p>
        ) : (
          <p className="mt-2 text-[0.8125rem] leading-snug text-zinc-500 sm:text-sm">
            Pour vous envoyer le récapitulatif de votre demande.
          </p>
        )}
        {suggestion ? (
          <button
            type="button"
            className="mt-2 text-left text-sm font-semibold text-[#5b21b6] underline-offset-2 hover:underline"
            onClick={() => applySuggestion(suggestion)}
          >
            Utiliser {suggestion}
          </button>
        ) : null}
      </div>

      <div className="mt-4">
        <label htmlFor="v2-phone" className={SENIOR_LABEL}>
          Votre numéro de téléphone
        </label>
        <input
          id="v2-phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="06 12 34 56 78"
          value={data.phone}
          onChange={(event) => onPatch({ phone: event.target.value })}
          onBlur={handlePhoneBlur}
          aria-invalid={showPhoneError}
          className={showPhoneError ? inputErrorClass : inputClass}
        />
        {phoneErrorMessage ? (
          <p className={SENIOR_ERROR} role="alert">
            {phoneErrorMessage}
          </p>
        ) : (
          <p className="mt-2 text-[0.8125rem] leading-snug text-zinc-500 sm:text-sm">
            Pour valider votre demande et adapter vos devis.
          </p>
        )}
      </div>

      <aside
        className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-[#fffbeb] px-3 py-2 text-left sm:px-3.5 sm:py-2.5"
        aria-label="Vérification du téléphone mobile par code SMS"
      >
        <span
          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center text-amber-700/80"
          aria-hidden
        >
          <svg
            viewBox="0 0 24 24"
            className="h-[1.125rem] w-[1.125rem]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="5" y="2" width="14" height="20" rx="2.5" />
            <path d="M10 18h4" />
            <path d="M9 7h4.5" />
            <path d="M9 10.5h6" />
          </svg>
        </span>
        <p className="min-w-0 text-[0.8125rem] font-semibold leading-snug text-amber-950/80 sm:text-sm">
          Vérification du téléphone mobile par code SMS.
        </p>
      </aside>

      {/*
        preventDefault on mousedown: clicking Continuer while an input is
        focused would otherwise blur → start MX check → disable the button
        before click fires, forcing a second press.
      */}
      <div
        onMouseDown={(event) => {
          if ((event.target as HTMLElement).closest("button")) {
            event.preventDefault();
          }
        }}
      >
        <FormNavigation
          onNext={() => {
            void handleNext();
          }}
          nextLabel={
            disabled || emailUi.status === "verifying"
              ? "Vérification…"
              : "Continuer"
          }
          disabled={disabled}
          canContinue={
            !disabled && Boolean(emailTrimmed) && !clientIssue && phoneOk
          }
        />
      </div>
    </div>
  );
}
