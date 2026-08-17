import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";

import "../globals.css";
import { LOCALES, isLang, type Lang } from "@/lib/i18n";
import { SiteChrome } from "@/components/chrome/SiteChrome";

/**
 * This is the app's root layout — there is deliberately no `app/layout.tsx`, so
 * that `<html lang>` can carry the real locale instead of a hardcoded default.
 * `/` is redirected into a locale by `proxy.ts`.
 */

/**
 * Weights 400 and 500 only. The design system has no bold: hierarchy comes from
 * size, spacing and surface contrast. Loading a 700 would let it leak in.
 */
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-space-grotesk",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-jetbrains-mono",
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
    "Kapitalanlage-Immobilien in Deutschland — begleitet von der ersten Frage bis zum Notartermin.",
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <SiteChrome lang={lang as Lang}>{children}</SiteChrome>
      </body>
    </html>
  );
}
