"use client";

import type { ReactNode } from "react";
import type { QuoteFormData } from "@/components/form/types";
import type { FieldErrors } from "@/components/form/validation";

/*
 * `/mutuelle-senior` (leader skin) step UI: centered bold question, grey
 * subline, stacked flat colour buttons. Logic stays in QuoteFormV2.
 */

export const LEADER_TITLE =
  "leader-title text-center text-[1.2rem] font-bold leading-[1.45] text-[#212529] sm:text-[1.15rem]";
export const LEADER_SUBTITLE =
  "leader-subtitle mt-3 text-center text-[1rem] leading-[1.5] text-[#212529] sm:text-[0.95rem]";
export const LEADER_BUTTON =
  "leader-btn block w-full rounded-[6px] bg-[#7c3aed] px-4 py-[0.7rem] text-center text-[1.15rem] font-normal leading-[1.5] text-white transition hover:bg-[#6d28d9] disabled:opacity-60 sm:text-[1rem]";
const LEADER_ERROR = "mt-3 text-center text-[0.95rem] text-red-600";

export type LeaderOption = { id: string; label: string; icon?: ReactNode };

export function LeaderChoiceStep({
  title,
  subtitle,
  options,
  selectedId,
  disabled = false,
  tiles = false,
  error,
  onSelect,
}: {
  title: string;
  subtitle: string;
  options: readonly LeaderOption[];
  selectedId?: string;
  disabled?: boolean;
  /** Large square tiles with an icon (civilité). */
  tiles?: boolean;
  error?: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="pb-2">
      <h2 className={LEADER_TITLE}>{title}</h2>
      <p className={LEADER_SUBTITLE}>{subtitle}</p>
      <div
        role="group"
        aria-label={title}
        className={
          tiles
            ? "mx-auto mt-8 grid w-[62%] max-w-[230px] gap-5 sm:w-[230px] lg:w-[170px] lg:gap-4"
            : "mx-auto mt-8 grid w-[80%] max-w-[320px] gap-[0.6rem] sm:w-[240px]"
        }
      >
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            disabled={disabled}
            data-selected={selectedId === option.id ? "true" : undefined}
            onClick={() => onSelect(option.id)}
            className={`${LEADER_BUTTON}${
              tiles
                ? " flex aspect-[1/0.97] flex-col items-center justify-center gap-4 rounded-[8px] text-[1.15rem]"
                : ""
            }${selectedId === option.id ? " bg-[#5b21b6]" : ""}`}
          >
            {option.icon}
            <span>{option.label}</span>
          </button>
        ))}
      </div>
      {error ? (
        <p className={LEADER_ERROR} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function MaleIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden>
      <circle cx="26" cy="38" r="15" stroke="currentColor" strokeWidth="6" />
      <path
        d="M37 27 52 12M38 12h14v14"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FemaleIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden>
      <circle cx="32" cy="22" r="15" stroke="currentColor" strokeWidth="6" />
      <path
        d="M32 37v22M22 49h20"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

const INPUT =
  "block w-full rounded-[4px] border border-[#ced4da] bg-white px-3 py-[0.55rem] text-[1rem] text-[#212529] outline-none focus:border-[#a78bfa] focus:shadow-[0_0_0_0.2rem_rgba(124,58,237,0.25)]";
const LABEL = "mb-1 block text-left text-[1rem] text-[#212529]";

export function LeaderIdentityStep({
  data,
  errors,
  disabled = false,
  onPatch,
  onNext,
}: {
  data: QuoteFormData;
  errors: FieldErrors;
  disabled?: boolean;
  onPatch: (patch: Partial<QuoteFormData>) => void;
  onNext: () => void;
}) {
  return (
    <form
      className="pb-2"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        onNext();
      }}
    >
      <h2 className={LEADER_TITLE}>Quel est votre nom et votre prénom ?</h2>
      <p className={LEADER_SUBTITLE}>
        Pour un accompagnement adapté à votre demande
      </p>
      <div className="mx-auto mt-6 grid max-w-[420px] gap-2">
        <div>
          <label htmlFor="leader-lastName" className={LABEL}>
            Nom*
          </label>
          <input
            id="leader-lastName"
            autoComplete="family-name"
            value={data.lastName}
            disabled={disabled}
            onChange={(event) => onPatch({ lastName: event.target.value })}
            className={INPUT}
          />
          {errors.lastName ? (
            <p className="mt-1 text-[0.9rem] text-red-600" role="alert">
              {errors.lastName}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="leader-firstName" className={LABEL}>
            Prénom*
          </label>
          <input
            id="leader-firstName"
            autoComplete="given-name"
            value={data.firstName}
            disabled={disabled}
            onChange={(event) => onPatch({ firstName: event.target.value })}
            className={INPUT}
          />
          {errors.firstName ? (
            <p className="mt-1 text-[0.9rem] text-red-600" role="alert">
              {errors.firstName}
            </p>
          ) : null}
        </div>
        <button
          type="submit"
          disabled={disabled}
          className={`${LEADER_BUTTON} mx-auto mt-3 w-[64%] max-w-[240px]`}
        >
          Suivant
        </button>
      </div>
    </form>
  );
}
