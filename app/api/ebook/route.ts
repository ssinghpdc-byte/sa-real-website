/**
 * The e-book form (on / and /ebook), step 2: check the phone code with Bird
 * Verify (step 1, sending it, is POST /api/ebook/code), then a lead in Close
 * plus the thank-you email from Brevo with the PDF link and the call link.
 * Nothing reaches Close until the code is right. While BIRD_API_KEY is unset
 * the code check is skipped and this behaves as before.
 *
 * - New email: a Close lead like the one the Calendly -> Close Make scenario
 *   creates (status NEU, one contact, home email, mobile phone), with the UTM
 *   tags from the ad link and "Letzter Lead-Magnet" = E-Book.
 * - Email already in Close: no second lead - a note on the existing lead, so
 *   the seller sees the download in its timeline (see lib/close.ts for why
 *   existing leads are never PUT).
 *
 * Request  (application/json):
 *   { name, email, phone (E.164), lang: "de" | "en", code?, utm?: { source?, medium?, campaign?, term?, content? }, website? }
 *
 * A wrong code: 400 { ok: false, errors: { code: "incorrect_code" | "expired" | "attempts_exhausted" }, attemptsRemaining }
 *
 * Response: same contract as /api/consultation - 200 { ok: true } once
 * validation and spam checks pass (a Close or Brevo failure is logged via
 * `logLeadFallback`, never shown), 400 with field errors, 403 bot, 429 rate.
 */

import { after, NextResponse } from "next/server";
import { birdEnabled, checkCode } from "@/lib/bird";
import { addLeadNote, createLead, findLeadIdByEmail } from "@/lib/close";
import { sendTemplateEmail } from "@/lib/brevo";
import { BOOKING_URL } from "@/lib/links";
import { sendCapiEvent } from "@/lib/meta-capi";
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

  // --- Bird: the phone code must be right before anything is saved ----------
  const verified = birdEnabled();
  if (verified) {
    if (!data.code) {
      return NextResponse.json({ ok: false, errors: { code: "required" } }, { status: 400 });
    }
    const check = await checkCode(data.phone, data.code);
    if (!check.ok) {
      logLeadFallback({
        route: "ebook",
        lang: data.lang,
        payload: { step: "check-code", name: data.name, email: data.email, phone: data.phone },
        brevoStatus: check.status,
        brevoBody: { bird: check.body },
      });
      return NextResponse.json({ ok: false, errors: { _form: "server_error" } }, { status: 502 });
    }
    if (!check.data.verified) {
      return NextResponse.json(
        { ok: false, errors: { code: check.data.reason }, attemptsRemaining: check.data.attemptsRemaining },
        { status: 400 },
      );
    }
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
      `E-Book "${EBOOK_TITLE}" über die Website angefordert (${data.lang.toUpperCase()}).\nName: ${data.name}\nTelefon: ${data.phone}${verified ? " (per Code bestätigt)" : ""}${utmLine ? `\n${utmLine}` : ""}`,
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
    if (lead.ok) {
      closeOutcome = "created";
      if (verified) {
        // Close has no "verified" field; a note keeps it visible on the lead.
        await addLeadNote(lead.data, `Telefonnummer ${data.phone} per WhatsApp/SMS-Code bestätigt (E-Book-Formular).`);
      }
    } else closeError = lead;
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

  // Meta Conversions API, after the response so it never slows the form.
  // Only with marketing consent; the browser fires the same event and ID.
  after(() => {
    const [, ...rest] = data.name.split(/\s+/);
    return sendCapiEvent({
      eventName: "CompleteRegistration",
      meta: data.meta,
      request,
      email: data.email,
      phone: data.phone,
      firstName,
      lastName: rest.join(" ") || undefined,
    });
  });

  return NextResponse.json({ ok: true });
}
