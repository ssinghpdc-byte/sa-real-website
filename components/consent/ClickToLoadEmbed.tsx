"use client";

import { useState, type CSSProperties } from "react";

/**
 * A click-to-load gate for a third-party embed.
 *
 * German TDDDG (§25) requires consent *before* a third party may set or read
 * anything on the visitor's device. An `<iframe src="instagram.com/…">` fires
 * that request on page load, so the iframe must not exist in the DOM until the
 * visitor asks for it — a CSS `display:none` or an `<iframe hidden>` would
 * still load. That is why this component renders the placeholder and swaps in
 * the iframe only on click, rather than rendering both and toggling visibility.
 *
 * Deliberately not persisted: there is no site-wide consent manager yet, so a
 * click here consents to this one embed, on this one page view. When a proper
 * consent layer lands, this component is the single place to hook it into.
 */

export type ClickToLoadEmbedProps = {
  /** The iframe URL, loaded only after the visitor clicks. */
  src: string;
  title: string;
  /** Headline of the placeholder, e.g. "Instagram-Reel". */
  label: string;
  /** Plain-language explanation of what loading it means. */
  notice: string;
  buttonLabel: string;
  /** Named recipient of the data, e.g. "Meta Platforms Ireland Ltd." */
  provider: string;
  /** Optional link to the privacy policy section covering this embed. */
  privacyHref?: string;
  privacyLabel?: string;
  /** Wrapper style, so the caller controls the aspect ratio and radius. */
  style?: CSSProperties;
};

export function ClickToLoadEmbed({
  src,
  title,
  label,
  notice,
  buttonLabel,
  provider,
  privacyHref,
  privacyLabel,
  style,
}: ClickToLoadEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  const frame: CSSProperties = {
    position: "relative",
    overflow: "hidden",
    borderRadius: "var(--radius-lg)",
    background: "var(--surface-stone)",
    border: "1px solid var(--border-card)",
    ...style,
  };

  if (loaded) {
    return (
      <div style={frame}>
        <iframe
          src={src}
          title={title}
          loading="lazy"
          allow="encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          style={{ width: "100%", height: "100%", border: 0, display: "block" }}
        />
      </div>
    );
  }

  return (
    <div style={frame}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          gap: "var(--space-lg)",
          padding: "var(--space-40)",
        }}
      >
        <span className="overline">{label}</span>

        <p
          style={{
            fontSize: "var(--text-body)",
            lineHeight: "var(--leading-body)",
            color: "var(--text-secondary)",
            maxWidth: "42ch",
          }}
        >
          {notice}
        </p>

        <button
          type="button"
          onClick={() => setLoaded(true)}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "var(--text-button)",
            lineHeight: "var(--leading-button)",
            fontWeight: "var(--weight-medium)",
            letterSpacing: "var(--tracking-normal)",
            color: "var(--text-inverse)",
            background: "var(--brand-primary)",
            border: "1px solid var(--brand-primary)",
            borderRadius: "var(--radius-pill)",
            padding: "0 var(--space-xl)",
            height: 40,
            cursor: "pointer",
          }}
        >
          {buttonLabel}
        </button>

        <p
          style={{
            fontSize: "var(--text-micro)",
            lineHeight: "var(--leading-body)",
            color: "var(--text-muted)",
            maxWidth: "52ch",
          }}
        >
          {provider}
          {privacyHref ? (
            <>
              {" · "}
              <a href={privacyHref} style={{ color: "var(--text-muted)", textDecoration: "underline" }}>
                {privacyLabel ?? "Datenschutz"}
              </a>
            </>
          ) : null}
        </p>
      </div>
    </div>
  );
}
