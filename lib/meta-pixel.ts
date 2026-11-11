"use client";

import { currentConsent } from "@/lib/consent";
import { META_PIXEL_ID } from "@/lib/meta-config";

/**
 * Meta (Facebook) Pixel, loaded only after the visitor has accepted marketing
 * cookies (see `lib/consent.ts`). The ID is in `lib/meta-config.ts`.
 */

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: Fbq;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

/**
 * Meta's standard base snippet, as code instead of an inline <script>, so it
 * cannot run before consent. Idempotent: the second call is a no-op.
 */
function install() {
  if (window.fbq) return;

  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  } as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq = fbq;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);

  fbq("consent", "grant");
  fbq("init", META_PIXEL_ID);
}

/**
 * Send a standard event (e.g. "PageView", "Lead"). Does nothing unless the
 * visitor has consented, so a caller never has to check first.
 */
export function trackPixel(event: string, params?: Record<string, unknown>, eventId?: string) {
  if (currentConsent() !== "granted") return;
  install();
  if (eventId) window.fbq?.("track", event, params ?? {}, { eventID: eventId });
  else if (params) window.fbq?.("track", event, params);
  else window.fbq?.("track", event);
}

/**
 * What a lead form sends to its API route so the server can repeat the event
 * through the Conversions API (`lib/meta-capi.ts`) under the same ID.
 */
export function pixelContext() {
  const cookie = (name: string) =>
    document.cookie.split("; ").find((c) => c.startsWith(`${name}=`))?.slice(name.length + 1);
  return {
    consent: currentConsent() === "granted",
    eventId: crypto.randomUUID(),
    fbp: cookie("_fbp"),
    fbc: cookie("_fbc"),
    url: window.location.href,
  };
}

/**
 * The visitor withdrew consent: stop sending and drop the pixel's own
 * first-party cookies. The already-loaded script stays in memory until the
 * next navigation, but sends nothing after `revoke`.
 */
export function revokePixel() {
  window.fbq?.("consent", "revoke");
  for (const name of ["_fbp", "_fbc"]) {
    const host = window.location.hostname;
    const domains = ["", host, `.${host.replace(/^www\./, "")}`];
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}
