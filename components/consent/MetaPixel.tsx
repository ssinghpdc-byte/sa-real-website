"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { useConsent } from "@/lib/consent";
import { trackPixel } from "@/lib/meta-pixel";

/**
 * Sends a Meta Pixel `PageView` on every route, but only once the visitor has
 * accepted (`trackPixel` checks consent and loads the script on first use).
 * Accepting on the banner fires the PageView for the page they are on.
 */
export function MetaPixel() {
  const consent = useConsent();
  const pathname = usePathname();

  useEffect(() => {
    if (consent === "granted") trackPixel("PageView");
  }, [consent, pathname]);

  return null;
}
