/**
 * Step 1 of the e-book form: send the visitor a phone code with Bird Verify
 * (WhatsApp first, SMS fallback). Step 2, checking it and creating the lead,
 * is POST /api/ebook.
 *
 * Request  (application/json): the e-book fields (see `ebookSchema`), plus
 *   action?: "send" (default; also the resend) | "sms" (switch to SMS now)
 *
 * Response:
 *   200 { ok: true, otp: true, channel: "whatsapp" | "sms" | ... }  code sent
 *   200 { ok: true, otp: false }        Bird is not configured: skip the code step
 *   400 { ok: false, errors }           field errors (incl. phone Bird rejects)
 *   403 / 429                           bot / rate limited (ours or Bird's)
 */

import { NextResponse } from "next/server";
import { birdEnabled, sendCode, sendCodeNextChannel } from "@/lib/bird";
import { clientKey, honeypotTripped, isBotRequest, isRateLimited, logLeadFallback, parseEbook } from "@/lib/forms";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (await isBotRequest()) {
    return NextResponse.json({ ok: false, errors: { _form: "bot_detected" } }, { status: 403 });
  }
  // Each code costs money (SMS pumping), so this route has its own bucket.
  if (isRateLimited(clientKey(request, "ebook-code"))) {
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

  // A bot that filled the honeypot gets a convincing answer and no SMS.
  if (honeypotTripped(data.website)) return NextResponse.json({ ok: true, otp: true, channel: "whatsapp" });
  if (!birdEnabled()) return NextResponse.json({ ok: true, otp: false });

  const res =
    data.action === "sms"
      ? await sendCodeNextChannel(data.phone)
      : await sendCode({ phone: data.phone, lang: data.lang, origin: process.env.NEXT_PUBLIC_SITE_URL });

  if (res.ok) return NextResponse.json({ ok: true, otp: true, channel: res.data.channel });

  // 422: Bird rejected the number (or, for "sms", there is no further channel).
  if (res.status === 422) {
    return NextResponse.json({ ok: false, errors: { phone: "invalid_phone" } }, { status: 400 });
  }
  if (res.status === 429) {
    return NextResponse.json({ ok: false, errors: { _form: "rate_limited" } }, { status: 429 });
  }
  // Bird is down or misconfigured: keep the lead rather than lose it.
  logLeadFallback({
    route: "ebook",
    lang: data.lang,
    payload: { step: "send-code", name: data.name, email: data.email, phone: data.phone },
    brevoStatus: res.status,
    brevoBody: { bird: res.body },
  });
  return NextResponse.json({ ok: false, errors: { _form: "server_error" } }, { status: 502 });
}
