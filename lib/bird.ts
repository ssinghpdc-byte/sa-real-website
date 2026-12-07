/**
 * Server-only client for Bird Verify: phone OTP for the e-book form.
 * https://bird.com/docs/guides/verify/sending-verifications
 *
 * Bird generates the code, sends it (WhatsApp first, SMS as fallback - see
 * `CHANNELS`), and enforces expiry and the attempt limit; we never see or
 * store the code. A verification is keyed by the phone number itself, so
 * there is no id to carry between the two requests.
 *
 * `BIRD_API_KEY` is region-scoped: `bk_eu1_...` talks to the EU host,
 * `bk_us1_...` to the US one. While it is unset, `birdEnabled()` is false and
 * the e-book form skips the code step entirely, so deploying this before the
 * key exists changes nothing for visitors.
 */

import "server-only";

/** WhatsApp first (expats all have it), SMS when WhatsApp cannot deliver. */
const CHANNELS = ["whatsapp", "sms"];
const CODE_LENGTH = 6;

export function birdEnabled(): boolean {
  return Boolean(process.env.BIRD_API_KEY?.trim());
}

function host(key: string): string {
  const region = key.match(/^bk_([a-z]{2}\d)_/)?.[1] ?? "eu1";
  return `https://${region}.platform.bird.com`;
}

export type BirdResult<T> = { ok: true; data: T } | { ok: false; status: number; body: unknown };

async function birdPost<T>(path: string, body: unknown): Promise<BirdResult<T>> {
  const key = process.env.BIRD_API_KEY?.trim();
  if (!key) return { ok: false, status: 0, body: { message: "BIRD_API_KEY is not set" } };
  try {
    const res = await fetch(`${host(key)}${path}`, {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    const json = await res.json().catch(() => null);
    return res.ok ? { ok: true, data: json as T } : { ok: false, status: res.status, body: json };
  } catch (err) {
    return { ok: false, status: 0, body: { message: err instanceof Error ? err.message : String(err) } };
  }
}

type Verification = { status: string; last_channel: string | null };

/**
 * Sends a code, or - when one is already in progress for this number - a
 * fresh code once Bird's resend cooldown has passed (within the cooldown it
 * sends nothing and just returns the live verification).
 */
export async function sendCode(input: { phone: string; lang: string; origin?: string }): Promise<BirdResult<{ channel: string | null }>> {
  const res = await birdPost<Verification>("/v1/verify/verifications", {
    to: { phone_number: input.phone },
    options: {
      code_length: CODE_LENGTH,
      channels: CHANNELS,
      language: input.lang,
      // Lets phones and browsers offer the code above the keyboard.
      ...(input.origin ? { autofill_origin: input.origin } : {}),
    },
  });
  return res.ok ? { ok: true, data: { channel: res.data.last_channel } } : res;
}

/** "Code nicht erhalten? Per SMS senden" - moves to the next channel now, no cooldown. */
export async function sendCodeNextChannel(phone: string): Promise<BirdResult<{ channel: string | null }>> {
  const res = await birdPost<Verification>("/v1/verify/verifications/next-channel", { to: { phone_number: phone } });
  return res.ok ? { ok: true, data: { channel: res.data.last_channel } } : res;
}

export type CheckOutcome =
  | { verified: true }
  | { verified: false; reason: "incorrect_code" | "expired" | "attempts_exhausted"; attemptsRemaining: number | null };

/**
 * Checks what the visitor typed. A wrong code is a normal 200 answer from
 * Bird; a 404 means nothing is in progress for this number any more (it
 * expired, failed, or was already used), which the form treats as expired.
 */
export async function checkCode(phone: string, code: string): Promise<BirdResult<CheckOutcome>> {
  const res = await birdPost<{ success: boolean; reason: string | null; attempts_remaining: number | null }>(
    "/v1/verify/verifications/check",
    { to: { phone_number: phone }, code },
  );
  if (!res.ok) {
    if (res.status === 404) return { ok: true, data: { verified: false, reason: "expired", attemptsRemaining: null } };
    return res;
  }
  if (res.data.success) return { ok: true, data: { verified: true } };
  const reason = res.data.reason === "attempts_exhausted" || res.data.reason === "expired" ? res.data.reason : "incorrect_code";
  return { ok: true, data: { verified: false, reason, attemptsRemaining: res.data.attempts_remaining } };
}
