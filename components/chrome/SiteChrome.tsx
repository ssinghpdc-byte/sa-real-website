import type { Lang } from "@/lib/i18n";

/** Placeholder — replaced by the announcement bar + nav + footer in Phase 2. */
export function SiteChrome({
  lang,
  children,
}: {
  lang: Lang;
  children: React.ReactNode;
}) {
  return <div data-lang={lang}>{children}</div>;
}
