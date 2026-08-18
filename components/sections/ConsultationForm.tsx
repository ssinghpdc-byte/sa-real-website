"use client";

import { useState, type FormEvent } from "react";
import type { Lang } from "@/lib/i18n";
import { Button, Card, Input, Select } from "@/components/ds";
import type { HomeContent } from "@/content/home";

/**
 * `#contact` — the consultation form. Posts to `POST /api/consultation`
 * (built by a concurrent agent) with:
 *
 *   { firstName, lastName, email, phone, goal, lang, website }
 *
 * `goal` is one of the slugs "rental-income" | "capital-growth" | "own-use"
 * (never the display label). `website` is the honeypot field — see below.
 *
 * Expected response shape:
 *   success -> { ok: true }
 *   failure -> { ok: false, errors: { <field>: <locale-agnostic key> } }
 * Error keys are looked up in `t.fieldErrors` (see content/home/types.ts) —
 * the server's raw string is never rendered.
 */

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  goal: string;
  /** Honeypot: real visitors never see or fill this field. */
  website: string;
};

const EMPTY: FormState = { firstName: "", lastName: "", email: "", phone: "", goal: "", website: "" };

type SubmitState = "idle" | "pending" | "success" | "error";

export function ConsultationForm({ t, lang }: { t: HomeContent["contact"]; lang: Lang }) {
  const [form, setForm] = useState<FormState>({ ...EMPTY, goal: t.goalOptions[0]?.value ?? "" });
  const [status, setStatus] = useState<SubmitState>("idle");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function update<K extends keyof FormState>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("pending");
    setFieldErrors({});

    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, lang }),
        // Hard timeout so a submission can never sit at "sending" forever.
        // BotID wraps this fetch to attach its token; when its client script
        // fails to load the wrapper simply never settles, so neither the
        // success path nor the catch ever runs. An AbortSignal turns that
        // silent hang into a normal rejection the catch below can report.
        signal: AbortSignal.timeout(15_000),
      });
      const data: { ok: boolean; errors?: Record<string, string> } = await res.json();

      if (data.ok) {
        setStatus("success");
        return;
      }

      setStatus("error");
      if (data.errors) {
        const mapped: Record<string, string> = {};
        for (const [field, key] of Object.entries(data.errors)) {
          mapped[field] = t.fieldErrors[key] ?? t.fieldErrors.generic;
        }
        setFieldErrors(mapped);
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <Card surface="canvas" padding="32px" radius="lg">
        <h3 style={{ fontSize: 20, fontWeight: 400, margin: "0 0 12px" }}>{t.successTitle}</h3>
        <p style={{ fontSize: 16, lineHeight: 1.5, color: "var(--body-muted)", margin: 0 }}>{t.successBody}</p>
      </Card>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <Card surface="canvas" padding="32px" radius="lg">
        {/* Honeypot: off-screen via clip-path (not display:none) so it stays
            reachable to a bot's DOM-fill script but invisible and unreachable
            to a real visitor — unfocusable and excluded from tab order. */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            width: 1,
            height: 1,
            overflow: "hidden",
            clipPath: "inset(50%)",
            whiteSpace: "nowrap",
          }}
        >
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => update("website", e.target.value)}
          />
        </div>

        <div className="sre-field-pair" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <Input
            label={t.firstNameLabel}
            placeholder={t.firstNamePlaceholder}
            value={form.firstName}
            onChange={(e) => update("firstName", e.target.value)}
            error={fieldErrors.firstName}
          />
          <Input
            label={t.lastNameLabel}
            placeholder={t.lastNamePlaceholder}
            value={form.lastName}
            onChange={(e) => update("lastName", e.target.value)}
            error={fieldErrors.lastName}
          />
        </div>
        <div className="sre-field-pair" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <Input
            label={t.emailLabel}
            type="email"
            placeholder={t.emailPlaceholder}
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            error={fieldErrors.email}
          />
          <Input
            label={t.phoneLabel}
            type="tel"
            placeholder={t.phonePlaceholder}
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            error={fieldErrors.phone}
          />
        </div>
        <div style={{ marginBottom: 24 }}>
          <Select
            label={t.goalLabel}
            options={t.goalOptions.map((opt) => ({ value: opt.value, label: opt.label }))}
            value={form.goal}
            onChange={(e) => update("goal", e.target.value)}
          />
        </div>

        {status === "error" && Object.keys(fieldErrors).length === 0 && (
          <p style={{ fontSize: 14, color: "var(--state-error)", margin: "0 0 16px" }}>{t.errorBody}</p>
        )}

        <Button variant="primary" type="submit" disabled={status === "pending"}>
          {status === "pending" ? t.submitPendingLabel : t.submitLabel}
        </Button>
      </Card>
    </form>
  );
}
