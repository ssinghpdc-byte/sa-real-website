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
  const { agb } = getLegalContent(lang);
  return {
    title: agb.metaTitle,
    description: agb.metaDescription,
  };
}

export default async function AgbPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const { agb, draftNotice } = getLegalContent(lang);
  return <LegalPage document={agb} draftNotice={draftNotice} />;
}
