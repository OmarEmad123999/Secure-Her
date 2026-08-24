import React from 'react';
import PropTypes from 'prop-types';
import { ArrowLeft, Bookmark, Sparkles } from 'lucide-react';
import ReelViewer from './ReelViewer';

export default function SavedClipsView({ allClips = [], savedClips = [], likedClips = [], onLike, onSave, onShare, onBack }) {
  const saved = allClips.filter((c) => savedClips.includes(c.id));

  /* ── empty state ── */
  if (saved.length === 0) {
    return (
      <div className="relative flex items-center justify-center bg-background dark:bg-slate-950 px-6" style={{ minHeight: 'calc(100vh - 4rem)' }}>
        {/* back */}
        <button
          onClick={onBack}
          className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-border dark:border-slate-700 bg-white dark:bg-slate-900 text-text-primary dark:text-slate-100 transition hover:bg-surface dark:hover:bg-slate-800 focus-ring z-10"
          aria-label="Back to all clips"
        >
          <ArrowLeft size={18} />
        </button>

        <div className="max-w-sm text-center">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
            <Bookmark size={34} className="text-primary" />
          </div>
          <h2 className="mb-2 text-2xl font-bold text-text-primary dark:text-slate-100">No saved clips yet</h2>
          <p className="mb-6 text-sm leading-relaxed text-text-secondary dark:text-slate-400">
            Tap the bookmark icon on any clip to save it here for quick access later.
          </p>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark focus-ring"
          >
            <Sparkles size={15} />
            Explore Clips
          </button>
        </div>
      </div>
    );
  }

  /* ── saved reel feed ── */
  return (
    <div className="relative">
      {/* floating header */}
      <div className="fixed inset-x-0 top-0 z-50 flex items-center gap-3 bg-black/70 px-4 py-3 backdrop-blur-lg">
        <button
          onClick={onBack}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/20 focus-ring"
          aria-label="Back to all clips"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="flex items-center gap-2 text-white">
          <Bookmark size={16} className="fill-current text-cyan-300" />
          <span className="text-sm font-semibold">
            Saved Clips
          </span>
          <span className="rounded-full bg-white/15 px-2 py-0.5 text-xs font-bold">
            {saved.length}
          </span>
        </div>
      </div>

      <ReelViewer
        clips={saved}
        likedClips={likedClips}
        savedClips={savedClips}
        onLike={onLike}
        onSave={onSave}
        onShare={onShare}
      />
    </div>
  );
}

SavedClipsView.propTypes = {
  allClips:   PropTypes.array,
  savedClips: PropTypes.array,
  likedClips: PropTypes.array,
  onLike:     PropTypes.func,
  onSave:     PropTypes.func,
  onShare:    PropTypes.func,
  onBack:     PropTypes.func,
};
