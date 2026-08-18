"use client";

/**
 * Renders the dark countdown card overlaying the hero photo.
 *
 * Hydration safety: `releaseAt` is a fixed ISO instant from `content/deals.ts`
 * (never `Date.now()`), and the remaining time is computed only inside a
 * `useEffect` — never during the render that produces the first paint. The
 * very first render (server and client alike) shows the same static
 * placeholder string, so server-rendered HTML and the client's first render
 * match byte-for-byte; the ticking value appears a tick after mount, which is
 * the standard, hydration-safe way to show a client-only clock.
 *
 * The elapsed case (`releaseAt` already in the past) is also only ever
 * decided inside the effect, for the same reason: whether "now" is past
 * `releaseAt` depends on `Date.now()`, so it cannot be decided during the
 * shared first render either.
 */

import { useEffect, useState, type CSSProperties } from "react";

export type CountdownCopy = {
  /** "Reservation opens in" */
  eyebrow: string;
  /** "Waiting list gets 48 hours first." */
  footer: string;
  elapsedEyebrow: string;
  elapsedHeadline: string;
  elapsedBody: string;
};

type TickState =
  | { kind: "pending" }
  | { kind: "counting"; text: string }
  | { kind: "elapsed" };

const PLACEHOLDER = "0d 00h 00m 00s";

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function formatRemaining(msLeft: number): string {
  const s = Math.floor(msLeft / 1000);
  const days = Math.floor(s / 86400);
  const hours = Math.floor((s % 86400) / 3600);
  const minutes = Math.floor((s % 3600) / 60);
  const seconds = s % 60;
  return `${days}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`;
}

export function Countdown({ releaseAt, copy }: { releaseAt: string; copy: CountdownCopy }) {
  const [tick, setTick] = useState<TickState>({ kind: "pending" });

  useEffect(() => {
    const target = new Date(releaseAt).getTime();

    function update() {
      const msLeft = target - Date.now();
      if (msLeft <= 0) {
        setTick({ kind: "elapsed" });
        return false;
      }
      setTick({ kind: "counting", text: formatRemaining(msLeft) });
      return true;
    }

    const stillCounting = update();
    if (!stillCounting) return;

    const id = window.setInterval(() => {
      if (!update()) window.clearInterval(id);
    }, 1000);

    return () => window.clearInterval(id);
  }, [releaseAt]);

  const wrapperStyle: CSSProperties = {
    position: "absolute",
    left: "-24px",
    bottom: "32px",
    background: "var(--surface-inverse)",
    color: "var(--text-on-dark)",
    borderRadius: "var(--radius-md)",
    padding: "22px 26px",
    minWidth: "260px",
  };

  const eyebrowStyle: CSSProperties = {
    fontFamily: "var(--font-mono)",
    fontSize: "var(--text-mono-label)",
    letterSpacing: "var(--tracking-overline)",
    textTransform: "uppercase",
    color: "var(--text-on-dark-muted)",
    marginBottom: "12px",
  };

  const valueStyle: CSSProperties = {
    fontFamily: "var(--font-mono)",
    fontSize: "32px",
    letterSpacing: "var(--tracking-mono)",
    lineHeight: 1,
  };

  const footerStyle: CSSProperties = {
    fontSize: "var(--text-body)",
    lineHeight: "var(--leading-normal)",
    color: "var(--text-on-dark-muted)",
    marginTop: "12px",
  };

  if (tick.kind === "elapsed") {
    return (
      <div className="sre-hero-card" style={wrapperStyle}>
        <div style={eyebrowStyle}>{copy.elapsedEyebrow}</div>
        <div style={{ ...valueStyle, fontFamily: "var(--font-display)", fontSize: "var(--text-feature)" }}>
          {copy.elapsedHeadline}
        </div>
        <div style={footerStyle}>{copy.elapsedBody}</div>
      </div>
    );
  }

  return (
    <div className="sre-hero-card" style={wrapperStyle}>
      <div style={eyebrowStyle}>{copy.eyebrow}</div>
      <div style={valueStyle}>{tick.kind === "counting" ? tick.text : PLACEHOLDER}</div>
      <div style={footerStyle}>{copy.footer}</div>
    </div>
  );
}
