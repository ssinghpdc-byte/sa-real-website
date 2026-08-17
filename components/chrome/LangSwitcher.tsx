"use client";

import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/i18n";
import { LOCALES } from "@/lib/i18n";
import type { ChromeContent } from "@/content/chrome/types";

/**
 * Swaps the first path segment for the other locale, preserving the rest of
 * the path. `usePathname` needs no Suspense boundary (only `useSearchParams`
 * does), so this stays a small standalone client component.
 */
export function LangSwitcher({
  lang,
  labels,
}: {
  lang: Lang;
  labels: ChromeContent["langSwitch"];
}) {
  const pathname = usePathname() ?? `/${lang}`;
  const rest = pathname.split("/").slice(2).join("/");

  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 13 }}>
      {LOCALES.map((locale, i) => {
        const href = `/${locale}${rest ? `/${rest}` : ""}`;
        const active = locale === lang;
        return (
          <span key={locale} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {i > 0 && <span style={{ color: "var(--hairline,#d9d9dd)" }}>/</span>}
            <a
              href={href}
              aria-current={active ? "true" : undefined}
              style={{
                color: active ? "var(--ink,#212121)" : "var(--slate,#75758a)",
                textDecoration: "none",
                fontWeight: active ? 500 : 400,
              }}
            >
              {labels[locale]}
            </a>
          </span>
        );
      })}
    </div>
  );
}
