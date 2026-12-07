import { NextResponse, type NextRequest } from "next/server";

import {
  DEFAULT_LOCALE,
  LANG_COOKIE,
  isLang,
  localeFromAcceptLanguage,
} from "@/lib/i18n";

/**
 * Locale routing. Next.js 16 renamed `middleware.ts` to `proxy.ts`.
 *
 * Two jobs, and nothing else:
 *   1. `/` (and any unprefixed path) goes to a locale — an explicit `?lang=`,
 *      then the remembered cookie, then `Accept-Language`, then German.
 *   2. `?lang=` on an already-prefixed path switches locale and is remembered,
 *      preserving the behaviour of the site this replaces.
 */

/**
 * The only top-level paths that have a localised page. This is an ALLOWLIST on
 * purpose, and it is load-bearing.
 *
 * It used to be a blocklist (`/api`, `/_next`, a list of static extensions)
 * plus a negative-lookahead matcher. That let Vercel BotID's client script —
 * served from a randomised, dot-containing path like
 * `/149e9513-…/a-4-a/c.js` — fall through to the locale logic, which
 * redirected it to `/en/149e9513-…/c.js` and 404'd it. With its script gone
 * BotID could never issue a token, so the form's fetch hung forever and every
 * submission sat at "sending" without a single POST reaching the function.
 *
 * A blocklist has to anticipate every path some third party might invent. An
 * allowlist cannot: anything not named here passes straight through untouched.
 * Add a page here when you add a route under `app/[lang]/`.
 */
const LOCALISED_PATHS = new Set([
  "", // the locale root, e.g. /de
  "deal-of-the-week",
  "impressum",
  "datenschutz",
  "agb",
  "danke",
  "webinar",
  "termin", // /termin/danke, the Calendly redirect: lands in the visitor's language
]);

export function proxy(request: NextRequest) {
  const { pathname, search, searchParams } = request.nextUrl;

  const allSegments = pathname.split("/").filter(Boolean);
  const withoutLocale = isLang(allSegments[0]) ? allSegments.slice(1) : allSegments;

  // Not one of our pages (BotID scripts, assets, /api, /_next, anything else) —
  // never rewrite it.
  if (!LOCALISED_PATHS.has(withoutLocale[0] ?? "")) {
    return NextResponse.next();
  }

  const requested = searchParams.get("lang");
  const explicit = isLang(requested) ? requested : null;

  const segments = pathname.split("/").filter(Boolean);
  const current = isLang(segments[0]) ? segments[0] : null;

  // Already in a locale and no override asked for — nothing to do.
  if (current && !explicit) return NextResponse.next();

  const cookie = request.cookies.get(LANG_COOKIE)?.value;
  const target =
    explicit ??
    (isLang(cookie) ? cookie : localeFromAcceptLanguage(request.headers.get("accept-language"))) ??
    DEFAULT_LOCALE;

  const rest = current ? segments.slice(1) : segments;
  const url = request.nextUrl.clone();
  url.pathname = `/${target}${rest.length ? `/${rest.join("/")}` : ""}`;
  url.searchParams.delete("lang");

  // Already where we want to be, minus the now-consumed ?lang=.
  if (url.pathname === pathname && url.search === search) {
    return NextResponse.next();
  }

  const response = NextResponse.redirect(url);
  if (explicit) {
    response.cookies.set(LANG_COOKIE, explicit, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  }
  return response;
}

export const proxyConfig = {
  matcher: ["/((?!_next/|api/).*)"],
};
