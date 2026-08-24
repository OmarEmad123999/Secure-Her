import React from 'react';
import PropTypes from 'prop-types';
import { ArrowRight, BookOpen, Clock3, Layers3, ShieldCheck, Users } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import CourseThumbnail from './CourseThumbnail';

/**
 * CourseCard Component
 * Displays course information in a premium learning-platform card layout.
 */
const CourseCard = ({
  id,
  thumbnail,
  title,
  description,
  instructor,
  category,
  categoryName,
  difficulty,
  students,
  duration,
  lessonsCount,
  progress,
  isEnrolled = false,
  onEnroll,
  onContinue,
  onClick,
  className = '',
}) => {
  const handleButtonClick = (e) => {
    e.preventDefault();
    if (isEnrolled && onContinue) {
      onContinue(id);
    } else if (!isEnrolled && onEnroll) {
      onEnroll(id);
    } else if (onClick) {
      onClick();
    }
  };

  const getDifficultyVariant = (level) => {
    switch (level?.toLowerCase()) {
      case 'beginner':
        return 'success';
      case 'intermediate':
        return 'primary';
      case 'advanced':
        return 'secondary';
      default:
        return 'neutral';
    }
  };

  return (
    <Card
      className={`group flex h-full flex-col overflow-hidden border-border bg-white shadow-soft ${className}`}
      hoverable
      onClick={onClick}
    >
      <div className="relative border-b border-border dark:border-slate-800">
        <CourseThumbnail
          src={thumbnail}
          title={title}
          category={category}
          categoryLabel={categoryName}
          className="rounded-none"
          showOverlayDetails={false}
        />

        <div className="absolute left-4 top-4 flex max-w-[calc(100%-5rem)] flex-wrap items-center gap-2">
          {categoryName && (
            <Badge variant="neutral" className="border-0 bg-white/95 text-text-primary shadow-sm backdrop-blur-md">
              {categoryName}
            </Badge>
          )}
          {typeof progress === 'number' && progress > 0 && progress < 100 && (
            <Badge variant="primary" className="border-0 bg-white/95 shadow-sm backdrop-blur-md">
              In progress · {progress}%
            </Badge>
          )}
          {typeof progress === 'number' && progress === 100 && (
            <Badge variant="success" className="border-0 bg-white/95 shadow-sm backdrop-blur-md">
              Completed
            </Badge>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex-1">
          <div className="flex min-h-[2rem] flex-wrap items-center gap-2">
            {difficulty && (
              <Badge variant={getDifficultyVariant(difficulty)}>
                {difficulty}
              </Badge>
            )}
            {lessonsCount ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-secondary px-3 py-1 text-xs font-semibold text-text-secondary">
                <Layers3 size={12} />
                {lessonsCount} lessons
              </span>
            ) : null}
          </div>

          <h3 className="mt-4 min-h-[3.4rem] text-xl font-bold leading-snug text-text-primary line-clamp-2 dark:text-slate-100">
            {title}
          </h3>

          {instructor && (
            <div className="mt-3 inline-flex items-center gap-2 text-sm text-text-tertiary dark:text-slate-400">
              <BookOpen size={15} />
              <span>By {instructor}</span>
            </div>
          )}

          <p className="mt-4 min-h-[4.5rem] text-sm leading-relaxed text-text-secondary line-clamp-3 dark:text-slate-300">
            {description}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-border bg-surface-secondary px-4 py-3 dark:border-slate-800 dark:bg-slate-800/90">
            <div className="flex items-center gap-2 text-text-tertiary dark:text-slate-400">
              <Clock3 size={14} />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">Duration</span>
            </div>
            <p className="mt-1 text-sm font-semibold text-text-primary dark:text-slate-100">{duration || 'Self-paced'}</p>
          </div>
          <div className="rounded-2xl border border-border bg-surface-secondary px-4 py-3 dark:border-slate-800 dark:bg-slate-800/90">
            <div className="flex items-center gap-2 text-text-tertiary dark:text-slate-400">
              <Users size={14} />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">Learners</span>
            </div>
            <p className="mt-1 text-sm font-semibold text-text-primary dark:text-slate-100">
              {typeof students !== 'undefined' && students !== null ? students.toLocaleString?.() || students : '—'}
            </p>
          </div>
        </div>

        <div className="mt-5 flex min-h-[1.75rem] items-center text-xs font-semibold uppercase tracking-[0.16em] text-text-tertiary dark:text-slate-400">
          {typeof progress === 'number' && progress === 100 ? (
            <span className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-300">
              <ShieldCheck size={14} />
              Completed
            </span>
          ) : typeof progress === 'number' && progress > 0 ? (
            <span className="text-primary">{progress}% course progress</span>
          ) : (
            <span>Ready to start</span>
          )}
        </div>

        <Button
          variant={isEnrolled ? 'secondary' : 'primary'}
          className="mt-4 w-full group/button"
          onClick={(e) => {
            e.stopPropagation();
            handleButtonClick(e);
          }}
        >
          {typeof progress === 'number' && progress === 100 ? 'Review Course' : isEnrolled ? 'Continue Course' : 'View Course'}
          <ArrowRight size={17} className="ml-2 transition-transform duration-200 group-hover/button:translate-x-1" />
        </Button>
      </div>
    </Card>
  );
};

CourseCard.propTypes = {
  id: PropTypes.string.isRequired,
  thumbnail: PropTypes.string,
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  instructor: PropTypes.string,
  category: PropTypes.string,
  categoryName: PropTypes.string,
  difficulty: PropTypes.string,
  lessonsCount: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  progress: PropTypes.number,
  students: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  duration: PropTypes.string,
  isEnrolled: PropTypes.bool,
  onEnroll: PropTypes.func,
  onContinue: PropTypes.func,
  onClick: PropTypes.func,
  className: PropTypes.string,
};

export default CourseCard;
