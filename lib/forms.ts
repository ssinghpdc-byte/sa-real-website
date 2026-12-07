/**
 * Shared server-side plumbing for the lead-capture forms (Home
 * consultation, Deal of the Week waitlist, e-book download): zod schemas, a honeypot check, a
 * best-effort in-memory rate limiter, and the "never lose a lead" fallback
 * log. See `plans/sa-website-nextjs-vercel-port.md` → "Forms → Brevo".
 *
 * Nothing here is React — safe to import from any Route Handler.
 */

import "server-only";
import { after } from "next/server";
import { z } from "zod";
import { sendAlertEmail } from "@/lib/brevo";
import { LOCALES, type Lang } from "@/lib/i18n";
import { dealBySlug } from "@/content/deals";

// ---------------------------------------------------------------------------
// Field-level error shape
// ---------------------------------------------------------------------------

/**
 * Machine-readable error keys, not copy. The page picks the locale string —
 * see `plans/…md`: "message keys locale-agnostic". `_form` is a whole-form
 * error (bot detected, rate limited) with no single field to attach to.
 */
export type FormErrorCode =
  | "required"
  | "invalid_email"
  | "invalid_phone"
  | "invalid_code"
  | "incorrect_code"
  | "expired"
  | "attempts_exhausted"
  | "invalid_enum"
  | "invalid_deal"
  | "too_long"
  | "bot_detected"
  | "rate_limited"
  | "server_error";

export type FormErrors = Partial<Record<string, FormErrorCode>>;

export type FormResult = { ok: true } | { ok: false; errors: FormErrors };

// ---------------------------------------------------------------------------
// Shared primitives
// ---------------------------------------------------------------------------

const langSchema = z.enum(LOCALES);

const nameSchema = z.string().trim().min(1).max(80);

const emailSchema = z.email().max(254);

/**
 * Deliberately loose: international numbers, spaces, parens and a leading
 * `+` are all fine. This is a shape check, not a carrier lookup — Brevo/a
 * human catches anything this misses.
 */
const phoneSchema = z
  .string()
  .trim()
  .min(6)
  .max(25)
  .regex(/^[0-9+()\-.\s]+$/);

/**
 * Hidden field that must stay empty — any non-empty value is a bot.
 *
 * Deliberately permissive here rather than `.max(0)`: rejecting it in the
 * schema returned `400 {website: "too_long"}`, which both made the routes'
 * silent-success branch dead code and told the bot exactly which field is the
 * trap. The emptiness check belongs to `honeypotTripped()`, which the routes
 * consult *after* validation so a tripped honeypot can be answered with an
 * indistinguishable `200 { ok: true }`.
 */
const honeypotSchema = z.string().max(500).optional();

export const GOALS = ["rental-income", "capital-growth", "own-use"] as const;
export type Goal = (typeof GOALS)[number];

export const EQUITY_BANDS = ["up-to-20k", "20k-50k", "over-50k"] as const;
export type EquityBand = (typeof EQUITY_BANDS)[number];

/**
 * The exact label Brevo's `EQUITY_BAND` attribute gets. Locale-independent on
 * purpose: the attribute is read by humans in Brevo and matched by automations,
 * so it must not change with the visitor's language.
 */
export const EQUITY_BAND_LABELS: Record<EquityBand, string> = {
  "up-to-20k": "Up to €20,000",
  "20k-50k": "€20,000 - €50,000",
  "over-50k": "Over €50,000",
};

// ---------------------------------------------------------------------------
// Consultation form (Home #contact)
// ---------------------------------------------------------------------------

export const consultationSchema = z.object({
  firstName: nameSchema,
  lastName: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
  goal: z.enum(GOALS),
  lang: langSchema,
  /** Honeypot — real visitors never see or fill this field. */
  website: honeypotSchema,
});

export type ConsultationInput = z.infer<typeof consultationSchema>;

