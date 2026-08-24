import React, { useState, useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import { MessageCircle, Send, X } from 'lucide-react';

function relativeTime(ts) {
  const diff = Date.now() - new Date(ts).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1)  return 'just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

export default function CommentsDrawer({ isOpen, clipTitle = '', comments = [], onClose, onAdd }) {
  const [text,    setText]    = useState('');
  const [posting, setPosting] = useState(false);
  const inputRef  = useRef(null);
  const listRef   = useRef(null);

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 120);
    else        setText('');
  }, [isOpen]);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [comments.length]);

  const submit = async (e) => {
    e.preventDefault();
    const val = text.trim();
    if (!val || posting) return;
    setPosting(true);
    try { await Promise.resolve(onAdd?.(val)); setText(''); }
    finally { setPosting(false); }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer panel
          — mobile: slides up from bottom
          — sm+:    slides in from right as a side panel  */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Comments"
        className={`fixed z-50 flex flex-col bg-white dark:bg-slate-900 shadow-2xl transition-transform duration-300
          /* mobile bottom sheet */
          inset-x-0 bottom-0 rounded-t-3xl max-h-[78vh]
          /* sm+ side drawer */
          sm:inset-y-0 sm:right-0 sm:left-auto sm:bottom-auto sm:w-96 sm:max-h-none sm:rounded-none sm:rounded-l-3xl
          ${isOpen
            ? 'translate-y-0 sm:translate-y-0 sm:translate-x-0'
            : 'translate-y-full sm:translate-y-0 sm:translate-x-full'
          }`}
      >
        {/* header */}
        <div className="flex items-start justify-between gap-3 border-b border-border px-5 py-4 dark:border-slate-800">
          <div className="min-w-0">
            <h3 className="font-semibold text-text-primary dark:text-slate-100">Comments</h3>
            {clipTitle && (
              <p className="mt-0.5 truncate text-xs text-text-secondary dark:text-slate-400">{clipTitle}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-text-secondary hover:bg-surface-secondary dark:text-slate-400 dark:hover:bg-slate-800 transition-colors focus-ring"
            aria-label="Close comments"
          >
            <X size={18} />
          </button>
        </div>

        {/* comment list */}
        <div ref={listRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {comments.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-secondary dark:bg-slate-800">
                <MessageCircle size={22} className="text-text-tertiary dark:text-slate-500" />
              </div>
              <p className="text-sm font-medium text-text-secondary dark:text-slate-400">No comments yet</p>
              <p className="text-xs text-text-tertiary dark:text-slate-500">Be the first to share your thoughts</p>
            </div>
          ) : (
            comments.map((c) => (
              <div key={c.id} className="flex gap-3">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold select-none">
                  {String(c.username ?? 'U').charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-sm font-semibold text-text-primary dark:text-slate-100">{c.username ?? 'Anonymous'}</span>
                    <span className="text-[10px] text-text-tertiary dark:text-slate-500">{relativeTime(c.timestamp)}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-text-secondary dark:text-slate-300">{c.text}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* input */}
        <form
          onSubmit={submit}
          className="border-t border-border px-4 py-3 dark:border-slate-800"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold select-none">
              U
            </div>
            <input
              ref={inputRef}
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Add a comment…"
              maxLength={280}
              disabled={posting}
              className="flex-1 rounded-full border border-border dark:border-slate-700 bg-surface dark:bg-slate-800 px-4 py-2 text-sm text-text-primary dark:text-slate-100 outline-none transition placeholder:text-text-tertiary dark:placeholder:text-slate-500 focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={!text.trim() || posting}
              className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-primary text-white transition hover:bg-primary-dark disabled:opacity-40 disabled:cursor-not-allowed focus-ring"
              aria-label="Post comment"
            >
              <Send size={15} />
            </button>
          </div>
          <p className="mt-1.5 text-right text-[10px] text-text-tertiary dark:text-slate-500">{text.length}/280</p>
        </form>
      </div>
    </>
  );
}

CommentsDrawer.propTypes = {
  isOpen:    PropTypes.bool,
  clipTitle: PropTypes.string,
  comments:  PropTypes.arrayOf(PropTypes.shape({
    id:        PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    username:  PropTypes.string,
    text:      PropTypes.string.isRequired,
    timestamp: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  })),
  onClose: PropTypes.func,
  onAdd:   PropTypes.func,
};
