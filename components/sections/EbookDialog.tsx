"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { href, type Lang } from "@/lib/i18n";
import { pixelContext, trackPixel } from "@/lib/meta-pixel";
import { DIAL_COUNTRIES, toE164 } from "@/lib/countries";
import { Input } from "@/components/ds";
import type { HomeContent } from "@/content/home";

/**
 * The e-book CTA and its form, in a native `<dialog>`, in two steps:
 *
 * 1. Name, email, phone (country picker, +49 preselected). Posts to
 *    `POST /api/ebook/code`, which sends a code by WhatsApp (SMS fallback).
 * 2. The code. Posts everything plus the code to `POST /api/ebook`, which
 *    checks it and only then creates the Close lead; on `{ ok: true }` the
 *    visitor goes to the thank-you page.
 *
 * When the server answers step 1 with `otp: false` (Bird not configured),
 * step 2 is skipped and the form submits straight away, as before. Error keys
 * from the server are looked up in `t.fieldErrors`, never rendered raw - same
 * contract as `ConsultationForm`.
 */

type FormState = { name: string; email: string; dial: string; phone: string; website: string };
type ApiAnswer = { ok: boolean; otp?: boolean; channel?: string | null; errors?: Record<string, string>; attemptsRemaining?: number | null };

/**
 * UTM tags from the ad link, kept for the browser tab's session so they
 * survive the visitor clicking around before opening the form. Sent with the
 * form and written onto the Close lead.
 */
const UTM_KEYS = ["source", "medium", "campaign", "term", "content"] as const;
const UTM_STORAGE = "sa_utm";

function rememberUtm() {
  try {
    const params = new URLSearchParams(window.location.search);
    const utm = Object.fromEntries(UTM_KEYS.map((k) => [k, params.get(`utm_${k}`) ?? ""]).filter(([, v]) => v));
    if (Object.keys(utm).length) sessionStorage.setItem(UTM_STORAGE, JSON.stringify(utm));
  } catch {
    // Storage blocked (private mode, strict settings): the lead still arrives, just untagged.
  }
}

function readUtm(): Record<string, string> | undefined {
  try {
    const raw = sessionStorage.getItem(UTM_STORAGE);
    return raw ? (JSON.parse(raw) as Record<string, string>) : undefined;
  } catch {
    return undefined;
  }
}

const EMPTY: FormState = { name: "", email: "", dial: DIAL_COUNTRIES[0].dial, phone: "", website: "" };

/** Seconds before "Neuen Code senden" can be pressed again (Bird enforces its own cooldown too). */
const RESEND_WAIT = 30;

async function post(url: string, body: unknown): Promise<ApiAnswer> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    // Same hard timeout as ConsultationForm: a BotID wrapper that never
    // settles must surface as an error, not an endless spinner.
    signal: AbortSignal.timeout(15_000),
  });
  return res.json();
}