// ---------------------------------------------------------------------------
// Waitlist form (Deal of the Week)
// ---------------------------------------------------------------------------

export const waitlistSchema = z.object({
  firstName: nameSchema,
  lastName: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
  equityBand: z.enum(EQUITY_BANDS),
  /** Matches the mock's hidden Typeform `deal_id` field. Must be a real deal. */
  dealId: z.string().min(1).max(120),
  lang: langSchema,
  website: honeypotSchema,
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;

// ---------------------------------------------------------------------------
// E-book form (Home e-book dialog)
// ---------------------------------------------------------------------------

const utmValue = z.string().trim().max(200).optional();

/**
 * E.164 (`+4915123456789`): what Bird Verify and Close both want. The form
 * builds it from the country picker and the number; spaces and dashes are
 * stripped here so a stray one never fails validation.
 */
const e164Schema = z
  .string()
  .transform((v) => v.replace(/[\s\-().]/g, ""))
  .pipe(z.string().regex(/^\+[1-9]\d{6,14}$/));

/** One name field on purpose: a lead magnet asks for as little as it can. */
/** Meta Pixel context sent by a lead form; see lib/meta-capi.ts. */
const metaSchema = z
  .object({
    consent: z.boolean(),
    eventId: z.string().max(64),
    fbp: z.string().max(200).optional(),
    fbc: z.string().max(500).optional(),
    url: z.string().max(2000).optional(),
  })
  .optional();

export const ebookSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: emailSchema,
  phone: e164Schema,
  lang: langSchema,
  /** UTM tags from the ad link the visitor arrived on, if any. */
  utm: z
    .object({ source: utmValue, medium: utmValue, campaign: utmValue, term: utmValue, content: utmValue })
    .optional(),
  /** The phone code from step 2; required whenever Bird Verify is on. */
  code: z.string().trim().regex(/^\d{4,8}$/).optional(),
  /** Code request only: "sms" moves to the next channel instead of resending. */
  action: z.enum(["send", "sms"]).optional(),
  website: honeypotSchema,
  meta: metaSchema,
});

export type EbookInput = z.infer<typeof ebookSchema>;

export function parseEbook(body: unknown): { ok: true; data: EbookInput } | { ok: false; errors: FormErrors } {
  const parsed = ebookSchema.safeParse(body);
  if (!parsed.success) {
    return { ok: false, errors: zodErrorsToFieldErrors(parsed.error) };
  }
  return { ok: true, data: parsed.data };
}

/**
 * Runs the zod schema and, for the waitlist form only, the extra check zod
 * can't express on its own: `dealId` must resolve to a real entry in
 * `content/deals.ts`. Returns a flat `FormErrors` map keyed by field name.
 */
export function parseWaitlist(body: unknown): { ok: true; data: WaitlistInput } | { ok: false; errors: FormErrors } {
  const parsed = waitlistSchema.safeParse(body);
  if (!parsed.success) {
    return { ok: false, errors: zodErrorsToFieldErrors(parsed.error) };
  }
  if (!dealBySlug(parsed.data.dealId)) {
    return { ok: false, errors: { dealId: "invalid_deal" } };
  }
  return { ok: true, data: parsed.data };
}

export function parseConsultation(
  body: unknown,
): { ok: true; data: ConsultationInput } | { ok: false; errors: FormErrors } {
  const parsed = consultationSchema.safeParse(body);
  if (!parsed.success) {
    return { ok: false, errors: zodErrorsToFieldErrors(parsed.error) };
  }
  return { ok: true, data: parsed.data };
}

function zodErrorsToFieldErrors(error: z.ZodError): FormErrors {
  const errors: FormErrors = {};
  for (const issue of error.issues) {
    const field = String(issue.path[0] ?? "_form");
    if (errors[field]) continue; // first error per field is enough
    errors[field] = codeForIssue(issue, field);
  }
  return errors;
}

