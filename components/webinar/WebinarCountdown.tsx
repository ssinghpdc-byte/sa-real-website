"use client";

import { useEffect, useState } from "react";
import type { WebinarContent } from "@/content/webinar";

/**
 * Days / hours / minutes / seconds until the webinar, as four tiles.
 *
 * Hydration-safe the same way as `components/deal/Countdown`: the first
 * render (server and client) shows "--" placeholders, and the clock is only
 * read inside the effect. Once the start has passed it says "live" for the
 * webinar's duration, then "over".
 */
type Tick = { kind: "pending" } | { kind: "counting"; parts: [number, number, number, number] } | { kind: "live" } | { kind: "over" };

export function WebinarCountdown({
  startsAt,
  endsAt,
  t,
  label,
  tone = "light",
}: {
  startsAt: string;
  endsAt: string;
  t: WebinarContent["countdown"];
  label: string;
  tone?: "light" | "dark";
}) {
  const [tick, setTick] = useState<Tick>({ kind: "pending" });

  useEffect(() => {
    const start = new Date(startsAt).getTime();
    const end = new Date(endsAt).getTime();
    function update() {
      const now = Date.now();
      if (now >= end) return setTick({ kind: "over" });
      if (now >= start) return setTick({ kind: "live" });
      const s = Math.floor((start - now) / 1000);
      setTick({ kind: "counting", parts: [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60] });
    }
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [startsAt, endsAt]);

  const className = tone === "dark" ? "wb-count wb-count--dark" : "wb-count";

  if (tick.kind === "live" || tick.kind === "over") {
    return (
      <div className={className}>
        <p className="wb-count__state">
          {tick.kind === "live" ? <span className="lp-badge__dot" aria-hidden="true" /> : null}
          {tick.kind === "live" ? t.live : t.over}
        </p>
      </div>
    );
  }

  const units = [t.days, t.hours, t.minutes, t.seconds];
  return (
    <div className={className}>
      <p className="wb-count__label">{label}</p>
      {/* The ticking digits are noise for a screen reader; the date is stated in text nearby. */}
      <div className="wb-count__tiles" aria-hidden="true">
        {units.map((unit, i) => (
          <div key={unit} className="wb-count__tile">
            <strong>{tick.kind === "counting" ? String(tick.parts[i]).padStart(2, "0") : "--"}</strong>
            <span>{unit}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
