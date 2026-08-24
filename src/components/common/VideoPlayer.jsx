import React, { useState } from 'react';

/*
 * VideoPlayer
 *
 * IMPORTANT — overflow-hidden on the iframe parent:
 * ─────────────────────────────────────────────────
 * The outer wrapper intentionally does NOT use `overflow-hidden` when
 * the iframe is active.
 *
 * `overflow-hidden` + `border-radius` on an iframe parent creates a
 * composited clipping layer on mobile browsers (iOS Safari, Android Chrome).
 * This prevents the YouTube player from:
 *   • Entering native fullscreen (requestFullscreen is blocked)
 *   • Displaying settings / share popup menus
 *   • Receiving touch events correctly at the iframe edges
 *
 * Solution:
 *   - Thumbnail state:  `overflow-hidden` stays (needed to clip the
 *                        thumbnail image to the border-radius correctly).
 *   - Active iframe:    `overflow-hidden` is removed from the wrapper.
 *                        Rounded corners are applied directly to the iframe
 *                        element instead, which does not create a clipping
 *                        context that blocks fullscreen or touch events.
 */
export default function VideoPlayer({ videoId, title, className = '', autoPlay = false }) {
  const [playing, setPlaying] = useState(false);
  const thumbnail = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

  /* ── autoPlay variant (used when the caller wants immediate playback) ── */
  if (autoPlay) {
    return (
      /*
       * No overflow-hidden here — the iframe must be able to enter fullscreen
       * and display its own popup menus on mobile without being clipped.
       */
      <div className={`relative rounded-[1.25rem] shadow-md ${className}`}>
        <div className="w-full aspect-video bg-black rounded-[1.25rem]">
          <iframe
            key={videoId}
            title={title}
            className="w-full h-full rounded-[1.25rem]"
            src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1&autoplay=1`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
            allowFullScreen
          />
        </div>
      </div>
    );
  }

  /* ── thumbnail → playing transition ── */
  return (
    <div className={`relative shadow-md ${playing ? '' : 'overflow-hidden'} rounded-[1.25rem] ${className}`}>

      {/* Thumbnail + play button — shown only before playback starts */}
      {!playing && (
        <div className="relative">
          <img src={thumbnail} alt={title} className="block h-auto w-full" />
          <button
            onClick={() => setPlaying(true)}
            className="absolute inset-0 m-auto grid h-16 w-16 place-items-center rounded-full bg-white/90 text-primary transform transition-transform hover:scale-105"
            aria-label="Play video"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 5v14l11-7L8 5z" fill="currentColor" />
            </svg>
          </button>
        </div>
      )}

      {/*
       * Active iframe — no overflow clipping on parent.
       * border-radius applied directly to the iframe so the corners are
       * still rounded visually without creating a composited clip layer
       * that would block fullscreen and touch events on mobile.
       */}
      {playing && (
        <div className="w-full aspect-video bg-black rounded-[1.25rem]">
          <iframe
            key={videoId}
            title={title}
            className="w-full h-full rounded-[1.25rem]"
            src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1&autoplay=1`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
            allowFullScreen
          />
        </div>
      )}
    </div>
  );
}
