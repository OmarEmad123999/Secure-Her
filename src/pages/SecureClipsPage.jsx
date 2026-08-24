import React, { useMemo, useState, useEffect, useCallback } from 'react';
import { Bookmark, Search, Sparkles } from 'lucide-react';
import ReelViewer from '../components/reels/ReelViewer';
import SavedClipsView from '../components/reels/SavedClipsView';

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const CLIPS_DATA = [
  {
    id: 1,
    title: 'How to check if a link is safe',
    category: 'Anti-Phishing',
    url: 'https://www.youtube.com/embed/WWFCHBmRM80?rel=0&modestbranding=1',
    duration: '0:28',
    creator: 'NordVPN',
    description: 'Quick guide to analyzing suspicious URLs before clicking.',
  },
  {
    id: 2,
    title: '5 Essential Social Media Privacy Settings',
    category: 'Social Media',
    url: 'https://www.youtube.com/embed/9hb4OrBz66E?rel=0&modestbranding=1',
    duration: '1:00',
    creator: 'Tech Safety',
    description: 'Lock down your profiles and keep unwanted viewers out.',
  },
  {
    id: 3,
    title: 'What To Do If Someone Threatens You Online',
    category: 'Online Safety',
    url: 'https://www.youtube.com/embed/dCnSKk6Brk0?rel=0&modestbranding=1',
    duration: '0:54',
    creator: 'Shawn Ryan / Chris Williamson',
    description: 'How to safely de-escalate and exit dangerous online threats.',
  },
  {
    id: 4,
    title: 'Phone Tracking & Listening Settings to Turn OFF',
    category: 'Privacy & Data',
    url: 'https://www.youtube.com/embed/Tw1wX9sbstw?rel=0&modestbranding=1',
    duration: '4:53',
    creator: 'Trevor Nace',
    description: 'Step-by-step navigation to turn off ad privacy & listening diagnostics.',
  },
  {
    id: 5,
    title: 'Creating Strong & Unhackable Passwords',
    category: 'Account Security',
    url: 'https://www.youtube.com/embed/Oy5mBHu4GH0?rel=0&modestbranding=1',
    duration: '0:45',
    creator: 'Cyber Shield',
    description: 'Easy rules to build credentials that withstand brute-force attacks.',
  },
  {
    id: 6,
    title: '2-Factor Authentication Explained',
    category: 'Account Security',
    url: 'https://www.youtube.com/embed/mYi1TL4PIJE?rel=0&modestbranding=1',
    duration: '0:50',
    creator: 'Security First',
    description: 'Why 2FA is your strongest line of defense.',
  },
  {
    id: 7,
    title: 'Five Ways To Identify A Fake Profile',
    category: 'Catfishing',
    url: 'https://www.youtube.com/embed/NjQAH69BUT8?rel=0&modestbranding=1',
    duration: '0:54',
    creator: 'Catfished',
    description: 'Spot low-res photos, lack of history, and suspicious links.',
  },
  {
    id: 8,
    title: 'The Dangers of Public Wi-Fi & How to Stay Safe',
    category: 'Network Security',
    url: 'https://www.youtube.com/embed/ZtzLEWJ9tN4?rel=0&modestbranding=1',
    duration: '0:58',
    creator: 'Tech Safety',
    description: 'Learn why using public Wi-Fi without protection puts your passwords and personal data at risk.',
  },
];

const BASE_LIKES    = { 1: 128, 2: 214, 3: 176, 4: 97, 5: 189, 6: 165, 7: 143, 8: 156 };
const ALL_CATEGORIES = ['All', ...Array.from(new Set(CLIPS_DATA.map((c) => c.category)))];