export function EbookDialog({
  t,
  cta,
  lang,
  block = false,
  submitUrl = "/api/ebook",
  successPath = "/ebook/danke",
  pixelContentName = "E-Book: Real Estate Instead of Taxes",
  icon = "download",
}: {
  t: HomeContent["ebook"]["form"];
  cta: string;
  lang: Lang;
  /** Full-width button, as in the hero. */
  block?: boolean;
  /**
   * Step 2's endpoint and where a success lands. The /webinar registration
   * reuses this whole two-step form (and step 1, /api/ebook/code) with its
   * own endpoint and thank-you page.
   */
  submitUrl?: string;
  successPath?: string;
  pixelContentName?: string;
  icon?: "download" | "arrow";
}) {
  // /ebook renders this twice (hero + e-book block), so ids must be unique.
  const id = useId();
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [step, setStep] = useState<"details" | "code">("details");
  const [code, setCode] = useState("");
  const [channel, setChannel] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState("");
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [resendIn, setResendIn] = useState(0);

  useEffect(rememberUtm, []);

  useEffect(() => {
    if (resendIn <= 0) return;
    const timer = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendIn]);

  function update<K extends keyof FormState>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  const e164 = toE164(form.dial, form.phone);
  const payload = () => ({ name: form.name, email: form.email, phone: e164, website: form.website, lang, utm: readUtm() });

  function showErrors(data: ApiAnswer) {
    const mapped: Record<string, string> = {};
    let formLevel = "";
    for (const [field, key] of Object.entries(data.errors ?? {})) {
      if (field === "_form") formLevel = t.fieldErrors[key] ?? t.errorBody;
      else mapped[field] = t.fieldErrors[key] ?? t.fieldErrors.generic;
    }
    if (mapped.code && data.attemptsRemaining != null && data.errors?.code === "incorrect_code") {
      mapped.code = `${mapped.code} ${t.codeAttemptsLeft.replace("{n}", String(data.attemptsRemaining))}`;
    }
    setFieldErrors(mapped);
    setFormError(formLevel || (Object.keys(mapped).length === 0 ? t.errorBody : ""));
  }

  function reset() {
    setPending(false);
    setFormError("");
    setFieldErrors({});
    setNotice("");
  }

  async function finish(withCode?: string) {
    const meta = pixelContext();
    const data = await post(submitUrl, { ...payload(), ...(withCode ? { code: withCode } : {}), meta });
    if (data.ok) {
      // The ad conversion. Same ID as the server's Conversions API event, so
      // Meta counts it once. Both are skipped without marketing consent.
      trackPixel("CompleteRegistration", { content_name: pixelContentName }, meta.eventId);
      dialogRef.current?.close();
      router.push(href(lang, successPath));
      return true;
    }
    showErrors(data);
    // A dead code needs a new one: offer the resend at once.
    if (data.errors?.code === "expired" || data.errors?.code === "attempts_exhausted") setResendIn(0);
    return false;
  }

  async function onDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    reset();
    setPending(true);
    try {
      const data = await post("/api/ebook/code", payload());
      if (!data.ok) {
        showErrors(data);
      } else if (data.otp === false) {
        // Phone codes are switched off: save the lead straight away.
        if (await finish()) return;
      } else {
        setChannel(data.channel ?? "whatsapp");
        setCode("");
        setResendIn(RESEND_WAIT);
        setStep("code");
      }
    } catch {
      setFormError(t.errorBody);
    }
    setPending(false);
  }

  async function onCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    reset();
    if (!/^\d{4,8}$/.test(code)) {
      setFieldErrors({ code: t.fieldErrors.invalid_code });
      return;
    }
    setPending(true);
    try {
      if (await finish(code)) return;
    } catch {
      setFormError(t.errorBody);
    }
    setPending(false);
  }

  async function resend(action: "send" | "sms") {
    reset();
    setPending(true);
    try {
      const data = await post("/api/ebook/code", { ...payload(), action });
      if (data.ok) {
        setChannel(data.channel ?? channel);
        setNotice(t.codeResent);
        setResendIn(RESEND_WAIT);
      } else {
        showErrors(data);
      }
    } catch {
      setFormError(t.errorBody);
    }
    setPending(false);
  }

  const channelName = (channel && t.channelNames[channel]) || t.channelNames.whatsapp;

  return (
    <>
      <button type="button" className={block ? "lp-btn lp-btn--block" : "lp-btn"} onClick={() => dialogRef.current?.showModal()}>
        {cta}
        <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={icon === "arrow" ? "M5 12h14M13 6l6 6-6 6" : "M12 4v12M6 10l6 6 6-6M5 20h14"} />
        </svg>
      </button>

      <dialog ref={dialogRef} className="lp-dialog" aria-labelledby={`${id}-title`}>
        <button type="button" className="lp-dialog__close" onClick={() => dialogRef.current?.close()} aria-label={t.close}>
          ×
        </button>

        {step === "details" ? (
          <form onSubmit={onDetails} noValidate>
            <h2 id={`${id}-title`}>{t.title}</h2>
            <p className="lp-dialog__intro">{t.intro}</p>

            <div className="lp-dialog__fields">
              <Input id={`${id}-name`} label={t.nameLabel} placeholder={t.namePlaceholder} value={form.name} onChange={(e) => update("name", e.target.value)} error={fieldErrors.name} />
              <Input id={`${id}-email`} label={t.emailLabel} type="email" placeholder={t.emailPlaceholder} value={form.email} onChange={(e) => update("email", e.target.value)} error={fieldErrors.email} />

              <div className="lp-phone">
                <label htmlFor={`${id}-phone`}>{t.phoneLabel}</label>
                <div className={fieldErrors.phone ? "lp-phone__row lp-phone__row--error" : "lp-phone__row"}>
                  <select aria-label={t.phoneCountryLabel} value={form.dial} onChange={(e) => update("dial", e.target.value)}>
                    {DIAL_COUNTRIES.map((c) => (
                      <option key={c.iso} value={c.dial} title={c.name[lang]}>
                        {c.flag} {c.dial}
                      </option>
                    ))}
                  </select>
                  <input
                    id={`${id}-phone`}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel-national"
                    placeholder={t.phonePlaceholder}
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                  />
                </div>
                {fieldErrors.phone ? <span className="lp-phone__error">{fieldErrors.phone}</span> : null}
              </div>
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
        ) : (
          <form onSubmit={onCode} noValidate>
            <h2 id={`${id}-title`}>{t.codeTitle}</h2>
            <p className="lp-dialog__intro">{t.codeIntro.replace("{channel}", channelName).replace("{phone}", e164)}</p>

            <div className="lp-code">
              <label htmlFor={`${id}-code`}>{t.codeLabel}</label>
              <input
                id={`${id}-code`}
                className={fieldErrors.code ? "lp-code__input lp-code__input--error" : "lp-code__input"}
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]*"
                maxLength={8}
                autoFocus
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
              />
              {fieldErrors.code ? <span className="lp-phone__error">{fieldErrors.code}</span> : null}
              {notice ? <span className="lp-code__notice">{notice}</span> : null}
            </div>

            {formError ? <p className="lp-dialog__error">{formError}</p> : null}

            <button type="submit" className="lp-btn lp-btn--block" disabled={pending || code.length < 4}>
              {pending ? t.codePending : t.codeSubmit}
            </button>

            <div className="lp-code__links">
              <button type="button" disabled={pending || resendIn > 0} onClick={() => resend("send")}>
                {resendIn > 0 ? `${t.codeResend} (${resendIn}s)` : t.codeResend}
              </button>
              {channel === "whatsapp" ? (
                <button type="button" disabled={pending} onClick={() => resend("sms")}>
                  {t.codeViaSms}
                </button>
              ) : null}
              <button
                type="button"
                disabled={pending}
                onClick={() => {
                  reset();
                  setStep("details");
                }}
              >
                {t.codeChangeNumber}
              </button>
            </div>
          </form>
        )}
      </dialog>
    </>
  );
}
