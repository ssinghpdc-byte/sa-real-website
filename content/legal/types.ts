/**
 * Shared shape for the four legal pages (Impressum, Datenschutzerklärung,
 * Nutzungsbedingungen, Cookie-Richtlinie).
 *
 * Each document is a list of sections - a heading plus paragraphs and/or a
 * list - rather than a single HTML blob, so the page component can render it
 * without `dangerouslySetInnerHTML` and so `content/legal/de.ts` /
 * `content/legal/en.ts` both type-check against `LegalContent`: a missing
 * German (or English) section is a compile error, not a silent gap in a
 * legally-required page.
 */

export type LegalListItem = string;

export type LegalSection = {
  heading: string;
  /** Rendered as separate <p> blocks, in order. */
  paragraphs?: string[];
  /** Rendered as a <ul> after the paragraphs, if present. */
  list?: LegalListItem[];
  /** Optional sub-sections (e.g. Datenschutz's per-processor breakdown). */
  subsections?: LegalSection[];
};

export type LegalDocument = {
  /** <title> and og:title. */
  metaTitle: string;
  /** <meta name="description">. */
  metaDescription: string;
  /** Rendered as the page's <h1>. */
  title: string;
  /** Optional short intro paragraph(s) before the first section. */
  intro?: string[];
  sections: LegalSection[];
  /** Shown only on the English page: "the German version prevails". */
  translationNote?: string;
};

export type LegalContent = {
  impressum: LegalDocument;
  datenschutz: LegalDocument;
  /** Terms of Service / Nutzungsbedingungen. */
  agb: LegalDocument;
  cookies: LegalDocument;
};