const LS = {
  get: (key, fallback) => {
    try   { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  },
  set: (key, val) => {
    try   { localStorage.setItem(key, JSON.stringify(val)); }
    catch { /* ignore quota errors */ }
  },
};

/* ─────────────────────────────────────────────
   PAGE
───────────────────────────────────────────── */
export function SecureClipsPage() {
  const [view,           setView]         = useState('browse');
  const [searchQuery,    setSearchQuery]  = useState('');
  const [activeCategory, setCategory]     = useState('All');
  const [likedClips,     setLikedClips]   = useState(() => LS.get('sc-liked', []));
  const [savedClips,     setSavedClips]   = useState(() => LS.get('sc-saved', []));
  const [likeCounts,     setLikeCounts]   = useState(() => ({ ...BASE_LIKES, ...LS.get('sc-like-counts', {}) }));
  const [showControls,   setShowControls] = useState(true);

  /*
   * Auto-hide the controls overlay after 3 s of idle.
   * Resets on any touch or mouse move.
   * Only active in browse mode — saved mode always shows its own header.
   */
  useEffect(() => {
    if (view !== 'browse') { setShowControls(true); return; }
    let timeout = setTimeout(() => setShowControls(false), 3000);
    const show = () => {
      setShowControls(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setShowControls(false), 3000);
    };
    window.addEventListener('mousemove', show);
    window.addEventListener('touchstart', show, { passive: true });
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('mousemove', show);
      window.removeEventListener('touchstart', show);
    };
  }, [view]);

  /* ── interactions ── */
  const handleLike = useCallback((clipId) => {
    setLikedClips((prev) => {
      const liked = prev.includes(clipId);
      const next  = liked ? prev.filter((id) => id !== clipId) : [...prev, clipId];
      LS.set('sc-liked', next);
      setLikeCounts((counts) => {
        const updated = {
          ...counts,
          [clipId]: (counts[clipId] ?? BASE_LIKES[clipId] ?? 0) + (liked ? -1 : 1),
        };
        LS.set('sc-like-counts', updated);
        return updated;
      });
      return next;
    });
  }, []);

  const handleSave = useCallback((clipId) => {
    setSavedClips((prev) => {
      const next = prev.includes(clipId)
        ? prev.filter((id) => id !== clipId)
        : [...prev, clipId];
      LS.set('sc-saved', next);
      return next;
    });
  }, []);

  const handleShare = useCallback((clipId) => {
    const clip = CLIPS_DATA.find((c) => c.id === clipId);
    if (!clip) return;
    const url = `${window.location.origin}/secure-clips`;
    if (navigator.share) {
      navigator.share({ title: clip.title, text: clip.description, url }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(url).catch(() => {});
    }
  }, []);

  /* ── filtering ── */
  const filteredClips = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CLIPS_DATA.filter((c) => {
      const matchCat    = activeCategory === 'All' || c.category === activeCategory;
      const matchSearch = !q || `${c.title} ${c.category} ${c.creator} ${c.description}`.toLowerCase().includes(q);
      return matchCat && matchSearch;
    }).map((c) => ({ ...c, likeCount: likeCounts[c.id] ?? BASE_LIKES[c.id] ?? 0 }));
  }, [activeCategory, searchQuery, likeCounts]);

  /* ── saved view ── */
  if (view === 'saved') {
    return (
      <SavedClipsView
        allClips={CLIPS_DATA.map((c) => ({ ...c, likeCount: likeCounts[c.id] ?? BASE_LIKES[c.id] ?? 0 }))}
        savedClips={savedClips}
        likedClips={likedClips}
        onLike={handleLike}
        onSave={handleSave}
        onShare={handleShare}
        onBack={() => setView('browse')}
      />
    );
  }

  /* ── browse view ── */
  return (
    /*
     * Outer wrapper.
     * Mobile/tablet: height matches the fixed ReelViewer so the page
     * itself doesn't grow and create body scroll.
     * Desktop: minHeight keeps the empty-state layout correct.
     */
    <div
      className="relative overflow-hidden bg-black dark:bg-slate-950 lg:overflow-hidden"
      style={{ minHeight: 'calc(100dvh - 4rem)' }}
    >

      {/*
       * FLOATING CONTROLS BAR
       * ─────────────────────────────────────────────────────────────
       * This bar sits at absolute top-0 of the content area (which
       * itself starts below the 4rem AppLayout sticky header).
       * z-40 keeps it below AppLayout header (z-50).
       *
       * MOBILE  (< lg):
       *   Shows only: branding pill + All/Saved tabs.
       *   The category filter is handled by the compact Topics picker
       *   embedded in the top-right of each ReelCard (lg:hidden).
       *   The search field is hidden on mobile to maximise video space.
       *   This keeps the controls bar to a single compact row.
       *
       * DESKTOP (lg+):
       *   Shows: branding + tabs + search field + full category pills.
       *   Identical to the previous full-featured bar.
       * ─────────────────────────────────────────────────────────────
       */}
      <div
        aria-hidden={!showControls}
        className={`absolute inset-x-0 top-0 z-40 transition-all duration-500 ${
          showControls
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : '-translate-y-2 opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="px-4 py-2.5 lg:container-base lg:px-8 lg:py-3">

            {/* ── Single row: branding + All/Saved tabs ── always visible ── */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                  <Sparkles size={11} aria-hidden="true" />
                  <span>Clips</span>
                </div>
                {/* Subtitle — only on sm+ to avoid narrow phone overflow */}
                <p className="hidden sm:block text-sm font-semibold text-text-primary dark:text-slate-100 leading-none truncate">
                  Quick safety tips in under 60 seconds
                </p>
              </div>

              {/* All / Saved tabs */}
              <div className="flex shrink-0 items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 p-1">
                <button
                  type="button"
                  onClick={() => setView('browse')}
                  className="rounded-full px-3 py-1.5 text-xs font-semibold transition-all bg-white dark:bg-slate-700 text-text-primary dark:text-slate-100 shadow-sm"
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() => setView('saved')}
                  className="flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-all text-text-secondary hover:text-text-primary dark:text-slate-400 dark:hover:text-slate-100"
                >
                  <Bookmark size={12} aria-hidden="true" />
                  Saved
                  {savedClips.length > 0 && (
                    <span className="inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                      {savedClips.length}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/*
             * DESKTOP-ONLY second row: search + full category pills.
             * Hidden on mobile via `hidden lg:flex` — mobile uses the
             * in-video Topics picker instead.
             */}
            <div className="mt-2.5 hidden lg:flex items-center gap-3">
              {/* Search */}
              <div className="relative w-60 shrink-0">
                <Search
                  size={14}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary dark:text-slate-500"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search clips or topics…"
                  aria-label="Search clips or topics"
                  className="w-full rounded-full border border-border dark:border-slate-700 bg-white dark:bg-slate-800 py-2 pl-8 pr-4 text-sm text-text-primary dark:text-slate-100 outline-none transition placeholder:text-text-tertiary dark:placeholder:text-slate-500 focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              {/* Category pills */}
              <div className="flex gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {ALL_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                      cat === activeCategory
                        ? 'border-primary bg-primary text-white'
                        : 'border-border bg-white text-text-secondary hover:border-primary/50 hover:bg-primary/5 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ── Reel feed ── */}
      {filteredClips.length > 0 ? (
        <ReelViewer
          clips={filteredClips}
          likedClips={likedClips}
          savedClips={savedClips}
          onLike={handleLike}
          onSave={handleSave}
          onShare={handleShare}
          activeCategory={activeCategory}
          allCategories={ALL_CATEGORIES}
          onCategoryChange={setCategory}
        />
      ) : (
        /* Empty state */
        <div
          className="flex items-center justify-center px-6"
          style={{ minHeight: 'calc(100dvh - 4rem)' }}
        >
          <div className="max-w-sm text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-white">
              <Search size={28} aria-hidden="true" />
            </div>
            <h2 className="mb-2 text-xl font-bold text-white">No clips found</h2>
            <p className="mb-6 text-sm text-white/60">
              {searchQuery
                ? `Nothing matched "${searchQuery}".`
                : `No clips in "${activeCategory}".`}
            </p>
            <button
              type="button"
              onClick={() => { setSearchQuery(''); setCategory('All'); }}
              className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark focus-ring"
            >
              Show All Clips
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default SecureClipsPage;
