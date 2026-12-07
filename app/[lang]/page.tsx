import { isLang, DEFAULT_LOCALE } from "@/lib/i18n";
import { HomeSections } from "@/components/sections";

/**
 * Home, and the landing page for the "book a call" ad. The body lives in
 * `HomeSections`, shared with `/ebook` (the e-book ad), laid out after the
 * reference landing page workshop.dr-carmen-mayer.de/kostenfreie-anmeldung
 * (styles: `landing.css`). Only `<main>` is rendered here - header and footer
 * come from the root layout's `SiteChrome`.
 */
export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: rawLang } = await params;
  const lang = isLang(rawLang) ? rawLang : DEFAULT_LOCALE;
  return <HomeSections lang={lang} variant="call" />;
}
