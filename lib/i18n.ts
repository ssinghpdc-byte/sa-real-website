/**
 * Locale plumbing for the bilingual public site.
 *
 * German is the default: ~99% of leads arrive from German-language Instagram
 * ads, so an unknown visitor gets `/de`. English exists because the ICP is
 * expats working in Germany.
 */

export const LOCALES = ["de", "en"] as const;

export type Lang = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Lang = "de";

/** Cookie an explicit `?lang=` choice is remembered in. */
export const LANG_COOKIE = "sre_lang";

export function isLang(value: unknown): value is Lang {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/**
 * Pick a locale from an `Accept-Language` header. Anything that is not
 * explicitly English falls through to German.
 */
export function localeFromAcceptLanguage(header: string | null): Lang {
  if (!header) return DEFAULT_LOCALE;

  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params
        .map((p) => p.trim())
        .find((p) => p.startsWith("q="))
        ?.slice(2);
      return { tag: tag.trim().toLowerCase(), q: q ? Number(q) : 1 };
    })
    .filter((entry) => entry.tag.length > 0 && !Number.isNaN(entry.q))
    .sort((a, b) => b.q - a.q);

  for (const { tag } of ranked) {
    const primary = tag.split("-")[0];
    if (primary === "de") return "de";
    if (primary === "en") return "en";
  }

  return DEFAULT_LOCALE;
}

/** Pick the entry for `lang` out of a `{ de, en }` pair. */
export function pick<T>(lang: Lang, pair: Record<Lang, T>): T {
  return pair[lang];
}

/** Prefix an in-site path with the active locale: `href("de", "/impressum")`. */
export function href(lang: Lang, path: string): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${lang}${clean}`;
}
