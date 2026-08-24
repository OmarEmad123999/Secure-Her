import React from 'react';
import PropTypes from 'prop-types';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import ProgressBar from './ProgressBar';
import CourseCurriculum from './CourseCurriculum';

/**
 * LessonSidebar Component
 * Sidebar for lesson view showing progress, curriculum, and navigation
 */
const LessonSidebar = ({
  courseTitle,
  modules = [],
  currentLessonId = null,
  completedLessonIds = [],
  completedLessons = 0,
  totalLessons = 0,
  onLessonSelect,
  onPrevious,
  onNext,
  onClose,
  isPrevDisabled = false,
  isNextDisabled = false,
  className = '',
  isOpen = true,
  isMobile = false,
}) => {
  if (!isOpen && isMobile) {
    return null;
  }

  return (
    <>
      {isMobile && isOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={onClose} />
      )}

      <div
        className={`${
          isMobile
            ? `fixed left-0 top-0 z-50 h-screen w-[min(100%,360px)] transform transition-transform duration-300 ${
                isOpen ? 'translate-x-0' : '-translate-x-full'
              }`
            : 'relative'
        } flex flex-col overflow-hidden bg-white dark:bg-slate-900 ${className}`}
      >
        <div className="flex items-center justify-between border-b border-border p-5 dark:border-slate-800">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-text-tertiary dark:text-slate-400">Course Navigator</p>
            <h2 className="mt-2 line-clamp-2 text-sm md:text-base font-bold text-text-primary dark:text-slate-100">
              {courseTitle || 'Course'}
            </h2>
          </div>
          {isMobile && (
            <button
              onClick={onClose}
              className="rounded-xl p-2 transition-colors hover:bg-surface-secondary dark:hover:bg-slate-800"
            >
              <X size={20} className="text-text-tertiary" />
            </button>
          )}
        </div>

        <div className="flex-shrink-0 border-b border-border bg-surface-secondary/50 p-5 dark:border-slate-800 dark:bg-slate-900/80">
          <ProgressBar completed={completedLessons} total={totalLessons} size="sm" />
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-5">
          <CourseCurriculum
            modules={modules}
            currentLessonId={currentLessonId}
            completedLessonIds={completedLessonIds}
            onLessonSelect={onLessonSelect}
          />
        </div>

        <div className="flex-shrink-0 space-y-2 border-t border-border bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex gap-2">
            <button
              onClick={onPrevious}
              disabled={isPrevDisabled}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold transition-all ${
                isPrevDisabled
                  ? 'cursor-not-allowed bg-surface-secondary text-text-tertiary opacity-50 dark:bg-slate-800 dark:text-slate-500'
                  : 'bg-surface-secondary text-text-primary hover:bg-border dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <ChevronLeft size={18} />
              <span className="hidden sm:inline">Previous</span>
            </button>

            <button
              onClick={onNext}
              disabled={isNextDisabled}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold transition-all ${
                isNextDisabled
                  ? 'cursor-not-allowed bg-surface-secondary text-text-tertiary opacity-50'
                  : 'bg-primary text-white hover:bg-primary-dark'
              }`}
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

LessonSidebar.propTypes = {
  courseTitle: PropTypes.string,
  modules: PropTypes.arrayOf(PropTypes.object),
  currentLessonId: PropTypes.string,
  completedLessonIds: PropTypes.arrayOf(PropTypes.string),
  completedLessons: PropTypes.number,
  totalLessons: PropTypes.number,
  onLessonSelect: PropTypes.func,
  onPrevious: PropTypes.func,
  onNext: PropTypes.func,
  onClose: PropTypes.func,
  isPrevDisabled: PropTypes.bool,
  isNextDisabled: PropTypes.bool,
  className: PropTypes.string,
  isOpen: PropTypes.bool,
  isMobile: PropTypes.bool,
};

export default LessonSidebar;
