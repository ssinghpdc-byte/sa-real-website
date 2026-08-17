/**
 * Visible "this is an AI-generated draft" banner for the three legal pages.
 *
 * One component, one import line, so it is trivially deletable the day a
 * German lawyer has actually reviewed Impressum / Datenschutzerklärung / AGB:
 * delete the `<DraftNotice />` line (and this file) and nothing else changes.
 */
export function DraftNotice({ text }: { text: string }) {
  return (
    <div
      role="note"
      style={{
        background: "var(--state-warning-bg)",
        border: "1px solid var(--state-warning)",
        borderRadius: "8px",
        padding: "var(--space-lg) var(--space-xl)",
        marginBottom: "var(--space-xxl)",
        color: "var(--text-primary)",
        fontSize: "var(--text-caption)",
        lineHeight: 1.6,
      }}
    >
      {text}
    </div>
  );
}