function codeForIssue(issue: z.core.$ZodIssue, field: string): FormErrorCode {
  if (field === "email") return "invalid_email";
  if (field === "phone") return "invalid_phone";
  if (field === "code") return "invalid_code";
  if (field === "goal" || field === "equityBand") return "invalid_enum";
  if (issue.code === "too_big") return "too_long";
  if (issue.code === "invalid_type" && "input" in issue && (issue.input === undefined || issue.input === "")) {
    return "required";
  }
  return "required";
}

/** True when the honeypot field was filled in — i.e. this is very likely a bot. */
export function honeypotTripped(website: string | undefined): boolean {
  return typeof website === "string" && website.length > 0;
}

/**
 * BotID classification, wrapped so that failing to *classify* is never the same
 * as failing to *submit*.
 *
 * `checkBotId()` throws when it cannot reach Vercel's verification layer — off
 * the platform (a local `next start`, a self-hosted build, a `curl` in CI) the
 * `x-vercel-oidc-token` header simply is not there. Called bare, that throw
 * escapes the route handler and every submission becomes a 500, which would
 * lose every real lead on the site the moment BotID misbehaves. That is the
 * exact failure the plan's "a Brevo outage must never silently lose a lead"
 * rule exists to prevent, so the same reasoning applies here.
 *
 * So: fail OPEN and say so loudly. A missed bot costs one junk contact; a
 * closed door costs real buyers. The honeypot and the zod schema are still in
 * front of the lead either way, and on Vercel this path never runs.
 */
export async function isBotRequest(): Promise<boolean> {
  try {
    const { checkBotId } = await import("botid/server");
    const verification = await checkBotId();
    return verification.isBot;
  } catch (error) {
    console.warn(
      "[BOTID-UNAVAILABLE] Could not classify request; allowing it through. " +
        "Expected off-Vercel (local `next start`, CI). If this appears in " +
        "production, BotID is misconfigured — check withBotId() in " +
        "next.config.ts and the protect[] list in instrumentation-client.ts.",
      error instanceof Error ? error.message : error,
    );
    return false;
  }
}

// ---------------------------------------------------------------------------
// Rate limiting — best-effort, in-memory, single-instance only
// ---------------------------------------------------------------------------

/**
 * Deliberately not backed by a KV store (Upstash/Vercel KV etc.) — the task
 * says skip that infra if it isn't already there, and it isn't. This `Map`
 * lives in one serverless function instance's memory: it resets on cold
 * start and does NOT share state across concurrent instances or regions, so
 * a determined abuser spread across several invocations will not be caught.
 * It only needs to be cheap insurance against a single bot hammering one
 * warm instance — real spam defense is BotID + the honeypot above. If this
 * ever needs to be robust, swap in Vercel KV / Upstash Redis with the same
 * function signature.
 */
const hits = new Map<string, number[]>();

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 5; // 5 submissions per window per (ip, route)

export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const timestamps = (hits.get(key) ?? []).filter((t) => t > windowStart);

  if (timestamps.length >= RATE_LIMIT_MAX) {
    hits.set(key, timestamps);
    return true;
  }

  timestamps.push(now);
  hits.set(key, timestamps);

  // Opportunistic cleanup so the Map doesn't grow unbounded over the life of
  // a warm instance.
  if (hits.size > 5000) {
    for (const [k, v] of hits) {
      const fresh = v.filter((t) => t > windowStart);
      if (fresh.length === 0) hits.delete(k);
      else hits.set(k, fresh);
    }
  }

  return false;
}

/** Best-effort client identifier from headers Vercel sets at the edge. */
export function clientKey(request: Request, route: string): string {
  const ip =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  return `${route}:${ip}`;
}

// ---------------------------------------------------------------------------
// "Never silently lose a lead" fallback logging
// ---------------------------------------------------------------------------

