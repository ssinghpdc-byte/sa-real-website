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
  const { datenschutz } = getLegalContent(lang);
  return {
    title: datenschutz.metaTitle,
    description: datenschutz.metaDescription,
  };
}

export default async function DatenschutzPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const { datenschutz, draftNotice } = getLegalContent(lang);
  return <LegalPage document={datenschutz} draftNotice={draftNotice} />;
}
