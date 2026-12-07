"use client";

import { useEffect } from "react";

/**
 * Thank-you page half of app/api/webinar/attribution: WebinarJam redirects
 * here with the registration in the URL. ATTRIBUTION_STASH_SCRIPT
 * (./attribution-stash.ts, run inline
 * while the HTML parses, before React or the Meta Pixel) moves those
 * parameters into sessionStorage and strips them from the address bar, so the
 * registrant's email never reaches the pixel, browser history or analytics.
 * This component then sends them, with the first-touch UTMs, to the server.
 */

import { STASH_KEY } from "./attribution-stash";

export function WebinarAttribution() {
  useEffect(() => {
    let query: string | null = null;
    let utm: Record<string, string> = {};
    try {
      query = sessionStorage.getItem(STASH_KEY);
      sessionStorage.removeItem(STASH_KEY);
      utm = JSON.parse(localStorage.getItem("sa_utm") || "{}");
    } catch {}
    if (!query) return;
    const params = Object.fromEntries(new URLSearchParams(query));
    void fetch("/api/webinar/attribution", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ params, utm }),
      keepalive: true,
    }).catch(() => {});
  }, []);
  return null;
}
