import { DraftNotice } from "./DraftNotice";
import type { LegalDocument, LegalSection } from "./types";

/**
 * Shared narrow-column renderer for the three legal documents. Structured
 * sections (heading + paragraphs/list, optionally nested) render as plain
 * semantic HTML — no `dangerouslySetInnerHTML` anywhere.
 */
export function LegalPage({
  document,
  draftNotice,
}: {
  document: LegalDocument;
  draftNotice: string;
}) {
  return (
    <main
      style={{
        maxWidth: "var(--container-text)",
        margin: "0 auto",
        padding: "var(--space-120) var(--gutter) var(--space-section)",
      }}
    >
      <DraftNotice text={draftNotice} />

      <h1 style={{ marginBottom: "var(--space-xl)" }}>{document.title}</h1>

      {document.translationNote && (
        <p
          style={{
            color: "var(--text-secondary)",
            fontStyle: "italic",
            marginBottom: "var(--space-xxl)",
          }}
        >
          {document.translationNote}
        </p>
      )}

      {document.intro?.map((paragraph, i) => (
        <p key={i} style={{ color: "var(--text-secondary)", marginBottom: "var(--space-lg)" }}>
          {paragraph}
        </p>
      ))}

      {document.sections.map((section, i) => (
        <LegalSectionBlock key={i} section={section} level={3} />
      ))}
    </main>
  );
}

function LegalSectionBlock({ section, level }: { section: LegalSection; level: 3 | 4 }) {
  const Heading = level === 3 ? "h3" : "h4";
  return (
    <section style={{ marginTop: "var(--space-xxl)" }}>
      <Heading>{section.heading}</Heading>
      {section.paragraphs?.map((paragraph, i) => (
        <p key={i} style={{ color: "var(--text-primary)", marginTop: "var(--space-md)" }}>
          {paragraph}
        </p>
      ))}
      {section.list && (
        <ul style={{ marginTop: "var(--space-md)", paddingLeft: "var(--space-xl)" }}>
          {section.list.map((item, i) => (
            <li key={i} style={{ color: "var(--text-primary)", marginTop: "var(--space-sm)" }}>
              {item}
            </li>
          ))}
        </ul>
      )}
      {section.subsections?.map((sub, i) => (
        <LegalSectionBlock key={i} section={sub} level={4} />
      ))}
    </section>
  );
}
