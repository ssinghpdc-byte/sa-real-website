"use client";

import { useEffect } from "react";

/**
 * WebinarJam registration, per "Affiliate-Tracking_Webinar_WealthyWiseJim_EN.pdf"
 * (2026-12-06): every sign-up button on /webinar is a WebinarJam embed button,
 * and the embed script is loaded ONCE for all of them.
 *
 * How the vendor script behaves (read from embed-button, 2026-12-07):
 * - On load it binds a click handler to every `[data-webinarHash=<hash>]`
 *   element already in the DOM - no event delegation - so the buttons must be
 *   rendered before it runs (they are: this effect runs after hydration).
 * - It guards itself with `window.wj[hash].button` and returns early if set, so
 *   after a client-side navigation back to /webinar the new buttons would stay
 *   unbound. We clear that guard and inject it again on every mount.
 * - The attribute is written lowercase (`data-webinarhash`) for React; HTML
 *   attribute names are case-insensitive, so the vendor's
 *   `[data-webinarHash=...]` selector still matches.
 * - It reads utm_* from the PAGE URL when a button is clicked. The first-touch
 *   copy in localStorage (`sa_utm`) is appended to the script URL as the PDF
 *   asks, so a return visit without parameters keeps the affiliate source.
 */

export const WEBINARJAM_HASH = "722x8ghm";
const SCRIPT_ID = "wj-embed-script";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const STORAGE_KEY = "sa_utm";

type WjWindow = Window & { wj?: Record<string, Record<string, unknown> | undefined> };

function firstTouchUtm(): Record<string, string> {
  const params = new URLSearchParams(window.location.search);
  let saved: Record<string, string> = {};
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {}
  if (!saved.utm_source && params.get("utm_source")) {
    for (const k of UTM_KEYS) {
      const v = params.get(k);
      if (v) saved[k] = v;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {}
  }
  return saved;
}

/** Loads the WebinarJam embed script. Render once per page, after the buttons. */
export function WebinarJamScript({ buttonText }: { buttonText: string }) {
  useEffect(() => {
    const utm = firstTouchUtm();
    let src =
      `https://event.webinarjam.com/register/${WEBINARJAM_HASH}/embed-button` +
      `?formTemplate=2&formColor=1&buttonText=${encodeURIComponent(buttonText)}`;
    for (const k of UTM_KEYS) {
      if (utm[k]) src += `&${k}=${encodeURIComponent(utm[k])}`;
    }

    // Re-arm the vendor's "already loaded" guard so this mount's buttons get bound.
    const w = window as WjWindow;
    if (w.wj?.[WEBINARJAM_HASH]) delete w.wj[WEBINARJAM_HASH].button;
    document.getElementById(SCRIPT_ID)?.remove();

    const s = document.createElement("script");
    s.id = SCRIPT_ID;
    s.src = src;
    s.async = true;
    document.body.appendChild(s);
  }, [buttonText]);

  return null;
}

/** One WebinarJam sign-up button. Opens the WebinarJam form in an overlay. */
export function WebinarJamButton({ label }: { label: string }) {
  return (
    <div className="wb-wj">
      <button type="button" className="wj-embed-button wb-wj__btn" data-webinarhash={WEBINARJAM_HASH}>
        {label}
      </button>
    </div>
  );
}
