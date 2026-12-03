"use client";

import { useEffect } from "react";
import { trackPixel } from "@/lib/meta-pixel";

/**
 * Sends Meta's standard "Schedule" event once per booking. Calendly redirects
 * here after a booking; a reload or a second visit to the same URL must not
 * count again, so the URL is remembered for the session. Does nothing without
 * consent (`trackPixel` checks).
 */
export function TrackSchedule() {
  useEffect(() => {
    const key = `schedule-tracked:${window.location.search}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      // Storage blocked: track anyway, a double count beats none.
    }
    trackPixel("Schedule", { content_name: "Strategy call" });
  }, []);
  return null;
}
