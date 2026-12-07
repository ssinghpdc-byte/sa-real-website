"use client";

import { useSyncExternalStore } from "react";

/**
 * The site's one consent decision: may marketing tools (today: the Meta Pixel)
 * run, yes or no.
 *
 * German TDDDG §25 requires that consent *before* the pixel touches the
 * visitor's device, so the default is "undecided", which behaves exactly like
 * "denied". The decision itself is stored in localStorage: remembering a
 * consent choice is strictly necessary and needs no consent of its own.
 *
 * Bump the key's version when the set of tools changes materially, so every
 * visitor is asked again.
 */

export const CONSENT_KEY = "sre_consent_v1";
const CONSENT_EVENT = "sre:consent";

export type ConsentState = "granted" | "denied" | null;

/** Fallback when localStorage throws, so a click still takes effect. */
let memory: ConsentState = null;

export function readConsent(): ConsentState {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

/** The decision, including one held in memory when storage is blocked. */
export function currentConsent(): ConsentState {
  return readConsent() ?? memory;
}

export function writeConsent(value: "granted" | "denied") {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Private mode or blocked storage: the choice holds for this page view only.
  }
  memory = value;
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

/** Forget the decision, which shows the banner again. */
export function resetConsent() {
  try {
    window.localStorage.removeItem(CONSENT_KEY);
  } catch {}
  memory = null;
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CONSENT_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/**
 * The current decision. `undefined` during server render and hydration, so a
 * caller can tell "not known yet" from "undecided" and not flash the banner.
 */
export function useConsent(): ConsentState | undefined {
  return useSyncExternalStore(
    subscribe,
    currentConsent,
    () => undefined,
  );
}
