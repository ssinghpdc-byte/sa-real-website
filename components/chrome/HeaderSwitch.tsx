"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * Home is a landing page in the reference's mould: logo, one line of info,
 * nothing else to click away to. Every other page keeps the full site header.
 * The two headers are server-rendered and passed in; this only picks one.
 */
export function HeaderSwitch({ landing, site }: { landing: ReactNode; site: ReactNode }) {
  const pathname = usePathname() ?? "";
  const isHome = /^\/(de|en)\/?$/.test(pathname);
  return <>{isHome ? landing : site}</>;
}
