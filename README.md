# Sandeep Real Estate — public website

The public site for **sa-real.de**: a bilingual (DE/EN) Next.js app on the
Sandeep Real Estate Design System. It replaces `work-sa/landing-page/site/`.

Two public pages — **Home** and **Deal of the Week** — plus the three legally
required legal pages. The backoffice screens from the design project
(Backoffice, Campaign Pipeline, Waiting List) are **not** in this repo; they
remain design mocks.

Built from `work-sa/plans/sa-website-nextjs-vercel-port.md`. That plan holds the
reasoning behind the decisions below; this README is the operating manual.

---

## Run it

Requires **Node 24** (`export PATH="/opt/homebrew/opt/node@24/bin:$PATH"`).

```bash
pnpm install
pnpm dev        # http://localhost:3000 → redirects to /de
pnpm build      # production build; typechecks as part of the build
pnpm start      # serve the production build
pnpm lint
```

`/` redirects into a locale. Both `/de` and `/en` are prerendered.

---

## Editing content — this is the whole publishing workflow

**No page file needs touching to change what the site says.** Every
user-facing string lives in `content/`, and each locale is typed against one
shared shape, so **a missing German string is a compile error, not a blank on
the page**.

| File | What it drives |
|---|---|
| `content/deals.ts` | The deal inventory: nav dropdown, Home's deal band, and the Deal of the Week page |
| `content/home/{de,en}.ts` | Every string on Home |
| `content/deal/{de,en}.ts` | Every string on Deal of the Week |
| `content/chrome/{de,en}.ts` | Announcement bar, nav, footer |
| `content/legal/{de,en}.ts` | Impressum, Datenschutzerklärung, AGB |
| `content/webinar/event.ts` | The webinar's date and time (`/webinar`, its countdown, `/webinar/danke`, the Close note and the confirmation email all read it) |
| `content/webinar/{de,en}.ts` | Every string on `/webinar` and `/webinar/danke` |

### The one rule that matters: bands only, never exact figures

`content/*` files are compiled into the JavaScript the visitor downloads. An
exact price or yield in a content file is **public in the browser's network
tab**, no matter what the UI chooses to render or round.

So `content/deals.ts` stores `priceBand: "€200k – €300k"`, never `€248,000`.
Home's deal band renders those bands and puts the withheld rows behind a locked
`••••` block captioned "Vollständige Zahlen im Erstgespräch" — the withheld
detail is the conversion driver.

The **one** deliberate exception is the Person A / Person B tax comparison on
Home, which keeps exact numbers because it is a worked illustration, captioned
"Illustrative example, not tax advice" in both locales.

### Booking links

Every "book a call" CTA on the site points at **Gagan's Calendly**, defined once
in `lib/links.ts` as `BOOKING_URL`. Change the slug there and every CTA in both
locales follows. Use `components/ui/CtaLink` for any new CTA — it renders a real
`<a>` (so it works without JS) styled to match the design system's Button, and
adds `target="_blank" rel="noopener noreferrer"` to external hrefs
automatically. Do **not** use `ds/Button` for navigation: it renders a
`<button>`, which is how Home's hero CTA originally shipped as a dead control.

### Publishing a new deal

Add an entry to `DEALS` in `content/deals.ts`. `status` and `dealOfTheWeek`
alone decide where it appears:

- `status` — `coming-soon` · `waitlist` · `preview` · `live` · `sold`, the
  5-phase campaign model. Anything not `sold` shows in the nav dropdown.
- `dealOfTheWeek: true` — the one deal `/deal-of-the-week` renders. Exactly one.
- `releaseAt` — an ISO instant **with an explicit offset** (`+02:00`) for a deal
  whose release is still ahead of it; the hero then renders the live countdown.
  Never a bare date. **Omit it** for a deal that is already selling: the page
  reads the absence as "reservation open" and server-renders the open card
  instead, which is what the countdown's elapsed state cannot do before
  hydration (until the client effect runs it would show an all-zero clock).
- `image: null` renders the design's placeholder frame, not a broken image.
- `photos` — up to three fill the deal page's photo grid alongside the
  deliberately empty "cost breakdown" tile. Captions render over the image and
  must say what the picture *is* (`Musterbild`, a visualisation), never imply it
  is the unit on sale.
