"use client";

/**
 * The Deal of the Week sign-up form, wired to `POST /api/waitlist`
 * (see `app/api/waitlist/route.ts` for the contract this must match).
 *
 * Collapses the mock's `joined` / `notJoined` two-boolean pattern (an
 * artifact of `<sc-if>` having no else) into one `status` state machine:
 * idle → submitting → success | error.
 */

import { useId, useState, type CSSProperties, type FormEvent } from "react";
import { Button, Input, Select } from "@/components/ds";
import type { Lang } from "@/lib/i18n";
import type { DealPageContent } from "@/content/deal/types";

type EquityBand = "under-50k" | "50k-100k" | "100k-200k" | "over-200k";
const EQUITY_BANDS: EquityBand[] = ["under-50k", "50k-100k", "100k-200k", "over-200k"];

type FormErrorCode = keyof DealPageContent["waitlist"]["form"]["errors"];

type Status = "idle" | "submitting" | "success" | "error";

export function WaitlistForm({
  lang,
  dealId,
  copy,
}: {
  lang: Lang;
  dealId: string;
  copy: DealPageContent["waitlist"];
}) {
  const t = copy.form;
  const formIdPrefix = useId();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [equityBand, setEquityBand] = useState<EquityBand>(EQUITY_BANDS[0]);
  // Honeypot — real visitors never see this field, so it stays empty.
  const [website, setWebsite] = useState("");

  const [status, setStatus] = useState<Status>("idle");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<string, FormErrorCode>>>({});
  const [formError, setFormError] = useState<FormErrorCode | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFieldErrors({});
    setFormError(null);

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone,
          equityBand,
          dealId,
          lang,
          website,
        }),
        // Hard timeout so a submission can never sit at "sending" forever.
        // BotID wraps this fetch to attach its token; when its client script
        // fails to load the wrapper simply never settles, so neither the
        // success path nor the catch ever runs. An AbortSignal turns that
        // silent hang into a normal rejection the catch below can report.
        signal: AbortSignal.timeout(15_000),
      });

      const data: { ok: boolean; errors?: Record<string, FormErrorCode> } = await res.json();

      if (data.ok) {
        setStatus("success");
        return;
      }

      const errors = data.errors ?? {};
      const { _form, ...rest } = errors as Record<string, FormErrorCode>;
      setFieldErrors(rest);
      setFormError(_form ?? (Object.keys(rest).length === 0 ? "server_error" : null));
      setStatus("error");
    } catch {
      setFormError("server_error");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "32px 0" }}>
        <div className="overline" style={{ color: "var(--brand-band)" }}>
          {t.success.eyebrow}
        </div>
        <div style={{ fontSize: "var(--text-card)", lineHeight: "var(--leading-tight)", color: "var(--text-primary)" }}>
          {t.success.heading}
        </div>
        <p style={{ fontSize: "var(--text-body)", lineHeight: "var(--leading-body)", color: "var(--text-secondary)", margin: 0, maxWidth: "44ch" }}>
          {t.success.body}
        </p>
      </div>
    );
  }

  const errorLabel = (code: FormErrorCode | undefined) => (code ? t.errors[code] : undefined);
  const rowStyle: CSSProperties = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="sre-field-pair" style={rowStyle}>
        <Input
          id={`${formIdPrefix}-first-name`}
          label={t.firstNameLabel}
          placeholder={t.firstNamePlaceholder}
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          error={errorLabel(fieldErrors.firstName)}
        />
        <Input
          id={`${formIdPrefix}-last-name`}
          label={t.lastNameLabel}
          placeholder={t.lastNamePlaceholder}
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          error={errorLabel(fieldErrors.lastName)}
        />
      </div>

      <div className="sre-field-pair" style={rowStyle}>
        <Input
          id={`${formIdPrefix}-email`}
          label={t.emailLabel}
          type="email"
          placeholder={t.emailPlaceholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errorLabel(fieldErrors.email)}
        />
        <Input
          id={`${formIdPrefix}-phone`}
          label={t.phoneLabel}
          placeholder={t.phonePlaceholder}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          error={errorLabel(fieldErrors.phone)}
        />
      </div>

      <div style={{ marginBottom: "24px" }}>
        <Select
          id={`${formIdPrefix}-equity`}
          label={t.equityLabel}
          value={equityBand}
          onChange={(e) => setEquityBand(e.target.value as EquityBand)}
          options={EQUITY_BANDS.map((band) => ({ value: band, label: t.equityOptions[band] }))}
        />
      </div>

      {/* Honeypot: off-screen (not display:none, so a bot's form-filler still
          finds and fills it), never reachable by tab, never autofilled. */}
      <div
        aria-hidden="true"
        style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" }}
      >
        <label htmlFor={`${formIdPrefix}-website`}>Website</label>
        <input
          id={`${formIdPrefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <Button type="submit" variant="primary" size="lg" disabled={status === "submitting"}>
        {status === "submitting" ? t.submittingLabel : t.submitLabel}
      </Button>

      {formError && (
        <p style={{ fontSize: "var(--text-caption)", color: "var(--state-error)", margin: "16px 0 0" }}>
          {formError === "bot_detected" || formError === "rate_limited" || formError === "server_error" ? (
            t.errors[formError]
          ) : (
            <>
              {t.genericErrorPrefix} <a href={`mailto:${t.contactEmail}`}>{t.contactEmail}</a>.
            </>
          )}
        </p>
      )}

      <p style={{ fontSize: "var(--text-caption)", color: "var(--text-tertiary)", margin: "16px 0 0" }}>{t.disclaimer}</p>
    </form>
  );
}
