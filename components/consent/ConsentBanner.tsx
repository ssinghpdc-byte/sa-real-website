"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

import { useConsent, writeConsent } from "@/lib/consent";
import { revokePixel } from "@/lib/meta-pixel";
import type { ChromeContent } from "@/content/chrome/types";

/**
 * The marketing-cookie banner. Shown until the visitor decides; "Accept" and
 * "Decline" are equally prominent, as German regulators require (a reject
 * option hidden behind "Settings" is not valid consent).
 *
 * Renders nothing during server render and hydration (`useConsent()` is
 * `undefined` there), so a returning visitor never sees it flash.
 */
export function ConsentBanner({ copy, privacyHref }: { copy: ChromeContent["consent"]; privacyHref: string }) {
  const consent = useConsent();
  const previous = useRef(consent);

  // Granted earlier in this page view and now reset or declined: stop the pixel.
  useEffect(() => {
    if (previous.current === "granted" && consent !== "granted") revokePixel();
    previous.current = consent;
  }, [consent]);

  if (consent !== null) return null;

  return (
    <div className="sre-consent" role="dialog" aria-live="polite" aria-labelledby="sre-consent-title">
      <p id="sre-consent-title" className="sre-consent__title">
        {copy.title}
      </p>
      <p className="sre-consent__text">
        {copy.text}{" "}
        <Link href={privacyHref}>{copy.privacyLink}</Link>
      </p>
      <div className="sre-consent__actions">
        <button type="button" className="sre-consent__btn" onClick={() => writeConsent("denied")}>
          {copy.decline}
        </button>
        <button type="button" className="sre-consent__btn" onClick={() => writeConsent("granted")}>
          {copy.accept}
        </button>
      </div>
    </div>
  );
}
