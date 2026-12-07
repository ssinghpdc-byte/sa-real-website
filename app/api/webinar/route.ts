/**
 * Webinar registration (on /webinar), step 2: the same two-step form as the
 * e-book. Step 1, sending the phone code, reuses POST /api/ebook/code - the
 * fields are identical. This route checks the code, then writes Close:
 *
 * - New email: a lead (status NEU) with "Letzter Lead-Magnet" = Webinar,
 *   "Webinar-Status" = Registriert, "Kampagnen-Kanal" = Webinar and the UTM
 *   tags, plus a note naming the webinar date.
 * - Email already in Close: a note only. An existing lead is never PUT, see
 *   lib/close.ts ("custom" would be replaced wholesale).
 *
 * Then the confirmation email from Brevo template BREVO_TEMPLATE_ID_WEBINAR
 * (26, "Website - Webinar registration confirmed (DE/EN)"; params NAME,
 * WEBINAR_DATE_DE/_EN, WEBINAR_TIME_DE/_EN, BOOKING_URL). Skipped while the
 * variable is unset. The access link is sent separately once the webinar
 * tool is chosen. utm_source is always "Webinar".
 *
 * Request and response: identical to /api/ebook.
 */

import { after, NextResponse } from "next/server";
import { birdEnabled, checkCode } from "@/lib/bird";
import { addLeadNote, createLead, findLeadIdByEmail } from "@/lib/close";
import { sendTemplateEmail } from "@/lib/brevo";
import { BOOKING_URL } from "@/lib/links";
import { sendCapiEvent } from "@/lib/meta-capi";
import { WEBINAR_EVENT, webinarDate, webinarDateNumeric, webinarTime } from "@/content/webinar";
import { isBotRequest, clientKey, honeypotTripped, isRateLimited, logLeadFallback, parseEbook } from "@/lib/forms";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (await isBotRequest()) {
    return NextResponse.json({ ok: false, errors: { _form: "bot_detected" } }, { status: 403 });
  }
  if (isRateLimited(clientKey(request, "webinar"))) {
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
        route: "webinar",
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
  const when = `${webinarDate("de")}, ${webinarTime("de")}`;
  const utm = data.utm ?? {};
  const utmLine = Object.entries(utm)
    .filter(([, v]) => v)
    .map(([k, v]) => `utm_${k}=${v}`)
    .join(", ");
  const note =
    `Für das Webinar "${WEBINAR_EVENT.title}" (${when}) über die Website angemeldet (${data.lang.toUpperCase()}).` +
    `\nName: ${data.name}\nTelefon: ${data.phone}${verified ? " (per Code bestätigt)" : ""}${utmLine ? `\n${utmLine}` : ""}`;

  // --- Close: one lead per person -------------------------------------------
  let closeOutcome: "created" | "noted" | "failed" = "failed";
  let closeError: { status: number; body: unknown } | null = null;

  const existing = await findLeadIdByEmail(data.email);
  if (!existing.ok) {
    closeError = existing;
  } else if (existing.data) {
    const res = await addLeadNote(existing.data, note);
    if (res.ok) closeOutcome = "noted";
    else closeError = res;
  } else {
    const custom: Record<string, string> = {
      // Always "Webinar" so the channel reads at a glance in Close; the ad's
      // own utm_source (if any) is kept in the note.
      utm_source: "Webinar",
      "Letzter Lead-Magnet": "Webinar",
      // The briefing's lead source: "Webinar <date>", e.g. "Webinar 13.12.2026".
      "Registrierungs-Lead-Magnet": `Webinar ${webinarDateNumeric()}`,
      "Webinar-Status": "Registriert",
      "Kampagnen-Kanal": "Webinar",
    };
    if (utm.medium) custom.utm_medium = utm.medium;
    if (utm.campaign) custom.utm_campaign = utm.campaign;
    if (utm.term) custom.utm_term = utm.term;
    if (utm.content) custom.utm_content = utm.content;

    const lead = await createLead({ name: data.name, email: data.email, phone: data.phone, custom });
    if (lead.ok) {
      closeOutcome = "created";
      await addLeadNote(lead.data, note);
    } else closeError = lead;
  }

  // --- Brevo: confirmation email, once a template exists ---------------------
  const templateId = Number(process.env.BREVO_TEMPLATE_ID_WEBINAR);
  const email = templateId
    ? await sendTemplateEmail({
        templateId,
        to: { email: data.email, name: data.name },
        // Template 26 is bilingual, so it gets both languages.
        params: {
          NAME: firstName,
          WEBINAR_DATE_DE: webinarDate("de"),
          WEBINAR_TIME_DE: webinarTime("de"),
          WEBINAR_DATE_EN: webinarDate("en"),
          WEBINAR_TIME_EN: webinarTime("en"),
          BOOKING_URL,
        },
      })
    : null;

  if (closeOutcome === "failed" || (email && !email.ok)) {
    logLeadFallback({
      route: "webinar",
      lang: data.lang,
      payload: { name: data.name, email: data.email, phone: data.phone, utm, close: closeOutcome, confirmationSent: email?.ok ?? "no template" },
      brevoStatus: closeError ? closeError.status : email && !email.ok ? email.status : 200,
      brevoBody: closeError ? { close: closeError.body } : email && !email.ok ? email.brevoBody : null,
    });
  }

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
