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

const PUBLIC_FILE = /\.(?:png|jpe?g|svg|webp|avif|ico|txt|xml|webmanifest)$/i;

export function proxy(request: NextRequest) {
  const { pathname, search, searchParams } = request.nextUrl;

  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    PUBLIC_FILE.test(pathname)
  ) {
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
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
