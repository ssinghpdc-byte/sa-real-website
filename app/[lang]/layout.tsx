import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inter } from "next/font/google";

import "../globals.css";
import { LOCALES, isLang, type Lang } from "@/lib/i18n";
import { SiteChrome } from "@/components/chrome/SiteChrome";

/**
 * This is the app's root layout — there is deliberately no `app/layout.tsx`, so
 * that `<html lang>` can carry the real locale instead of a hardcoded default.
 * `/` is redirected into a locale by `proxy.ts`.
 */

/**
 * Inter only (SIL Open Font License), the family the reference landing page
 * uses. 400 body, 500 UI, 600 headings, 700 card titles, 800 the dark band's
 * oversized words. `--font-display` and `--font-mono` in globals.css both
 * resolve to this one variable.
 */
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-inter",
});

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  metadataBase: new URL("https://sa-real.de"),
  title: {
    default: "Sandeep Real Estate",
    template: "%s · Sandeep Real Estate",
  },
  description:
    "Kapitalanlage-Immobilien in Deutschland - begleitet von der ersten Frage bis zum Notartermin.",
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <html
      lang={lang}
      className={inter.variable}
    >
      <body>
        <SiteChrome lang={lang as Lang}>{children}</SiteChrome>
      </body>
    </html>
  );
}
