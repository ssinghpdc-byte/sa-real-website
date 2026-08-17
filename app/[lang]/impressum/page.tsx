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
  const { impressum } = getLegalContent(lang);
  return {
    title: impressum.metaTitle,
    description: impressum.metaDescription,
  };
}

export default async function ImpressumPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const { impressum, draftNotice } = getLegalContent(lang);
  return <LegalPage document={impressum} draftNotice={draftNotice} />;
}
