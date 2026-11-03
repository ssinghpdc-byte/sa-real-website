"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * Home and /ebook are the two ad landing pages, in the reference's mould:
 * logo, one line of info, nothing else to click away to. Every other page
 * (including /ebook/danke) keeps the full site header.
 * The two headers are server-rendered and passed in; this only picks one.
 */
export function HeaderSwitch({
  landing,
  landingEbook,
  site,
}: {
  landing: ReactNode;
  landingEbook: ReactNode;
  site: ReactNode;
}) {
  const pathname = usePathname() ?? "";
  if (/^\/(de|en)\/?$/.test(pathname)) return <>{landing}</>;
  if (/^\/(de|en)\/ebook\/?$/.test(pathname)) return <>{landingEbook}</>;
  return <>{site}</>;
}