- `taxBand` — optional first-year `Erhaltungsaufwand` band. Whatever renders it
  also renders `facts.taxNote` ("a deduction, not a refund"); read as cash in
  hand the band overstates the benefit by roughly the inverse of the marginal
  rate.
- The timeline's date labels are written per deal in `content/deal/*.ts`
  (`timeline.rows`), not derived from `releaseAt` — once a building is already
  selling, "release + 2 days" describes nothing. Update them with the deal.

The deal currently live is the **Nürnberg-Südstadt** building: 1958, 17 units, seven reserved, ten available; the tax case is the lead
argument. Facts come from the 17 exposés in `work-sa/newsletter/Alexanderstr/`
and match the reviewed Brevo campaign there. **Deliberately not on the site:**
that campaign's "close to €60,000 in tax back over ten years" line — it is a
projection assembled from Sandeep's own cashflow assumptions, not a
seller-supplied figure, and it needs his sign-off. The page states the deduction
as a band and leaves the cash arithmetic to the Erstgespräch.

There is currently **one** deal in the list, on purpose: there is one deal page,
so extra entries showed up in the nav dropdown as separate links that all
resolved to the same property. Add a second entry only when there is somewhere
distinct for it to lead.

---

## Architecture, and why

- **Every breakpoint lives in one place.** The design system is inline `style`
  objects, and an inline style cannot hold a media query - so `app/globals.css`
  ends with a documented "Responsive layer" that is the only place the site is
  made to work on a phone. Its collapse rules use `!important` on purpose:
  inline styles beat class selectors, so the desktop layout stays inline in the
  component and the small-screen override lives in that layer. Two traps worth
  knowing before touching it: `repeat(auto-fit, minmax(320px, 1fr))` does *not*
  shrink below 320px and will push a 360px phone sideways (hence
  `.sre-autofit`, which wraps the track in `min(100%, …)`), and a bare `1fr`
  track floors at its content's min-content width - two `<input>`s side by side
  set a ~460px floor that no parent can undo, which is why `input, select,
  textarea` are given `min-width: 0` globally.
- **No CSS framework.** The design system is inline `style` objects keyed on
  CSS variables; `app/globals.css` carries its 147 tokens verbatim. Tailwind
  would fight it. Use the semantic aliases (`--surface-*`, `--text-*`,
  `--border-*`, `--brand-*`), not the raw palette.
- **Two font weights only — 400 and 500.** This system has no bold; hierarchy
  comes from size, spacing and surface contrast. `next/font` loads only those
  two, which is also why the Google Fonts `@import` was stripped from the
  tokens.
- **`app/[lang]/layout.tsx` is the root layout** — there is deliberately no
  `app/layout.tsx`, so `<html lang>` can carry the real locale.
