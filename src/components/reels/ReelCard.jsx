import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { ChevronDown, PlayCircle, UserRound, Volume2, VolumeX } from 'lucide-react';
import ReelActions from './ReelActions';

const CATEGORY_COLORS = {
  'Anti-Phishing':    'bg-cyan-500/90    text-white border-cyan-300/30',
  'Social Media':     'bg-fuchsia-500/90  text-white border-fuchsia-300/30',
  'Online Safety':    'bg-violet-500/90   text-white border-violet-300/30',
  'Privacy & Data':   'bg-sky-500/90      text-white border-sky-300/30',
  'Account Security': 'bg-emerald-500/90  text-white border-emerald-300/30',
  'Catfishing':       'bg-amber-500/90    text-white border-amber-300/30',
  'Network Security': 'bg-teal-500/90     text-white border-teal-300/30',
};

/*
 * sendYTCommand
 * ─────────────────────────────────────────────────────────────────
 * Sends a postMessage command to the YouTube IFrame Player API.
 * This controls the player WITHOUT changing the iframe src attribute,
 * so the video never reloads and playback position is fully preserved.
 *
 * Requires `enablejsapi=1` in the iframe src (already in iframeSrc below).
 *
 * YouTube's embedded player listens for this exact JSON format:
 *   { event: 'command', func: '<functionName>', args: '' }
 *
 * Supported functions used here: 'mute', 'unMute'
 * Docs: https://developers.google.com/youtube/iframe_api_reference
 */
function sendYTCommand(iframeEl, func) {
  if (!iframeEl) return;
  try {
    iframeEl.contentWindow?.postMessage(
      JSON.stringify({ event: 'command', func, args: '' }),
      'https://www.youtube.com'
    );
  } catch {
    /* Cross-origin postMessage failures are silently swallowed. */
  }
}

