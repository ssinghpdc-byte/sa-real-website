import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isLang } from "@/lib/i18n";
import { HomeSections } from "@/components/sections";

/**
 * Landing page for the "free e-book" ad: the home page with the hero button
 * swapped for the e-book form. Kept out of search results - it duplicates
 * Home, which is the page that should rank.
 */
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: lang === "en" ? "Free e-book: Real Estate Instead of Taxes" : "Gratis E-Book: Real Estate Instead of Taxes",
    robots: { index: false, follow: true },
  };
}

export default async function EbookLandingPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <HomeSections lang={lang} variant="ebook" />;
}
