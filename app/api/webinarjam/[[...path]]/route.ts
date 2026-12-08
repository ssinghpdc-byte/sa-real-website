/**
 * WebinarJam -> Close: WebinarJam's per-webinar "Custom Webhook" (Edit webinar
 * -> Integrations -> Custom Webhook, trigger "registered") calls this route for
 * every registration, and it writes Close the way the website's own webinar
 * form did (see app/api/webinar/route.ts):
 *
 * - New email: a lead (status NEU) with "Webinar-Status" = Registriert,
 *   "Letzter Lead-Magnet" = Webinar, "Kampagnen-Kanal" = Webinar,
 *   "Registrierungs-Lead-Magnet" = "Webinar 13.12.2026" and the utm_* fields,
 *   plus a note. WebinarJam sends no UTMs, so the lead starts as our own
 *   sign-up: utm_source "sa-real", utm_medium "website", utm_campaign
 *   "webinar_2026-12-13". The thank-you page then overwrites that with the
 *   visitor's first-touch UTMs, e.g. "wealthywisejim" (app/api/webinar/attribution).
 * - Email already in Close: a note, and "Webinar-Status" = Registriert if it
 *   is empty, set on its own ("custom.cf_<id>") so the lead joins the webinar
 *   Smart View while its source and other fields stay as they are.
 *
 * Paths: WebinarJam's Custom Webhook stores only a BASE URL
 * (https://www.sandeeprealestate.com/api/webinarjam) and appends a path per
 * trigger ("Paths will be added later when configuring individual triggers").
 * So this is an optional catch-all: /api/webinarjam, /api/webinarjam/registered,
 * /api/webinarjam/anything/else all land here. The path is only logged; every
 * call is handled as a registration. Before this, the base URL alone was saved
 * with no trigger, and any trigger path would have 404'd (found 2026-12-07).
 * GET answers 200 for an authorized connection test.
 *
 * Auth: WebinarJam can send a Bearer token or a custom header with each call.
 * The token must equal WEBINARJAM_WEBHOOK_SECRET; `?secret=` in the URL also
 * works, for setups where only the URL can be set. Without the variable the
 * route refuses everything (fails closed).
 *
 * WebinarJam does not document the payload (method, JSON or form, field
 * names), so fields are read tolerantly: JSON, form or query string, keys
 * case-insensitive, one level of nesting, the usual name variants. The keys
 * of every payload are logged ("[WEBINARJAM]") so the first real call shows
 * the shape. Anything that cannot be saved goes to the [LEAD-FALLBACK] log
 * and an email to info@, like the website forms.
 *
 * Attendance (Teilgenommen / Nicht erschienen, Verweildauer) is not synced
 * here yet: per the 2026-12-07 decision it is updated after the event by CSV.
 */

import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { addLeadNote, createLead, findLeadIdByEmail, getLead, setLeadCustomFields } from "@/lib/close";
import { logLeadFallback } from "@/lib/forms";
import { WEBINAR_EVENT, webinarDate, webinarDateNumeric, webinarTime } from "@/content/webinar";

export const runtime = "nodejs";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

/** What a registration is filed as until the thank-you page credits a UTM source. */
const OWN_SIGNUP_UTM = { utm_source: "sa-real", utm_medium: "website", utm_campaign: "webinar_2026-12-13" };
const WEBINAR_STATUS_FIELD = "cf_DNyUchs4NGLkUPKUUgh7iscF5tdXLTsga33YB0FSlyM";

function authorized(request: Request): boolean {
  const secret = process.env.WEBINARJAM_WEBHOOK_SECRET?.trim();
  if (!secret) return false;
  const header = request.headers.get("authorization") ?? "";
  const candidates = [
    header.replace(/^Bearer\s+/i, "").trim(),
    request.headers.get("x-webhook-secret")?.trim() ?? "",
    new URL(request.url).searchParams.get("secret")?.trim() ?? "",
  ];
  const want = Buffer.from(secret);
  return candidates.some((c) => {
    const got = Buffer.from(c);
    return got.length === want.length && timingSafeEqual(got, want);
  });
}

/** Body as a flat, lower-cased key -> string map (JSON, form or query string). */
async function readPayload(request: Request): Promise<Record<string, string>> {
  const flat: Record<string, string> = {};
  const put = (key: string, value: unknown) => {
    if (value == null || typeof value === "object") return;
    const k = key.toLowerCase();
    if (!(k in flat)) flat[k] = String(value).trim();
  };
  const absorb = (obj: Record<string, unknown>) => {
    for (const [k, v] of Object.entries(obj)) {
      if (v && typeof v === "object" && !Array.isArray(v)) {
        for (const [k2, v2] of Object.entries(v as Record<string, unknown>)) put(k2, v2);
      } else put(k, v);
    }
  };

  new URL(request.url).searchParams.forEach((v, k) => k !== "secret" && put(k, v));
  const text = await request.text().catch(() => "");
  if (!text) return flat;
  try {
    const json = JSON.parse(text);
    if (json && typeof json === "object") absorb(json as Record<string, unknown>);
  } catch {
    new URLSearchParams(text).forEach((v, k) => put(k, v));
  }
  return flat;
}

