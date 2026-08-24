import React, { useState, useRef, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import { ChevronUp, ChevronDown } from 'lucide-react';
import ReelCard from './ReelCard';
import CommentsDrawer from './CommentsDrawer';

const LS = {
  get: (k, fb) => { try { return JSON.parse(localStorage.getItem(k)) ?? fb; } catch { return fb; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

export default function ReelViewer({
  clips        = [],
  likedClips   = [],
  savedClips   = [],
  onLike,
  onSave,
  onShare,
  /* category props forwarded to ReelCard for the compact mobile Topics picker */
  activeCategory,
  allCategories,
  onCategoryChange,
}) {
  const [activeIndex,     setActiveIndex]     = useState(0);
  const [doubleTapClipId, setDoubleTapClipId] = useState(null);
  const [commentsOpen,    setCommentsOpen]    = useState(false);
  const [commentClipId,   setCommentClipId]   = useState(null);
  const [allComments,     setAllComments]     = useState(() => LS.get('sc-comments', {}));

  const containerRef = useRef(null);
  const isScrolling  = useRef(false);
  const scrollTimer  = useRef(null);

  /* sync scroll when nav buttons / keyboard fire */
  const scrollToIndex = useCallback((index) => {
    const container = containerRef.current;
    if (!container) return;
    isScrolling.current = true;
    container.scrollTo({ top: index * container.clientHeight, behavior: 'smooth' });
    setTimeout(() => { isScrolling.current = false; }, 600);
  }, []);

  const goNext = useCallback(() => {
    if (activeIndex < clips.length - 1) {
      const next = activeIndex + 1;
      setActiveIndex(next);
      scrollToIndex(next);
    }
  }, [activeIndex, clips.length, scrollToIndex]);

  const goPrev = useCallback(() => {
    if (activeIndex > 0) {
      const prev = activeIndex - 1;
      setActiveIndex(prev);
      scrollToIndex(prev);
    }
  }, [activeIndex, scrollToIndex]);

  /* keyboard navigation */
  useEffect(() => {
    const onKey = (e) => {
      if (commentsOpen) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); goNext(); }
      if (e.key === 'ArrowUp'   || e.key === 'PageUp'  ) { e.preventDefault(); goPrev(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev, commentsOpen]);

  /* detect scroll position to update activeIndex */
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const onScroll = () => {
      clearTimeout(scrollTimer.current);
      scrollTimer.current = setTimeout(() => {
        if (isScrolling.current) return;
        const index = Math.round(container.scrollTop / container.clientHeight);
        if (index !== activeIndex && index >= 0 && index < clips.length) {
          setActiveIndex(index);
        }
      }, 80);
    };
    container.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      container.removeEventListener('scroll', onScroll);
      clearTimeout(scrollTimer.current);
    };
  }, [activeIndex, clips.length]);

  /* double-tap like */
  const handleDoubleTap = useCallback((clipId) => {
    onLike?.(clipId);
    setDoubleTapClipId(clipId);
    setTimeout(() => setDoubleTapClipId(null), 900);
  }, [onLike]);

  /* comments */
  const openComments = useCallback((clipId) => {
    setCommentClipId(clipId);
    setCommentsOpen(true);
  }, []);

  const addComment = useCallback((clipId, text) => {
    const comment = { id: Date.now(), username: 'You', text, timestamp: Date.now() };
    setAllComments((prev) => {
      const updated = { ...prev, [clipId]: [...(prev[clipId] ?? []), comment] };
      LS.set('sc-comments', updated);
      return updated;
    });
  }, []);

  const activeCommentClip = clips.find((c) => c.id === commentClipId);

  if (!clips.length) return null;

  return (
    /*
     * HEIGHT STRATEGY
     * ─────────────────────────────────────────────────────────────
     * MOBILE / TABLET (< lg):
     *   Use position:fixed to anchor the viewer from just below the
     *   AppLayout sticky header to the bottom of the viewport.
     *   This sidesteps the flex-chain height problem where <main>
     *   has no explicit height, causing calc(100dvh - 4rem) to make
     *   the page taller than the screen and creating competing scrolls.
     *
     *   fixed + inset-x-0 + bottom-0 + top-[--header-h] means:
     *     - left edge = 0, right edge = viewport width (true edge-to-edge)
     *     - top = just below the sticky header
     *     - bottom = bottom of the viewport
     *   No max-width, no padding, no margin constraints from any ancestor.
     *
     * DESKTOP (lg+):
     *   Use relative positioning + explicit height so the viewer sits
     *   in normal document flow inside the page container.
     *   This preserves the existing desktop layout exactly.
     * ─────────────────────────────────────────────────────────────
     */
    <div
      className={[
        /* MOBILE / TABLET (< lg):
         * position:fixed + inset-x-0 + bottom-0 + top-[61px] anchors the viewer
         * directly to the viewport, bypassing the <main> flex-chain that has no
         * explicit height. True edge-to-edge width, no parent max-width applies. */
        'fixed inset-x-0 bottom-0 top-[61px] z-10 overflow-hidden',
        /* DESKTOP (lg+):
         * Normal document flow. reel-viewer-height applies calc(100dvh - 4rem)
         * via a media-query CSS class so the snap container fills correctly. */
        'lg:relative lg:inset-auto lg:top-auto lg:bottom-auto lg:w-full lg:overflow-hidden reel-viewer-height',
      ].join(' ')}
    >
      <style>{`
        @keyframes heartBurst {
          0%   { opacity: 0; transform: scale(0.4); }
          30%  { opacity: 1; transform: scale(1.2); }
          60%  { opacity: 1; transform: scale(1.0); }
          100% { opacity: 0; transform: scale(1.4); }
        }
        .reels-scroll::-webkit-scrollbar { display: none; }
      `}</style>

      {/*
       * SCROLL CONTAINER
       * Each child snap slot is exactly clientHeight tall (set via height: 100%).
       * scroll-snap-type: y mandatory snaps one clip per swipe.
       * scrollbarWidth: none hides the scrollbar on Firefox.
       */}
      <div
        ref={containerRef}
        className="reels-scroll h-full w-full overflow-y-scroll bg-black dark:bg-slate-950"
        style={{
          scrollSnapType:    'y mandatory',
          scrollbarWidth:    'none',
          msOverflowStyle:   'none',
          /* Prevent body bounce-scroll from competing on iOS */
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {clips.map((clip, idx) => (
          <div
            key={clip.id}
            className="relative w-full bg-black dark:bg-slate-950"
            style={{
              height:          '100%',
              scrollSnapAlign: 'start',
              scrollSnapStop:  'always',
            }}
          >
            <ReelCard
              clip={clip}
              isActive={idx === activeIndex}
              isLiked={likedClips.includes(clip.id)}
              isSaved={savedClips.includes(clip.id)}
              commentCount={(allComments[clip.id] ?? []).length}
              onLike={onLike}
              onSave={onSave}
              onComment={openComments}
              onShare={onShare}
              onDoubleTap={handleDoubleTap}
              activeCategory={activeCategory}
              allCategories={allCategories}
              onCategoryChange={onCategoryChange}
            />

            {/* double-tap heart burst overlay */}
            {doubleTapClipId === clip.id && (
              <div
                className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center"
                aria-hidden="true"
              >
                <span
                  className="text-7xl"
                  style={{ animation: 'heartBurst 0.85s ease forwards' }}
                >
                  ❤️
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Desktop-only prev/next nav — centred vertically, hidden on mobile/tablet */}
      <div className="pointer-events-none absolute inset-y-0 left-4 z-30 hidden lg:flex flex-col items-center justify-center gap-3">
        <button
          type="button"
          onClick={goPrev}
          disabled={activeIndex === 0}
          className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-all hover:bg-black/70 hover:scale-110 disabled:opacity-25 disabled:cursor-not-allowed focus-ring"
          aria-label="Previous clip"
        >
          <ChevronUp size={22} />
        </button>
        <button
          type="button"
          onClick={goNext}
          disabled={activeIndex === clips.length - 1}
          className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-all hover:bg-black/70 hover:scale-110 disabled:opacity-25 disabled:cursor-not-allowed focus-ring"
          aria-label="Next clip"
        >
          <ChevronDown size={22} />
        </button>
      </div>

      {/* Progress indicator — dots on all sizes, numeric counter on sm+ */}
      <div
        className="pointer-events-none absolute left-1/2 z-30 -translate-x-1/2 flex items-center gap-2"
        style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 12px)' }}
      >
        <div className="flex items-center gap-1">
          {clips.map((_, i) => (
            <span
              key={i}
              className={`block rounded-full transition-all duration-300 ${
                i === activeIndex ? 'h-1.5 w-5 bg-white' : 'h-1.5 w-1.5 bg-white/40'
              }`}
            />
          ))}
        </div>
        <span className="ml-1 hidden rounded-full bg-black/45 px-2.5 py-0.5 text-xs font-semibold text-white backdrop-blur-sm sm:inline-flex">
          {String(activeIndex + 1).padStart(2, '0')}&nbsp;/&nbsp;{String(clips.length).padStart(2, '0')}
        </span>
      </div>

      {/* Comments drawer */}
      <CommentsDrawer
        isOpen={commentsOpen}
        clipTitle={activeCommentClip?.title ?? ''}
        comments={allComments[commentClipId] ?? []}
        onClose={() => setCommentsOpen(false)}
        onAdd={(text) => addComment(commentClipId, text)}
      />
    </div>
  );
}

ReelViewer.propTypes = {
  clips:            PropTypes.array,
  likedClips:       PropTypes.array,
  savedClips:       PropTypes.array,
  onLike:           PropTypes.func,
  onSave:           PropTypes.func,
  onShare:          PropTypes.func,
  activeCategory:   PropTypes.string,
  allCategories:    PropTypes.arrayOf(PropTypes.string),
  onCategoryChange: PropTypes.func,
};
