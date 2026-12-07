"use client";

import { resetConsent } from "@/lib/consent";

/** Footer link that forgets the consent decision, so the banner shows again. */
export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button type="button" className="sre-footer__linkbtn" onClick={resetConsent}>
      {label}
    </button>
  );
}
