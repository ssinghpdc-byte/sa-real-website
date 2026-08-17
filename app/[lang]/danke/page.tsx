import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isLang, type Lang } from "@/lib/i18n";
import { BOOKING_URL } from "@/lib/links";
import { CtaLink } from "@/components/ui/CtaLink";

/**
 * Where Brevo sends someone after they click the double-opt-in confirmation
 * link — both Route Handlers pass `${siteUrl}/${lang}/danke` as
 * `redirectionUrl`. Without this page that click landed on a 404, i.e. the
 * last step of the signup flow told the visitor something had gone wrong at
 * the exact moment it had gone right.
 *
 * The copy lives inline rather than in `content/` because it is four strings
 * used nowhere else; the `Record<Lang, …>` still makes a missing locale a
 * compile error, which is the property that matters.
 */

const COPY: Record<Lang, { overline: string; heading: string; body: string; cta: string }> = {
  de: {
    overline: "Anmeldung bestätigt",
    heading: "Danke — Sie stehen auf der Liste.",
    body: "Wir melden uns, sobald das Objekt freigegeben wird. Wenn Sie nicht warten möchten: buchen Sie direkt ein Erstgespräch, dann gehen wir Ihre Zahlen gemeinsam durch.",
    cta: "Erstgespräch buchen",
  },
  en: {
    overline: "Signup confirmed",
    heading: "Thank you — you're on the list.",
    body: "We'll be in touch as soon as the property is released. If you'd rather not wait, book a first call and we'll go through your figures together.",
    cta: "Book a first call",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const copy = isLang(lang) ? COPY[lang] : COPY.de;
  return {
    title: copy.overline,
    description: copy.heading,
    // A confirmation page has no business in search results.
    robots: { index: false, follow: false },
  };
}

export default async function ThanksPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const copy = COPY[lang];

  return (
    <main
      style={{
        maxWidth: "var(--container-text)",
        margin: "0 auto",
        padding: "var(--space-160) var(--gutter)",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "var(--space-xl)",
      }}
    >
      <span className="overline">{copy.overline}</span>

      <h1
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "var(--text-section)",
          fontWeight: "var(--weight-regular)",
          lineHeight: "var(--leading-tight)",
          letterSpacing: "var(--tracking-section)",
          margin: 0,
        }}
      >
        {copy.heading}
      </h1>

      <p
        style={{
          fontSize: "var(--text-body-lg)",
          lineHeight: "var(--leading-normal)",
          color: "var(--text-secondary)",
          maxWidth: "56ch",
        }}
      >
        {copy.body}
      </p>

      <CtaLink href={BOOKING_URL} variant="primary" size="lg">
        {copy.cta}
      </CtaLink>
    </main>
  );
}
