/**
 * Credits a WebinarJam registration to its UTM source (e.g. the affiliate
 * link /wealthywisejim) in Close.
 *
 * Why: WebinarJam's webhook (app/api/webinarjam) sends no UTM values, so the
 * lead it creates gets utm_source "Webinar". But WebinarJam redirects the
 * registrant to /webinar/danke with their registration data as URL parameters
 * ("Send register information and webinar information"), and the browser still
 * has the first-touch UTMs in localStorage (`sa_utm`). The thank-you page
 * posts both here, and this route writes the UTMs onto the lead.
 *
 * The webhook usually lands about a second after the redirect, so the lead is
 * looked up a few times before giving up.
 *
 * This route is public, so it only touches a lead that looks exactly like a
 * fresh, unattributed webinar sign-up: created in the last 3 hours, with
 * Registrierungs-Lead-Magnet starting "Webinar" and utm_source still the
 * webhook's default ("sa-real"; "Webinar" before 2026-12-08). Anything
 * else is left alone. Values must be short
 * slugs. The fields are set one by one ("custom.cf_<id>"), never by replacing
 * the custom dict, and read back to confirm.
 */

import { NextResponse } from "next/server";
import { addLeadNote, findLeadIdByEmail, getLead, setLeadCustomFields } from "@/lib/close";

export const runtime = "nodejs";

const FIELD = {
  utm_source: "cf_6IAx2MRLEUlSkcL0HdCG4Lw73Su2MqtdfbIF0KP6zYv",
  utm_medium: "cf_UJccrhIa0u1uq2V7xA7Sb7CVlSLZyDrmUWGNZl3YdGb",
  utm_campaign: "cf_iUx0WfXy3DTn2N3KHg8DhZRIgGNBeaHlxL1YmbK0eNP",
  utm_term: "cf_pO2juo141v1eZukMvpm8NVH5yuKTCBXkQ5Deo5ALdtJ",
  utm_content: "cf_h2B5ixhFJVq2090mrpXwxBZfmxdD7tqGlNxaYcXITKn",
} as const;
const LEAD_MAGNET = "cf_n9zmLXdR1mgxRg7DQWsZdlVrW6YdGR0Ar6N0cSwqJiM";
const WEBHOOK_DEFAULT_SOURCES = new Set(["sa-real", "Webinar"]);
const MAX_AGE_MS = 3 * 60 * 60 * 1000;
const SLUG = /^[a-z0-9][a-z0-9_.\-]{0,79}$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type UtmKey = keyof typeof FIELD;

function asRecord(v: unknown): Record<string, string> {
  if (!v || typeof v !== "object") return {};
  return Object.fromEntries(
    Object.entries(v as Record<string, unknown>)
      .filter(([, x]) => typeof x === "string")
      .map(([k, x]) => [k.toLowerCase(), (x as string).trim()]),
  );
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { params?: unknown; utm?: unknown } | null;
  const params = asRecord(body?.params);
  const stored = asRecord(body?.utm);

  // WebinarJam's parameter names are not documented: take the first value
  // that is an email, preferring a key named like one.
  const emailKeys = Object.keys(params).sort((a, b) => Number(b.includes("email")) - Number(a.includes("email")));
  const email = (emailKeys.map((k) => params[k]).find((v) => EMAIL.test(v)) ?? "").toLowerCase();

  // UTMs WebinarJam forwarded win; otherwise the browser's first-touch copy.
  // A visit with no UTMs at all stays an own sign-up ("sa-real").
  const utm: Partial<Record<UtmKey, string>> = {};
  for (const k of Object.keys(FIELD) as UtmKey[]) {
    const v = params[k] || stored[k];
    if (v && SLUG.test(v)) utm[k] = v;
  }

  console.info(`[WEBINAR-ATTR] param keys: ${Object.keys(params).sort().join(",")}; utm_source=${utm.utm_source ?? "-"}`);
  if (!email || !utm.utm_source) return NextResponse.json({ ok: true, skipped: "no_email_or_utm" });

  let leadId: string | null = null;
  for (let i = 0; i < 6 && !leadId; i++) {
    if (i) await sleep(2000);
    const found = await findLeadIdByEmail(email);
    if (found.ok) leadId = found.data;
  }
  if (!leadId) {
    console.warn("[WEBINAR-ATTR] lead not found after retries");
    return NextResponse.json({ ok: false, skipped: "lead_not_found" });
  }

  const lead = await getLead(leadId);
  if (!lead.ok) return NextResponse.json({ ok: false, error: "read_failed" });
  const created = Date.parse(String(lead.data.date_created ?? ""));
  const source = String(lead.data[`custom.${FIELD.utm_source}`] ?? "");
  const magnet = String(lead.data[`custom.${LEAD_MAGNET}`] ?? "");
  const eligible =
    WEBHOOK_DEFAULT_SOURCES.has(source) && magnet.startsWith("Webinar") && Date.now() - created < MAX_AGE_MS;
  if (!eligible) {
    console.info(`[WEBINAR-ATTR] ${leadId} not eligible (source=${source || "-"}, magnet=${magnet || "-"})`);
    return NextResponse.json({ ok: true, skipped: "not_eligible" });
  }

  const fields = Object.fromEntries(Object.entries(utm).map(([k, v]) => [FIELD[k as UtmKey], v]));
  const set = await setLeadCustomFields(leadId, fields);
  const check = set.ok ? await getLead(leadId) : null;
  const confirmed = check?.ok && check.data[`custom.${FIELD.utm_source}`] === utm.utm_source;
  if (!confirmed) {
    console.error(`[WEBINAR-ATTR] ${leadId} update not confirmed`, set.ok ? "read-back mismatch" : set.body);
    return NextResponse.json({ ok: false, error: "update_not_confirmed" });
  }

  const line = Object.entries(utm).map(([k, v]) => `${k}=${v}`).join(", ");
  await addLeadNote(leadId, `Webinar-Anmeldung zugeordnet: ${line}`);
  console.info(`[WEBINAR-ATTR] ${leadId} attributed (${line})`);
  return NextResponse.json({ ok: true, attributed: true });
}
