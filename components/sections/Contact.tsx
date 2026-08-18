import type { Lang } from "@/lib/i18n";
import type { HomeContent } from "@/content/home";
import { ConsultationForm } from "./ConsultationForm";

/** `#contact` — copy column + the consultation form, on `var(--pale-blue)`. */
export function Contact({ t, lang }: { t: HomeContent["contact"]; lang: Lang }) {
  return (
    <section id="contact" style={{ background: "var(--pale-blue)", padding: "96px 0" }}>
      <div
        className="sre-split"
        style={{ maxWidth: 1280, margin: "0 auto", padding: "0 var(--gutter)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}
      >
        <div>
          <div className="overline" style={{ marginBottom: 24 }}>
            {t.eyebrow}
          </div>
          <h2 style={{ fontSize: "var(--text-section)", fontWeight: 400, lineHeight: 1.2, letterSpacing: "-.01em", margin: "0 0 24px" }}>{t.heading}</h2>
          <p style={{ fontSize: 18, lineHeight: 1.4, color: "var(--body-muted)", maxWidth: "42ch", margin: 0 }}>{t.body}</p>
        </div>
        <ConsultationForm t={t} lang={lang} />
      </div>
    </section>
  );
}
