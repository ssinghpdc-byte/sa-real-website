/**
 * Outbound links that are not pages of this site.
 *
 * Kept in one place because the booking link appears on every call-to-action
 * across both pages and both locales — when Calendly's slug changes, this is
 * the only edit.
 */

/** Gagan's Calendly introduction meeting - the "book a call" CTA on Home. */
export const BOOKING_URL = "https://calendly.com/g-singh-sa-real/introduction-meeting";

/**
 * The Typeform qualification form. Used by the deal page in place of the
 * Calendly link: a visitor arriving on a specific property is asked to answer
 * a few questions first, so the call is booked against known criteria rather
 * than cold. Home still books straight into Calendly.
 */
export const QUALIFY_FORM_URL = "https://form.typeform.com/to/djBZh9mP";

/** Sandeep's Instagram profile - a plain link, so no consent gate is needed. */
export const INSTAGRAM_URL = "https://www.instagram.com/realestate.sandeep_/";

/** The mailbox offered as the fallback when a form submission fails. */
export const CONTACT_EMAIL = "info@sa-real.de";

/**
 * Props every external link needs. `rel="noopener"` is not optional: without
 * it the opened tab can reach back through `window.opener`.
 */
export const EXTERNAL_LINK_PROPS = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;
