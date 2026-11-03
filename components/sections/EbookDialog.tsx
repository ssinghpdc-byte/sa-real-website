"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { href, type Lang } from "@/lib/i18n";
import { Input } from "@/components/ds";
import type { HomeContent } from "@/content/home";

/**
 * The e-book CTA and its form, in a native `<dialog>`: name, email, phone.
 * Posts to `POST /api/ebook`; on `{ ok: true }` it sends the visitor to the
 * thank-you page with `?download=1`, which starts the PDF download and plays
 * the video. Error keys from the server are looked up in `t.fieldErrors`,
 * never rendered raw - same contract as `ConsultationForm`.
 */

type FormState = { name: string; email: string; phone: string; website: string };
const EMPTY: FormState = { name: "", email: "", phone: "", website: "" };

export function EbookDialog({
  t,
  cta,
  lang,
  block = false,
}: {
  t: HomeContent["ebook"]["form"];
  cta: string;
  lang: Lang;
  /** Full-width button, as in the hero. */
  block?: boolean;
}) {
  // /ebook renders this twice (hero + e-book block), so ids must be unique.
  const id = useId();
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [pending, setPending] = useState(false);
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function update<K extends keyof FormState>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setFormError("");
    setFieldErrors({});

    try {
      const res = await fetch("/api/ebook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, lang }),
        // Same hard timeout as ConsultationForm: a BotID wrapper that never
        // settles must surface as an error, not an endless spinner.
        signal: AbortSignal.timeout(15_000),
      });
      const data: { ok: boolean; errors?: Record<string, string> } = await res.json();

      if (data.ok) {
        dialogRef.current?.close();
        router.push(`${href(lang, "/ebook/danke")}?download=1`);
        return;
      }

      const mapped: Record<string, string> = {};
      for (const [field, key] of Object.entries(data.errors ?? {})) {
        if (field === "_form") continue;
        mapped[field] = t.fieldErrors[key] ?? t.fieldErrors.generic;
      }
      setFieldErrors(mapped);
      if (Object.keys(mapped).length === 0) setFormError(t.errorBody);
    } catch {
      setFormError(t.errorBody);
    }
    setPending(false);
  }

  return (
    <>
      <button type="button" className={block ? "lp-btn lp-btn--block" : "lp-btn"} onClick={() => dialogRef.current?.showModal()}>
        {cta}
        <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 4v12M6 10l6 6 6-6M5 20h14" />
        </svg>
      </button>

      <dialog ref={dialogRef} className="lp-dialog" aria-labelledby={`${id}-title`}>
        <form onSubmit={onSubmit} noValidate>
          <button type="button" className="lp-dialog__close" onClick={() => dialogRef.current?.close()} aria-label={t.close}>
            ×
          </button>
          <h2 id={`${id}-title`}>{t.title}</h2>
          <p className="lp-dialog__intro">{t.intro}</p>

          <div className="lp-dialog__fields">
            <Input label={t.nameLabel} placeholder={t.namePlaceholder} value={form.name} onChange={(e) => update("name", e.target.value)} error={fieldErrors.name} />
            <Input label={t.emailLabel} type="email" placeholder={t.emailPlaceholder} value={form.email} onChange={(e) => update("email", e.target.value)} error={fieldErrors.email} />
            <Input label={t.phoneLabel} type="tel" placeholder={t.phonePlaceholder} value={form.phone} onChange={(e) => update("phone", e.target.value)} error={fieldErrors.phone} />
          </div>

          {/* Honeypot, as in ConsultationForm: invisible and unfocusable for people. */}
          <div aria-hidden="true" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" }}>
            <label htmlFor={`${id}-website`}>Website</label>
            <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => update("website", e.target.value)} />
          </div>

          {formError ? <p className="lp-dialog__error">{formError}</p> : null}

          <button type="submit" className="lp-btn lp-btn--block" disabled={pending}>
            {pending ? t.pending : t.submit}
          </button>

          <p className="lp-dialog__privacy">
            {t.privacy}{" "}
            <a href={href(lang, "/datenschutz")} target="_blank" rel="noopener">
              {t.privacyLink}
            </a>
            .
          </p>
        </form>
      </dialog>
    </>
  );
}