/**
 * Called when the Brevo call itself failed (not a validation failure — the
 * visitor already passed validation and deserves a success response). Logs
 * the full payload with a distinctive, greppable prefix so it's findable in
 * Vercel's log drain / `vercel logs` even without structured logging set up.
 *
 * v1 is deliberately just this. The natural next step is a hook right here
 * that also POSTs to Slack/Sentry/an on-call webhook — not built, because
 * this repo has no such integration to point it at yet. Whoever wires that
 * up only needs to add a call at the end of this function.
 */
/**
 * Which Brevo settings the running deployment can actually see.
 *
 * Values are NEVER read or logged — only whether each name resolves to a
 * non-empty string, plus the names of any BREVO_* vars that are present. That
 * is enough to tell "the variable is missing from this environment" apart from
 * "the variable is set but Brevo rejected it", which is the exact ambiguity
 * that made a submission look like a Brevo problem when it was a Vercel env
 * scoping problem.
 *
 * Vercel snapshots env vars into a deployment at build time and scopes them per
 * environment, so a var added after the last build — or with Production
 * unticked — is simply absent at runtime even though the dashboard shows it.
 */
export function brevoConfigPresence(): Record<string, unknown> {
  const expected = [
    "BREVO_API_KEY",
    "BREVO_LIST_ID_CONSULTATION",
    "BREVO_LIST_ID_WAITLIST",
    "BREVO_DOI_TEMPLATE_ID_CONSULTATION",
    "BREVO_DOI_TEMPLATE_ID_WAITLIST",
    "BREVO_TEMPLATE_ID_EBOOK",
    "BREVO_TEMPLATE_ID_WEBINAR",
    "CLOSE_API_KEY",
    "BIRD_API_KEY",
    "NEXT_PUBLIC_SITE_URL",
  ];
  const present: Record<string, boolean> = {};
  for (const name of expected) {
    present[name] = Boolean(process.env[name] && process.env[name]!.trim().length > 0);
  }
  return {
    present,
    // Catches typos and stray whitespace in a variable NAME, e.g. "BREVO_APIKEY".
    brevoVarNamesSeen: Object.keys(process.env)
      .filter((k) => k.startsWith("BREVO"))
      .sort(),
    vercelEnv: process.env.VERCEL_ENV ?? "(unset)",
  };
}

export function logLeadFallback(params: {
  route: "consultation" | "waitlist" | "ebook" | "webinar" | "webinarjam";
  lang: Lang;
  payload: Record<string, unknown>;
  brevoStatus: number;
  brevoBody: unknown;
}): void {
  const record = {
    route: params.route,
    lang: params.lang,
    at: new Date().toISOString(),
    payload: params.payload,
    config: brevoConfigPresence(),
    brevoStatus: params.brevoStatus,
    brevoBody: params.brevoBody,
  };
  console.error("[LEAD-FALLBACK]", JSON.stringify(record));

  // Vercel keeps runtime logs for an hour on this plan, so the log line alone
  // is not a safe copy of the lead. Email it too, after the response so the
  // visitor never waits on it. If Brevo itself is the thing that is down,
  // this fails as well and only the log line remains.
  after(async () => {
    const p = params.payload;
    const who = [p.name, p.email].filter(Boolean).join(" - ") || "unknown visitor";
    const sent = await sendAlertEmail({
      subject: `[Website] Lead not saved: ${params.route} - ${who}`,
      text: [
        "A website form submission did not land where it should. Please add this person by hand.",
        "",
        `Form: ${params.route} (${params.lang.toUpperCase()})`,
        `Time: ${record.at}`,
        ...Object.entries(p).map(([k, v]) => `${k}: ${typeof v === "string" ? v : JSON.stringify(v)}`),
        "",
        `Upstream status: ${params.brevoStatus}`,
        `Upstream answer: ${JSON.stringify(params.brevoBody)}`,
      ].join("\n"),
    });
    if (!sent.ok) console.error("[LEAD-ALERT-FAILED]", JSON.stringify({ status: sent.status, body: sent.brevoBody }));
  });
}
