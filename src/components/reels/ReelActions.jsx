import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Bookmark, Heart, MessageCircle, Share2 } from 'lucide-react';

/*
 * ActionBtn
 * Touch target is 44×44px minimum (h-11 w-11) on all breakpoints.
 * The label below shrinks to 9px on very narrow screens to avoid clipping.
 */
function ActionBtn({ onClick, ariaLabel, active, activeClass, children, label }) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onClick?.(); }}
        className={`flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 active:scale-95 focus-ring ${
          active
            ? `${activeClass} scale-110`
            : 'border-white/20 bg-black/40 text-white hover:bg-black/60 hover:scale-105'
        }`}
        aria-label={ariaLabel}
        aria-pressed={active}
      >
        {children}
      </button>
      {label !== undefined && label !== null && (
        <span className="text-[9px] font-semibold text-white/80 drop-shadow-md select-none leading-none">
          {label}
        </span>
      )}
    </div>
  );
}

export default function ReelActions({
  clipId,
  isLiked      = false,
  isSaved      = false,
  likeCount    = 0,
  commentCount = 0,
  onLike,
  onSave,
  onComment,
  onShare,
}) {
  const [likeFlash, setLikeFlash] = useState(false);
  const [saveFlash, setSaveFlash] = useState(false);

  const handleLike = () => {
    onLike?.(clipId);
    if (!isLiked) { setLikeFlash(true); setTimeout(() => setLikeFlash(false), 500); }
  };

  const handleSave = () => {
    onSave?.(clipId);
    if (!isSaved) { setSaveFlash(true); setTimeout(() => setSaveFlash(false), 400); }
  };

  return (
    /*
     * gap-2 on mobile (tight vertical space), gap-3 on sm+.
     * No width set — the parent positions this component; it only needs
     * enough room for the 44px button + label.
     */
    <div className="flex flex-col items-center gap-2 sm:gap-3">

      {/* Like */}
      <ActionBtn
        onClick={handleLike}
        ariaLabel={isLiked ? 'Unlike this clip' : 'Like this clip'}
        active={isLiked}
        activeClass="border-pink-400/50 bg-pink-500/30 text-pink-200"
        label={likeCount > 0 ? likeCount.toLocaleString() : null}
      >
        <Heart
          size={20}
          className={`transition-all duration-200 ${isLiked ? 'fill-pink-300 text-pink-300' : ''} ${likeFlash ? 'scale-125' : ''}`}
        />
      </ActionBtn>

      {/* Comment */}
      <ActionBtn
        onClick={() => onComment?.(clipId)}
        ariaLabel="Open comments"
        active={false}
        label={commentCount > 0 ? commentCount : null}
      >
        <MessageCircle size={20} />
      </ActionBtn>

      {/* Save */}
      <ActionBtn
        onClick={handleSave}
        ariaLabel={isSaved ? 'Remove from saved' : 'Save this clip'}
        active={isSaved}
        activeClass="border-cyan-400/50 bg-cyan-500/30 text-cyan-200"
        label={isSaved ? 'Saved' : 'Save'}
      >
        <Bookmark
          size={20}
          className={`transition-all duration-200 ${isSaved ? 'fill-cyan-300 text-cyan-300' : ''} ${saveFlash ? 'scale-125' : ''}`}
        />
      </ActionBtn>

      {/* Share */}
      <ActionBtn
        onClick={() => onShare?.(clipId)}
        ariaLabel="Share this clip"
        active={false}
        label="Share"
      >
        <Share2 size={20} />
      </ActionBtn>

    </div>
  );
}

ReelActions.propTypes = {
  clipId:       PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  isLiked:      PropTypes.bool,
  isSaved:      PropTypes.bool,
  likeCount:    PropTypes.number,
  commentCount: PropTypes.number,
  onLike:       PropTypes.func,
  onSave:       PropTypes.func,
  onComment:    PropTypes.func,
  onShare:      PropTypes.func,
};
