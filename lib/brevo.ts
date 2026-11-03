/**
 * Thin server-only client for the one Brevo call the site needs: creating a
 * contact through the double opt-in (DOI) flow.
 *
 * German consent law (and the fact that this is a brand-new sending domain
 * with zero reputation, see `work-sa/CLAUDE.md` → newsletter/nurenberg) makes
 * DOI the right default: nobody lands on a Brevo list without clicking a
 * confirmation link in their own inbox first. This deliberately does NOT use
 * `POST /v3/contacts` (plain create) — that would add a "confirmed" contact
 * with no opt-in trail.
 *
 * Docs: https://developers.brevo.com/reference/createdoicontact
 *
 * `BREVO_API_KEY` is read from `process.env` only, inside a module marked
 * server-only by virtue of only being imported from Route Handlers. Never
 * import this file from a Client Component.
 */

import "server-only";

const BREVO_DOI_ENDPOINT = "https://api.brevo.com/v3/contacts/doubleOptinConfirmation";

export type BrevoAttributes = Record<string, string | number | boolean>;

export type DoiContactInput = {
  email: string;
  /** The single list this contact should land on once they confirm. */
  listId: number;
  /** The DOI template Brevo sends the confirmation email from. */
  templateId: number;
  /** Where Brevo sends the visitor after they click the confirmation link. */
  redirectionUrl: string;
  /** Must already exist as contact attributes in the Brevo account. */
  attributes: BrevoAttributes;
};

export type DoiContactResult =
  | { ok: true }
  | { ok: false; status: number; brevoBody: unknown };

/**
 * Calls Brevo's DOI endpoint. Never throws — a Brevo-side failure (bad
 * template id, missing list, account issue, network blip) is returned as
 * `{ ok: false }` so the caller can decide what the *visitor* sees, which per
 * the spec is always a success-shaped response after the lead is durably
 * logged. The raw Brevo error body is returned here for server-side logging
 * only — callers must never forward `brevoBody` to the client.
 */
export async function sendDoiContact(input: DoiContactInput): Promise<DoiContactResult> {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    return { ok: false, status: 0, brevoBody: { message: "BREVO_API_KEY is not set" } };
  }

  try {
    const res = await fetch(BREVO_DOI_ENDPOINT, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        email: input.email,
        includeListIds: [input.listId],
        templateId: input.templateId,
        redirectionUrl: input.redirectionUrl,
        attributes: input.attributes,
      }),
      // This is a transactional-ish write, not a cacheable read.
      cache: "no-store",
    });

    // Brevo returns 201 with an empty body on success.
    if (res.status === 201 || res.status === 204) {
      return { ok: true };
    }

    let brevoBody: unknown;
    try {
      brevoBody = await res.json();
    } catch {
      brevoBody = await res.text().catch(() => null);
    }

    return { ok: false, status: res.status, brevoBody };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      brevoBody: { message: err instanceof Error ? err.message : String(err) },
    };
  }
}

// ---------------------------------------------------------------------------
// Direct contact + transactional email (the e-book flow)
// ---------------------------------------------------------------------------

const BREVO_CONTACTS_ENDPOINT = "https://api.brevo.com/v3/contacts";
const BREVO_SMTP_ENDPOINT = "https://api.brevo.com/v3/smtp/email";

export type BrevoResult = { ok: true } | { ok: false; status: number; brevoBody: unknown };

/**
 * Creates the contact, or updates it if the email already exists, and adds it
 * to `listIds` - no confirmation email. Used by the e-book form, whose
 * visitors get the PDF straight away and a thank-you email instead of a DOI.
 *
 * `SMS` is the one attribute Brevo validates: a malformed number, or one that
 * already belongs to another contact, fails the whole request. So on failure
 * the call is retried once without it, and the caller logs the phone number
 * through the fallback log - the lead itself is never lost to a bad phone.
 */
export async function upsertContact(input: {
  email: string;
  listIds: number[];
  attributes: BrevoAttributes;
}): Promise<BrevoResult & { droppedSms?: boolean }> {
  const first = await brevoPost(BREVO_CONTACTS_ENDPOINT, {
    email: input.email,
    listIds: input.listIds,
    attributes: input.attributes,
    updateEnabled: true,
  });
  if (first.ok || !("SMS" in input.attributes)) return first;

  const withoutSms = { ...input.attributes };
  delete withoutSms.SMS;
  const retry = await brevoPost(BREVO_CONTACTS_ENDPOINT, {
    email: input.email,
    listIds: input.listIds,
    attributes: withoutSms,
    updateEnabled: true,
  });
  return retry.ok ? { ok: true, droppedSms: true } : first;
}

/** Sends one transactional template email; `params` fill `{{ params.X }}`. */
export async function sendTemplateEmail(input: {
  templateId: number;
  to: { email: string; name?: string };
  params: Record<string, string>;
}): Promise<BrevoResult> {
  return brevoPost(BREVO_SMTP_ENDPOINT, {
    templateId: input.templateId,
    to: [input.to],
    params: input.params,
  });
}

/** POST to Brevo. Never throws; 2xx is success, anything else comes back as data. */
async function brevoPost(url: string, body: unknown): Promise<BrevoResult> {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    return { ok: false, status: 0, brevoBody: { message: "BREVO_API_KEY is not set" } };
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json", "api-key": apiKey },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    if (res.status >= 200 && res.status < 300) return { ok: true };
    let brevoBody: unknown;
    try {
      brevoBody = await res.json();
    } catch {
      brevoBody = await res.text().catch(() => null);
    }
    return { ok: false, status: res.status, brevoBody };
  } catch (err) {
    return { ok: false, status: 0, brevoBody: { message: err instanceof Error ? err.message : String(err) } };
  }
}
