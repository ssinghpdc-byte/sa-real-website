"use client";

import { useRef, useState } from "react";

/**
 * Sandeep's video, playing as soon as the thank-you page opens. Browsers only
 * allow autoplay while muted, so it starts muted (its subtitles are burned in)
 * with a large "sound on" button over it; one click unmutes and restarts it
 * from the beginning, so nobody misses the opening.
 */
export function ThanksVideo({ src, poster, label, unmuteLabel }: { src: string; poster: string; label: string; unmuteLabel: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  function unmute() {
    const v = ref.current;
    if (!v) return;
    v.muted = false;
    v.currentTime = 0;
    void v.play();
    setMuted(false);
  }

  return (
    <div className="lp-thanks__video">
      <video
        ref={ref}
        src={src}
        poster={poster}
        aria-label={label}
        autoPlay
        muted={muted}
        playsInline
        controls
        preload="auto"
        // Keeps React's `muted` and the element in step when the visitor
        // uses the player's own volume control instead of the button.
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
      />
      {muted ? (
        <button type="button" className="lp-thanks__unmute" onClick={unmute}>
          <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11 5 6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
          </svg>
          {unmuteLabel}
        </button>
      ) : null}
    </div>
  );
}