- **`proxy.ts`** (Next 16's renamed middleware) routes `/` into a locale:
  `?lang=` → cookie → `Accept-Language` → German. German is the default
  because ~99% of leads arrive from German-language Instagram ads.
- **`components/ds/`** holds the 8 design-system components the public pages
  use, ported from the design project's `.jsx` + `.d.ts` sources. Their inline
  styles are verbatim — **do not tidy them**, the visual fidelity is the point.
  `_adherence.oxlintrc.json` at the repo root is the system's own lint contract.

### Things that were designed out, not ported

The mock had three hydration hazards. Do not reintroduce them:

- the countdown computed `Date.now() + 6d 4h` in `componentDidMount`. It now
  reads a fixed `releaseAt` and touches the clock **only inside an effect**.
- "last sign-up N minutes ago" was `Math.random()`. It is deleted, not replaced
  with a hardcoded number — that would be the same false claim without the
  randomness. A real count needs a data source.
- all date formatting pins an explicit locale **and** `timeZone: "Europe/Berlin"`.

### The Instagram embed is behind a consent gate

`components/consent/ClickToLoadEmbed.tsx` renders the `<iframe>` only after a
click. It must never be rendered-and-hidden: a hidden iframe still fires the
request, and German TDDDG §25 requires consent **before** the third party
touches the visitor's device. Verified — no `<iframe>` and no request to Meta
exists until the click.

---

## Forms

Three Route Handlers, `POST /api/consultation`, `POST /api/waitlist` and
`POST /api/ebook`, all on the Node runtime, all server-side only.

**The e-book flow** (Home `#ebook`): the CTA opens a dialog asking for name,
email and phone (`components/sections/EbookDialog.tsx`). On success the visitor
goes to `/{lang}/ebook/danke`, where the video starts playing on its own
(muted, with a "sound on" button) and the PDF downloads only when they press
the download button. The lead is created in **Close** (`lib/close.ts`: status
NEU, home email, mobile phone, `utm_*` from the ad link, "Letzter Lead-Magnet" =
E-Book); an email already in Close gets a note on that lead instead of a
duplicate. Brevo only sends the thank-you email (template 25) with the PDF link
and the strategy-call link. Files: `public/downloads/real-estate-instead-of-taxes.pdf` (replace it to
ship a new edition; the URL is public, so the form gates convenience, not
access) and `public/videos/ebook-thanks.mp4` (+ `.jpg` poster), transcoded from
Sandeep's VSL. The cover image is rendered from `assets-src/ebook-cover/` with
`render.sh`.

- **Double opt-in**, not plain contact-create — German consent law. The success
  panel says a confirmation mail must be clicked; it must not claim the visitor
  is already on the list.
- **zod validates server-side.** The client never decides. Errors come back as
  locale-agnostic codes (`{ ok: false, errors: { email: "invalid_email" } }`)
  and the page picks the copy.
- **Spam:** Vercel BotID + a honeypot. A tripped honeypot returns an
  indistinguishable `200 { ok: true }` rather than naming the trap field.
- **BotID needs both halves wired**: `withBotId()` in `next.config.ts` *and*
  the `protect[]` list in `instrumentation-client.ts`. With only one,
  `checkBotId()` never classifies. It is called through `isBotRequest()` in
  `lib/forms.ts`, which **fails open** — a missed bot costs one junk contact, a
  closed door costs real buyers.
- **A Brevo outage never silently loses a lead**: the payload is logged with a
  `[LEAD-FALLBACK]` prefix and the visitor still gets a success response. Grep
  Vercel logs for that prefix. Wiring a real alert to it is an open task.

Copy `.env.example` → `.env.local`. It documents every variable, including
which Brevo lists, DOI templates and attributes still need creating.

---

## Before this can go live

- [ ] **E-book: finish the PDF.** Page 4 still carries a placeholder
      ("[Add one line of proof...]"), and the PDF is already live.
- [ ] **German copy review by a native speaker.** All of `content/*/de.ts` is
      new writing, not translation. Strings the authors were unsure of are
      marked `// REVIEW:`.
- [x] **The legal pages are the company's real ones.** Impressum, Privacy
      Policy, Terms of Service and Cookie Policy are ported from the four
      documents Sandeep Real Estate already publishes (`legal-source/*.pdf`,
      supplied 2026-08-18), so the AI-draft banner is gone. Three sets of facts
      had to be corrected on the way, because the old site's text would have
      been false about this one: **hosting** (Vercel in Frankfurt, not STRATO -
      which is kept as what it still is here, the DNS provider), the **form
      processors** (Brevo double opt-in and Vercel BotID, not Typeform - though
      Typeform and Monday.com stay listed as recipients, since the business does
      still use them), and the **cookie banner** (this site sets no
      consent-requiring cookie, so it has none; the Instagram embed's
      click-to-load gate is the one consent step). Still worth a lawyer's eye:
      those three passages, and the fact that the **German pages are a
      translation** done here of their English originals - the substance follows
      `content/legal/en.ts` exactly, so if you edit one, edit both.
- [ ] **Track-record figures need a factual basis** before publishing: `€20M+`,
      `20K+`, `50+`, `100%`, `4.6%` net yield, `21 days` to notary, `340+`
      buyers, `€3,100` AfA saving, `12` years.
- [ ] **Trust logos** (`SAP, Siemens, Allianz, BMW, Zalando`) are placeholder
      fixtures. Naming employers as "trusted by" needs a defensible claim.
- [ ] **Brevo setup**: neither target list nor a branded DOI template exists;
      the account has `VORNAME`/`NACHNAME`, not `FIRSTNAME`/`LASTNAME`. Decide
      whether to create the plan's attribute names or reuse the German ones.
- [ ] **Photography.** The deal page now runs on five real photos of the
      Nürnberg building (one facade *visualisation*, four Musterbilder — captioned as
      such); Home still uses the two generic property photos. The five testimonial
      portraits ship photo-less by design. A transparent-background `logo.png`
      is an open ask — the current file has no alpha, which is why the footer
      sits it on a white chip.
- [ ] **Confirm the Instagram reel** `DRAaHNoDK_u` is the intended one.
- [ ] **Forms capture nothing yet.** Without `BREVO_API_KEY` and the list/
      template IDs, a submission validates, returns success, and is only written
      to the log as `[LEAD-FALLBACK]`. **No lead reaches Brevo until those env
      vars are set.** This is the single biggest thing still not working.
- [ ] **BotID only classifies on Vercel.** Off-platform it fails open by design
      (see `isBotRequest()`), so locally the honeypot and zod are the only spam
      defences.
- [x] **Vercel project** — `sa-real` (team `danmullerstrava-9771s-projects`),
      linked to this repo on `main`, Node 24. **Every push to `main` now
      auto-deploys.**
- [ ] **Five env vars still unset in Vercel.** `BREVO_API_KEY` is set; the
      forms also need `BREVO_LIST_ID_CONSULTATION=3`,
      `BREVO_LIST_ID_WAITLIST=4`, `BREVO_DOI_TEMPLATE_ID_CONSULTATION=10`,
      `BREVO_DOI_TEMPLATE_ID_WAITLIST=11` and `NEXT_PUBLIC_SITE_URL`. Until
      then Brevo rejects the call and the lead only reaches the
      `[LEAD-FALLBACK]` log.
- [ ] **Deployment protection hides the site.** Vercel Authentication is on
      for `all_except_custom_domains`, so every `.vercel.app` URL — including
      `/api/*` — redirects to Vercel SSO. Two consequences: to show someone
      the preview, generate a `?_vercel_share=` link (expires in 23h) rather
      than turning protection off, and **the forms cannot be tested from a
      `.vercel.app` URL** because the API route is protected too. Pointing
      `sa-real.de` at the project exempts it and makes both work.
- [ ] **End-to-end email test not yet run.** The DOI setup is verified
      structurally (sender, `optin` tag, `{{ doubleoptin }}`,
      `doiTemplate:true`, request body matches Brevo's required fields) but no
      confirmation mail has actually been sent.
- [ ] **Not yet verified**: the in-browser hydration-warning check and the
      side-by-side visual diff against the original `.dc.html` mocks at 1440px
      and 390px. Both need a browser and are the first thing to do on a preview
      deployment.

### Domain cutover (say this out loud before anyone touches DNS)

Pointing `sa-real.de` at Vercel changes only the **apex A record and the `www`
CNAME** at Strato. The Brevo DKIM CNAMEs, the `brevo-code` TXT and the DMARC
record are untouched, so **email keeps working**.

### Adding a testimonial photo

Photos are a **data change**, not a component change — and each card falls back
to its initial-avatar placeholder until a photo exists, so you can add them one
at a time.

1. Put the file in `public/assets/`, e.g. `public/assets/testimonial-debarshi.jpg`.
   Roughly 1200×800 or larger, landscape; the frame is 320px tall and crops to
   `object-fit: cover`. `next/image` handles compression and modern formats, so
   commit the good original rather than a pre-squashed one.
2. Add `photo` (and ideally the real pixel dimensions) to that person's entry in
   **both** `content/home/de.ts` and `content/home/en.ts`:

   ```ts
   {
     initial: "D",
     name: "Debarshi",
     heading: "…",
     quote: "…",
     imageAlt: "Debarshi mit dem Team von Sandeep Real Estate in Düsseldorf",
     photo: "/assets/testimonial-debarshi.jpg",
     photoWidth: 1200,
     photoHeight: 800,
   }
   ```

`imageAlt` is already there and is used as the `alt` text, so write it as a
description of the actual picture.

**Only use a real photo of that person**, or of them with the team, that you
have their permission to publish. A stock face under a named client's quote is
a misrepresentation, not a placeholder — which is why the fallback exists and
why it is fine to ship cards without photos indefinitely.
