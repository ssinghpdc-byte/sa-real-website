"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * Home, /ebook and /webinar are the ad landing pages, in the reference's mould:
 * logo, one line of info, nothing else to click away to. Every other page
 * (including /ebook/danke) keeps the full site header, except /webinar/danke,
 * where WebinarJam lands registrants: logo only, per Sandeep (2026-12-06).
 * The two headers are server-rendered and passed in; this only picks one.
 */
export function HeaderSwitch({
  landing,
  landingEbook,
  landingWebinar,
  landingThanks,
  site,
}: {
  landing: ReactNode;
  landingEbook: ReactNode;
  landingWebinar: ReactNode;
  landingThanks: ReactNode;
  site: ReactNode;
}) {
  const pathname = usePathname() ?? "";
  if (/^\/(de|en)\/?$/.test(pathname)) return <>{landing}</>;
  if (/^\/(de|en)\/ebook\/?$/.test(pathname)) return <>{landingEbook}</>;
  if (/^\/(de|en)\/webinar\/?$/.test(pathname)) return <>{landingWebinar}</>;
  if (/^\/(de|en)\/webinar\/danke\/?$/.test(pathname)) return <>{landingThanks}</>;
  return <>{site}</>;
}