function pick(p: Record<string, string>, ...keys: string[]): string {
  for (const k of keys) if (p[k]) return p[k];
  return "";
}

/** "+49" + "1701234567" -> "+491701234567"; leaves a number that already has "+" alone. */
function phoneOf(p: Record<string, string>): string {
  const raw = pick(p, "phone", "phone_number", "phonenumber", "mobile", "telephone");
  if (!raw) return "";
  if (raw.startsWith("+")) return raw.replace(/[^\d+]/g, "");
  const cc = pick(p, "phone_country_code", "country_code", "phonecountrycode").replace(/[^\d]/g, "");
  const digits = raw.replace(/[^\d]/g, "").replace(/^0+/, "");
  return cc ? `+${cc}${digits}` : raw;
}

/** Connection test: 200 with the right token, 401 without. Writes nothing. */
export async function GET(request: Request) {
  const ok = authorized(request);
  console.info(`[WEBINARJAM] GET ${new URL(request.url).pathname} authorized=${ok}`);
  return NextResponse.json({ ok }, { status: ok ? 200 : 401 });
}

export async function POST(request: Request) {
  if (!authorized(request)) {
    if (!process.env.WEBINARJAM_WEBHOOK_SECRET?.trim()) {
      console.error("[WEBINARJAM] WEBINARJAM_WEBHOOK_SECRET is not set; refusing the call.");
    }
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  const p = await readPayload(request);
  console.info(
    `[WEBINARJAM] ${new URL(request.url).pathname} payload keys:`,
    Object.keys(p).sort().join(","),
  );

  const email = pick(p, "email", "email_address", "emailaddress").toLowerCase();
  const first = pick(p, "first_name", "firstname", "fname");
  const last = pick(p, "last_name", "lastname", "lname");
  const name = [first, last].filter(Boolean).join(" ") || pick(p, "name", "full_name", "fullname") || email;
  const phone = phoneOf(p);
  const utm: Partial<Record<(typeof UTM_KEYS)[number], string>> = {};
  for (const k of UTM_KEYS) {
    const v = pick(p, k, k.replace("_", ""));
    if (v) utm[k] = v;
  }

  // Not a registration we can file (e.g. a test ping): acknowledge, do nothing.
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    console.warn("[WEBINARJAM] no valid email in payload; ignored.");
    return NextResponse.json({ ok: true, ignored: "no_email" });
  }

  const when = `${webinarDate("de")}, ${webinarTime("de")}`;
  const utmLine = Object.entries(utm)
    .map(([k, v]) => `${k}=${v}`)
    .join(", ");
  const note =
    `Für das Webinar "${WEBINAR_EVENT.title}" (${when}) über WebinarJam angemeldet.` +
    `\nName: ${name}${phone ? `\nTelefon: ${phone}` : ""}${utmLine ? `\n${utmLine}` : "\nOhne UTM-Parameter (direkt oder weitergeleitet)."}`;

  let outcome: "created" | "noted" | "failed" = "failed";
  let error: { status: number; body: unknown } | null = null;

  const existing = await findLeadIdByEmail(email);
  if (!existing.ok) {
    error = existing;
  } else if (existing.data) {
    const res = await addLeadNote(existing.data, note);
    if (res.ok) outcome = "noted";
    else error = res;
    // Join the webinar Smart View without touching anything else.
    const lead = await getLead(existing.data);
    if (lead.ok && !lead.data[`custom.${WEBINAR_STATUS_FIELD}`]) {
      await setLeadCustomFields(existing.data, { [WEBINAR_STATUS_FIELD]: "Registriert" });
    }
  } else {
    const custom: Record<string, string> = {
      ...OWN_SIGNUP_UTM,
      utm_source: utm.utm_source ?? OWN_SIGNUP_UTM.utm_source,
      "Letzter Lead-Magnet": "Webinar",
      "Registrierungs-Lead-Magnet": `Webinar ${webinarDateNumeric()}`,
      "Webinar-Status": "Registriert",
      "Kampagnen-Kanal": "Webinar",
    };
    for (const k of ["utm_medium", "utm_campaign", "utm_term", "utm_content"] as const) {
      if (utm[k]) custom[k] = utm[k];
    }
    const lead = await createLead({ name, email, phone, custom });
    if (lead.ok) {
      outcome = "created";
      await addLeadNote(lead.data, note);
    } else error = lead;
  }

  if (outcome === "failed") {
    logLeadFallback({
      route: "webinarjam",
      lang: "en",
      payload: { name, email, phone, utm, close: outcome },
      brevoStatus: error?.status ?? 0,
      brevoBody: { close: error?.body },
    });
    // 200 anyway: the lead is in the log and the alert email, and a 5xx could
    // make WebinarJam retry or switch the webhook off.
    return NextResponse.json({ ok: false, close: outcome });
  }

  console.info(`[WEBINARJAM] ${outcome} lead for registration (utm_source=${utm.utm_source ?? "-"})`);
  return NextResponse.json({ ok: true, close: outcome });
}
