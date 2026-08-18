import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isLang } from "@/lib/i18n";
import { getLegalContent, LegalPage } from "@/content/legal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { cookies } = getLegalContent(lang);
  return {
    title: cookies.metaTitle,
    description: cookies.metaDescription,
  };
}

export default async function CookiesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const { cookies } = getLegalContent(lang);
  return <LegalPage document={cookies} />;
}
