"use client";

import { FormNavigation } from "@/components/form/FormNavigation";
import type { QuoteFormData } from "@/components/form/types";
import { validateStep, type FieldErrors } from "@/components/form/validation";
import { normalizePostalCode } from "@/lib/location-service";
import {
  SENIOR_ERROR,
  SENIOR_LABEL,
  useFormInputClass,
} from "@/components/form/seniorForm";

type Props = {
  data: QuoteFormData;
  errors: FieldErrors;
  disabled?: boolean;
  /** `/tranches-age` — the postal code is asked here, not on its own screen. */
  askPostalCode?: boolean;
  onPatch: (patch: Partial<QuoteFormData>) => void;
  onNext: () => void;
};

export function validateV2IdentityNames(data: QuoteFormData): FieldErrors {
  const errors: FieldErrors = {};
  if (!data.firstName.trim()) errors.firstName = "Indiquez votre prénom.";
  if (!data.lastName.trim()) errors.lastName = "Indiquez votre nom.";
  return errors;
}

export function validateV2PostalCode(data: QuoteFormData): FieldErrors {
  return validateStep("birthAndPostal", data, { skipOwnBirthDate: true });
}

/**
 * V2 — prénom / nom avant e-mail, puis téléphone.
 */
export function StepIdentityV2({
  data,
  errors,
  disabled = false,
  askPostalCode = false,
  onPatch,
  onNext,
}: Props) {
  const inputClass = useFormInputClass();
  const canContinue =
    Boolean(data.firstName.trim()) &&
    Boolean(data.lastName.trim()) &&
    (!askPostalCode || Object.keys(validateV2PostalCode(data)).length === 0);

  return (
    <div>
      <h2 className="text-balance text-center font-poppins text-[1.35rem] font-extrabold leading-tight tracking-[-0.02em] text-brand sm:text-[1.55rem]">
        Comment vous appelez-vous&nbsp;?
      </h2>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="v2-firstName" className={SENIOR_LABEL}>
            Prénom
          </label>
          <input
            id="v2-firstName"
            autoComplete="given-name"
            value={data.firstName}
            disabled={disabled}
            onChange={(event) => onPatch({ firstName: event.target.value })}
            className={inputClass}
          />
          {errors.firstName ? (
            <p className={SENIOR_ERROR} role="alert">
              {errors.firstName}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="v2-lastName" className={SENIOR_LABEL}>
            Nom
          </label>
          <input
            id="v2-lastName"
            autoComplete="family-name"
            value={data.lastName}
            disabled={disabled}
            onChange={(event) => onPatch({ lastName: event.target.value })}
            className={inputClass}
          />
          {errors.lastName ? (
            <p className={SENIOR_ERROR} role="alert">
              {errors.lastName}
            </p>
          ) : null}
        </div>
      </div>

      {askPostalCode ? (
        <div className="mt-4">
          <label htmlFor="v2-postalCode" className={SENIOR_LABEL}>
            Votre code postal
          </label>
          <input
            id="v2-postalCode"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={5}
            placeholder="Ex. 13006"
            value={data.postalCode}
            disabled={disabled}
            onChange={(event) =>
              onPatch({ postalCode: normalizePostalCode(event.target.value) })
            }
            className={inputClass}
          />
          {errors.postalCode ? (
            <p className={SENIOR_ERROR} role="alert">
              {errors.postalCode}
            </p>
          ) : null}
        </div>
      ) : null}

      <FormNavigation
        onNext={onNext}
        nextLabel="Continuer"
        disabled={disabled || !canContinue}
        canContinue={!disabled && canContinue}
      />
    </div>
  );
}
