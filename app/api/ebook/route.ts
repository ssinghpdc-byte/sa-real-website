/**
 * Home page e-book dialog -> Brevo double opt-in, then the visitor downloads
 * the PDF straight away (the download does not wait for the confirmation).
 *
 * Request  (application/json):
 *   { name: string, email: string, phone: string, lang: "de" | "en", website?: string }
 *
 * Response: same contract as /api/consultation - 200 { ok: true } once
 * validation and spam checks pass (a Brevo failure is logged via
 * `logLeadFallback`, never shown), 400 with field errors, 403 bot, 429 rate.
 */

import { NextResponse } from "next/server";
import { sendDoiContact } from "@/lib/brevo";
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

  const result = await sendDoiContact({
    email: data.email,
    listId: Number(process.env.BREVO_LIST_ID_EBOOK),
    templateId: Number(process.env.BREVO_DOI_TEMPLATE_ID_EBOOK),
    // The confirmation click lands on the e-book thank-you page (without the
    // auto-download: they already have the PDF by then).
    redirectionUrl: `${siteUrl}/${data.lang}/ebook/danke`,
    attributes: {
      VORNAME: firstName,
      NACHNAME: rest.join(" "),
      SMS: data.phone,
      SOURCE: "Website - E-Book",
    },
  });

  if (!result.ok) {
    logLeadFallback({
      route: "ebook",
      lang: data.lang,
      payload: { name: data.name, email: data.email, phone: data.phone },
      brevoStatus: result.status,
      brevoBody: result.brevoBody,
    });
  }

  return NextResponse.json({ ok: true });
}
