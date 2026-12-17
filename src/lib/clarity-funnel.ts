/**
 * Microsoft Clarity funnel events for the V2 quote form.
 * Clarity itself is loaded by GTM; this only sends one custom event per form
 * screen reached (no answers, no PII), so Clarity can build a step-by-step funnel.
 * The queue stub is the one from Clarity's official snippet: events sent before
 * Clarity loads are replayed by Clarity, and are simply ignored if it never loads.
 */

type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[][] };

declare global {
  interface Window {
    clarity?: ClarityFn;
  }
}

function clarity(): ClarityFn | null {
  if (typeof window === "undefined") return null;
  if (typeof window.clarity !== "function") {
    const stub: ClarityFn = (...args: unknown[]) => {
      (stub.q = stub.q || []).push(args);
    };
    window.clarity = stub;
  }
  return window.clarity;
}

const sent = new Set<string>();

/** Sends a Clarity custom event once per page load (e.g. "form_03_professionalStatus"). */
export function trackClarityFormEvent(name: string): void {
  if (sent.has(name)) return;
  const fn = clarity();
  if (!fn) return;
  sent.add(name);
  try {
    fn("event", name);
  } catch {
    // Tracking must never break the form.
  }
}

export function clarityStepEventName(stepNumber: number, stepId: string): string {
  return `form_${String(stepNumber).padStart(2, "0")}_${stepId}`;
}
