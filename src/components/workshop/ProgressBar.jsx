import React from 'react';
import PropTypes from 'prop-types';

/**
 * ProgressBar — clean, accessible progress indicator
 * Uses bg-gradient-primary defined in index.css
 */
const ProgressBar = ({
  completed = 0,
  total = 0,
  showPercentage = true,
  showLessonCount = true,
  size = 'md',
  className = '',
  animated = true,
}) => {
  const percentage = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0;

  const barHeight = size === 'sm' ? 'h-1.5' : size === 'lg' ? 'h-4' : 'h-2.5';
  const textSize = size === 'sm' ? 'text-[11px]' : size === 'lg' ? 'text-sm' : 'text-xs';

  return (
    <div className={`w-full ${className}`}>
      {(showLessonCount || showPercentage) && (
        <div className="mb-2 flex items-center justify-between gap-2">
          {showLessonCount && (
            <span className={`font-semibold uppercase tracking-wider text-text-tertiary dark:text-slate-400 ${textSize}`}>
              Progress
            </span>
          )}
          {showPercentage && (
            <span className={`font-bold tabular-nums text-primary ${textSize}`}>
              {percentage}%
            </span>
          )}
        </div>
      )}

      <div
        className={`w-full overflow-hidden rounded-full bg-border dark:bg-slate-700/60 ${barHeight}`}
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Course progress: ${percentage}%`}
      >
        <div
          className={`h-full rounded-full bg-gradient-primary ${animated ? 'transition-[width] duration-700 ease-out' : ''}`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {showLessonCount && total > 0 && (
        <div className={`mt-2 flex items-center justify-between gap-2 ${textSize}`}>
          <span className="font-medium text-text-secondary dark:text-slate-400">
            {completed} of {total} lessons
          </span>
          {total - completed > 0 && (
            <span className="font-medium text-text-tertiary dark:text-slate-500">
              {total - completed} remaining
            </span>
          )}
        </div>
      )}
    </div>
  );
};

ProgressBar.propTypes = {
  completed: PropTypes.number,
  total: PropTypes.number,
  showPercentage: PropTypes.bool,
  showLessonCount: PropTypes.bool,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  className: PropTypes.string,
  animated: PropTypes.bool,
};

export default ProgressBar;