export default function ReelCard({
  clip,
  isActive     = false,
  isLiked      = false,
  isSaved      = false,
  commentCount = 0,
  onLike,
  onSave,
  onComment,
  onShare,
  onDoubleTap,
  activeCategory,
  allCategories,
  onCategoryChange,
}) {
  const [muted,       setMuted]       = useState(false);
  const [showCatMenu, setShowCatMenu] = useState(false);
  const tapRef    = useRef(null);
  const iframeRef = useRef(null);

  /* double-tap like detection */
  const handleTap = () => {
    if (tapRef.current) {
      clearTimeout(tapRef.current);
      tapRef.current = null;
      onDoubleTap?.(clip.id);
    } else {
      tapRef.current = setTimeout(() => { tapRef.current = null; }, 280);
    }
  };

  /*
   * MUTE / UNMUTE via postMessage — NOT via src change
   * ─────────────────────────────────────────────────────────────────
   * When `muted` flips, we send a mute/unMute command to the already-
   * loaded iframe player.  The iframe src is unchanged, so the browser
   * never navigates the iframe to a new URL, and playback position is
   * fully preserved.
   *
   * On the initial render (muted=false) this sends an unMute command.
   * If the player is not yet ready, YouTube silently ignores it — this
   * is safe and expected.
   */
  useEffect(() => {
    sendYTCommand(iframeRef.current, muted ? 'mute' : 'unMute');
  }, [muted]);

  const catColor = CATEGORY_COLORS[clip.category] ?? 'bg-primary/90 text-white border-primary/30';

  /*
   * iframeSrc
   * ─────────────────────────────────────────────────────────────────
   * IMPORTANT: `&mute=` is intentionally ABSENT from this string.
   *
   * Previously the src included `&mute=${muted ? 1 : 0}`, which meant
   * every mute toggle changed the src → browser reloaded the iframe →
   * video restarted from 00:00.
   *
   * Now the src only encodes:
   *   - enablejsapi=1   → activates the IFrame Player API so postMessage works
   *   - autoplay        → controlled by isActive (unchanged)
   *
   * The `key` prop is `${clip.id}-${isActive}` — it does NOT include
   * `muted`, so React never remounts the iframe on a mute toggle.
   * Audio state is controlled exclusively via postMessage after load.
   */
  const iframeSrc = `${clip.url}&enablejsapi=1&autoplay=${isActive ? 1 : 0}`;

  return (
    /*
     * LAYOUT
     * Mobile/tablet (<lg): outer = full snap-slot, inner = absolute inset-0.
     * Desktop (lg+):       outer = flex centering, inner = 9:16 card.
     */
    <div
      className="relative h-full w-full lg:flex lg:items-center lg:justify-center"
      onClick={handleTap}
    >
      <div className="absolute inset-0 overflow-hidden bg-black lg:static lg:inset-auto lg:h-[92vh] lg:w-[calc(92vh*9/16)] lg:max-w-full lg:rounded-2xl lg:shadow-2xl">

        {/* iframe — src is stable; mute is controlled via postMessage, not src params */}
        <iframe
          ref={iframeRef}
          key={`${clip.id}-${isActive}`}
          src={iframeSrc}
          title={clip.title}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />

        {/* gradient scrim — bottom 55% for text readability */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/88 via-black/45 to-transparent" />

        {/* ── TOP-LEFT: category badge ── */}
        <div className="absolute left-3 top-3 z-10 max-w-[55%]">
          <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-bold backdrop-blur-md leading-none ${catColor}`}>
            <span className="truncate">{clip.category}</span>
          </span>
        </div>

        {/* ── TOP-RIGHT: compact Topics picker (mobile/tablet only, lg:hidden) ── */}
        {allCategories && onCategoryChange && (
          <div className="absolute right-3 top-3 z-10 lg:hidden">
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setShowCatMenu((v) => !v); }}
              className="flex items-center gap-1 rounded-full bg-black/50 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-black/70 focus-ring"
              aria-label="Filter by topic"
              aria-expanded={showCatMenu}
            >
              <span className="max-w-[80px] truncate">
                {activeCategory === 'All' ? 'Topics' : activeCategory}
              </span>
              <ChevronDown
                size={12}
                className={`shrink-0 transition-transform ${showCatMenu ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {/* Topics dropdown */}
            {showCatMenu && (
              <div
                className="absolute right-0 top-full mt-1.5 w-48 overflow-hidden rounded-2xl border border-white/20 bg-slate-950/95 shadow-2xl backdrop-blur-xl"
                onClick={(e) => e.stopPropagation()}
              >
                {allCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onCategoryChange(cat);
                      setShowCatMenu(false);
                    }}
                    className={`w-full px-4 py-3 text-left text-sm font-medium transition-colors hover:bg-white/10 ${
                      cat === activeCategory
                        ? 'font-semibold text-primary-light'
                        : 'text-white/80'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── BOTTOM-LEFT: title + metadata ── */}
        <div
          className="absolute left-3 right-[68px] z-10"
          style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 56px)' }}
        >
          <h2 className="mb-1 text-sm font-bold leading-snug text-white drop-shadow-lg line-clamp-2 sm:text-base">
            {clip.title}
          </h2>

          <div className="mb-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-white/80">
            <span className="inline-flex min-w-0 items-center gap-1">
              <UserRound size={11} className="shrink-0" aria-hidden="true" />
              <span className="max-w-[120px] truncate sm:max-w-[180px]">{clip.creator}</span>
            </span>
            <span className="opacity-40" aria-hidden="true">·</span>
            <span className="inline-flex shrink-0 items-center gap-1">
              <PlayCircle size={11} className="shrink-0 text-cyan-300" aria-hidden="true" />
              <span>{clip.duration}</span>
            </span>
          </div>

          <p className="line-clamp-2 text-xs leading-relaxed text-white/65">
            {clip.description}
          </p>
        </div>

        {/* ── BOTTOM-RIGHT: mute button + action bar ── */}
        <div
          className="absolute right-2 z-10 flex flex-col items-center gap-2 sm:right-3 sm:gap-3"
          style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 48px)' }}
        >
          {/* Mute / unmute — toggles audio via postMessage, does NOT change src */}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setMuted((m) => !m); }}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-all duration-200 hover:bg-black/60 hover:scale-105 active:scale-95 focus-ring"
            aria-label={muted ? 'Unmute video' : 'Mute video'}
          >
            {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>

          {/* Like / Comment / Save / Share */}
          <ReelActions
            clipId={clip.id}
            isLiked={isLiked}
            isSaved={isSaved}
            likeCount={clip.likeCount ?? 0}
            commentCount={commentCount}
            onLike={onLike}
            onSave={onSave}
            onComment={onComment}
            onShare={onShare}
          />
        </div>

      </div>
    </div>
  );
}

ReelCard.propTypes = {
  clip:             PropTypes.object.isRequired,
  isActive:         PropTypes.bool,
  isLiked:          PropTypes.bool,
  isSaved:          PropTypes.bool,
  commentCount:     PropTypes.number,
  onLike:           PropTypes.func,
  onSave:           PropTypes.func,
  onComment:        PropTypes.func,
  onShare:          PropTypes.func,
  onDoubleTap:      PropTypes.func,
  activeCategory:   PropTypes.string,
  allCategories:    PropTypes.arrayOf(PropTypes.string),
  onCategoryChange: PropTypes.func,
};
