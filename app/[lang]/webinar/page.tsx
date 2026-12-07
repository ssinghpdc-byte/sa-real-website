import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isLang } from "@/lib/i18n";
import { webinarContent } from "@/content/webinar";
import { WebinarPage } from "@/components/webinar/WebinarPage";

/**
 * The webinar sign-up page, sa-real.de/webinar. The date lives in
 * `content/webinar/event.ts`; the copy in `content/webinar/{de,en}.ts`.
 */
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = webinarContent(isLang(lang) ? lang : "de");
  return {
    title: t.meta.title,
    description: t.meta.description,
    openGraph: { title: t.meta.title, description: t.meta.description, images: ["/assets/founder-office.jpg"] },
  };
}

export default async function WebinarRoute({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <WebinarPage lang={lang} />;
}
