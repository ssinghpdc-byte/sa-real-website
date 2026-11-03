"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * Home and /ebook are the two ad landing pages, in the reference's mould:
 * logo, one line of info, nothing else to click away to. Every other page
 * (including /ebook/danke) keeps the full site header.
 * The two headers are server-rendered and passed in; this only picks one.
 */
export function HeaderSwitch({ landing, site }: { landing: ReactNode; site: ReactNode }) {
  const pathname = usePathname() ?? "";
  const isHome = /^\/(de|en)(\/ebook)?\/?$/.test(pathname);
  return <>{isHome ? landing : site}</>;
}
