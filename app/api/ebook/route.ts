/**
 * Home page e-book dialog -> contact saved straight into the Brevo e-book list
 * and a thank-you email with the PDF link and the strategy-call link. No
 * double opt-in: the visitor asked for the e-book and gets it immediately,
 * by download and by email.
 *
 * Request  (application/json):
 *   { name: string, email: string, phone: string, lang: "de" | "en", website?: string }
 *
 * Response: same contract as /api/consultation - 200 { ok: true } once
 * validation and spam checks pass (a Brevo failure is logged via
 * `logLeadFallback`, never shown), 400 with field errors, 403 bot, 429 rate.
 */

import { NextResponse } from "next/server";
import { sendTemplateEmail, upsertContact } from "@/lib/brevo";
import { BOOKING_URL } from "@/lib/links";
import { isBotRequest, clientKey, honeypotTripped, isRateLimited, logLeadFallback, parseEbook } from "@/lib/forms";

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

  // One name field; Brevo's name attributes are split, so the first word is
  // the first name and the rest the last name ("Anna Maria Schmidt" ->
  // "Anna" / "Maria Schmidt"). Good enough for a salutation.
  const [firstName, ...rest] = data.name.split(/\s+/);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";

  const contact = await upsertContact({
    email: data.email,
    listIds: [Number(process.env.BREVO_LIST_ID_EBOOK)],
    attributes: {
      VORNAME: firstName,
      NACHNAME: rest.join(" "),
      SMS: data.phone,
      SOURCE: "Website - E-Book",
    },
  });

  const email = await sendTemplateEmail({
    templateId: Number(process.env.BREVO_TEMPLATE_ID_EBOOK),
    to: { email: data.email, name: data.name },
    params: {
      NAME: firstName,
      DOWNLOAD_URL: `${siteUrl}/downloads/real-estate-instead-of-taxes.pdf`,
      BOOKING_URL,
    },
  });

  // Log the lead whenever any part did not land, so nothing is lost: the
  // contact itself, the phone number (dropped when Brevo rejected it), or the
  // thank-you email.
  const contactFailed = !contact.ok;
  const smsDropped = contact.ok && "droppedSms" in contact && contact.droppedSms;
  if (contactFailed || smsDropped || !email.ok) {
    logLeadFallback({
      route: "ebook",
      lang: data.lang,
      payload: { name: data.name, email: data.email, phone: data.phone, contactSaved: contact.ok, smsDropped: Boolean(smsDropped), thankYouSent: email.ok },
      brevoStatus: !contact.ok ? contact.status : !email.ok ? email.status : 200,
      brevoBody: !contact.ok ? contact.brevoBody : !email.ok ? email.brevoBody : null,
    });
  }

  return NextResponse.json({ ok: true });
}
