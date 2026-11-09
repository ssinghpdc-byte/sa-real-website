/**
 * The e-book form (on / and /ebook) -> a lead in Close, plus the thank-you
 * email from Brevo with the PDF link and the strategy-call link.
 *
 * - New email: a Close lead like the one the Calendly -> Close Make scenario
 *   creates (status NEU, one contact, home email, mobile phone), with the UTM
 *   tags from the ad link and "Letzter Lead-Magnet" = E-Book.
 * - Email already in Close: no second lead - a note on the existing lead, so
 *   the seller sees the download in its timeline (see lib/close.ts for why
 *   existing leads are never PUT).
 *
 * Request  (application/json):
 *   { name, email, phone, lang: "de" | "en", utm?: { source?, medium?, campaign?, term?, content? }, website? }
 *
 * Response: same contract as /api/consultation - 200 { ok: true } once
 * validation and spam checks pass (a Close or Brevo failure is logged via
 * `logLeadFallback`, never shown), 400 with field errors, 403 bot, 429 rate.
 */

import { NextResponse } from "next/server";
import { addLeadNote, createLead, findLeadIdByEmail } from "@/lib/close";
import { sendTemplateEmail } from "@/lib/brevo";
import { BOOKING_URL } from "@/lib/links";
import { isBotRequest, clientKey, honeypotTripped, isRateLimited, logLeadFallback, parseEbook } from "@/lib/forms";

const EBOOK_TITLE = "Real Estate Instead of Taxes";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (await isBotRequest()) {
    return NextResponse.json({ ok: false, errors: { _form: "bot_detected" } }, { status: 403 });
  }

  const key = clientKey(request, "ebook");
  if (isRateLimited(key)) {
    return NextResponse.json({ ok: false, errors: { _form: "rate_limited" } }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, errors: { _form: "required" } }, { status: 400 });
  }

  const parsed = parseEbook(body);
  if (!parsed.ok) {
    return NextResponse.json({ ok: false, errors: parsed.errors }, { status: 400 });
  }
  const data = parsed.data;

  if (honeypotTripped(data.website)) {
    return NextResponse.json({ ok: true });
  }

  const [firstName] = data.name.split(/\s+/);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";
  const utm = data.utm ?? {};
  const utmLine = Object.entries(utm)
    .filter(([, v]) => v)
    .map(([k, v]) => `utm_${k}=${v}`)
    .join(", ");

  // --- Close: one lead per person -------------------------------------------
  let closeOutcome: "created" | "noted" | "failed" = "failed";
  let closeError: { status: number; body: unknown } | null = null;

  const existing = await findLeadIdByEmail(data.email);
  if (!existing.ok) {
    closeError = existing;
  } else if (existing.data) {
    const note = await addLeadNote(
      existing.data,
      `E-Book "${EBOOK_TITLE}" über die Website angefordert (${data.lang.toUpperCase()}).\nName: ${data.name}\nTelefon: ${data.phone}${utmLine ? `\n${utmLine}` : ""}`,
    );
    if (note.ok) closeOutcome = "noted";
    else closeError = note;
  } else {
    const custom: Record<string, string> = {
      // Same field the Calendly scenario fills ("Calendly"); "Website" when
      // the visitor did not arrive on a tagged ad link.
      utm_source: utm.source || "Website",
      "Letzter Lead-Magnet": "E-Book",
      "Registrierungs-Lead-Magnet": `E-Book: ${EBOOK_TITLE}`,
    };
    if (utm.medium) custom.utm_medium = utm.medium;
    if (utm.campaign) custom.utm_campaign = utm.campaign;
    if (utm.term) custom.utm_term = utm.term;
    if (utm.content) custom.utm_content = utm.content;

    const lead = await createLead({ name: data.name, email: data.email, phone: data.phone, custom });
    if (lead.ok) closeOutcome = "created";
    else closeError = lead;
  }

  // --- Brevo: the thank-you email ---------------------------------------------
  const email = await sendTemplateEmail({
    templateId: Number(process.env.BREVO_TEMPLATE_ID_EBOOK),
    to: { email: data.email, name: data.name },
    params: {
      NAME: firstName,
      DOWNLOAD_URL: `${siteUrl}/downloads/real-estate-instead-of-taxes.pdf`,
      BOOKING_URL,
    },
  });

  // Anything that did not land is logged with the full lead, so nothing is lost.
  if (closeOutcome === "failed" || !email.ok) {
    logLeadFallback({
      route: "ebook",
      lang: data.lang,
      payload: { name: data.name, email: data.email, phone: data.phone, utm, close: closeOutcome, thankYouSent: email.ok },
      brevoStatus: closeError ? closeError.status : !email.ok ? email.status : 200,
      brevoBody: closeError ? { close: closeError.body } : !email.ok ? email.brevoBody : null,
    });
  }

  return NextResponse.json({ ok: true });
}
