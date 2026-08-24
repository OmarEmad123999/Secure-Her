import React, { useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import {
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock3,
  FileText,
  HelpCircle,
  Layers3,
  PlayCircle,
} from 'lucide-react';

function getLessonIcon(lesson, isCompleted, isCurrent) {
  if (isCompleted) return CheckCircle2;
  if (lesson?.quiz?.length) return HelpCircle;
  if (lesson?.videoId || lesson?.videoUrl || lesson?.videoThumbnail) return PlayCircle;
  if (isCurrent) return PlayCircle;
  return FileText;
}

function getLessonType(lesson) {
  if (lesson?.quiz?.length) return 'Lesson + Quiz';
  if (lesson?.videoId || lesson?.videoUrl || lesson?.videoThumbnail) return 'Video Lesson';
  return 'Reading Lesson';
}

const CourseCurriculum = ({
  modules = [],
  currentLessonId = null,
  completedLessonIds = [],
  onLessonSelect,
  className = '',
}) => {
  const initialExpanded = useMemo(
    () => Object.fromEntries(modules.map((module, index) => [module.id, index === 0])),
    [modules]
  );
  const [expandedModules, setExpandedModules] = useState(initialExpanded);

  const toggleModule = (moduleId) => {
    setExpandedModules((prev) => ({
      ...prev,
      [moduleId]: !prev[moduleId],
    }));
  };

  if (!modules || modules.length === 0) {
    return (
      <div className={`rounded-2xl border border-border bg-surface p-6 text-center text-text-secondary ${className}`}>
        <p>No modules available yet.</p>
      </div>
    );
  }

  let lessonCounter = 0;

  return (
    <div className={`space-y-4 ${className}`}>
      {modules.map((module, moduleIndex) => {
        const isExpanded = expandedModules[module.id] ?? moduleIndex === 0;
        const lessonCount = module.lessons?.length || 0;
        const completedCount = module.lessons?.filter((lesson) => completedLessonIds?.includes(lesson.id)).length || 0;
        const moduleProgress = lessonCount > 0 ? Math.round((completedCount / lessonCount) * 100) : 0;

        return (
          <div
            key={module.id}
            className="overflow-hidden rounded-[1.5rem] border border-border bg-white transition-all duration-300 hover:border-primary/30 dark:border-slate-800 dark:bg-slate-900"
          >
            <button
              onClick={() => toggleModule(module.id)}
              className="flex w-full items-center justify-between gap-4 bg-surface-secondary px-5 py-4 text-left transition-colors duration-200 hover:bg-white dark:bg-slate-800 dark:hover:bg-slate-900"
              aria-expanded={isExpanded}
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary shadow-sm dark:bg-slate-800 dark:text-primary-light">
                    Module {String(moduleIndex + 1).padStart(2, '0')}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-text-tertiary">
                    <Layers3 size={13} />
                    {lessonCount} lessons
                  </span>
                </div>
                <h3 className="mt-3 text-base md:text-lg font-semibold text-text-primary dark:text-slate-100">
                  {module.title}
                </h3>
                <p className="mt-1 text-sm text-text-tertiary dark:text-slate-400">
                  {completedCount} of {lessonCount} completed
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden sm:block text-right">
                  <div className="text-sm font-bold text-primary">{moduleProgress}%</div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-text-tertiary">Complete</div>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
                  <ChevronDown
                    size={18}
                    className={`text-text-tertiary transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                  />
                </div>
              </div>
            </button>

            <div
              className={`grid transition-all duration-300 ease-out ${isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
              <div className="overflow-hidden border-t border-border bg-white dark:border-slate-800 dark:bg-slate-900">
                {module.lessons?.length ? (
                  <div className="space-y-3 p-4 md:p-5">
                    {module.lessons.map((lesson) => {
                      lessonCounter += 1;
                      const isCompleted = completedLessonIds?.includes(lesson.id);
                      const isCurrent = currentLessonId === lesson.id;
                      const LessonIcon = getLessonIcon(lesson, isCompleted, isCurrent);
                      const lessonType = getLessonType(lesson);

                      return (
                        <button
                          key={lesson.id}
                          onClick={() => onLessonSelect && onLessonSelect(lesson.id)}
                          className={`w-full rounded-2xl border p-4 text-left transition-all duration-200 ${
                            isCurrent
                              ? 'border-primary bg-primary/5 shadow-sm'
                              : 'border-border bg-surface-secondary/40 hover:-translate-y-0.5 hover:border-primary/25 hover:bg-white dark:border-slate-800 dark:bg-slate-800/70 dark:hover:bg-slate-900'
                          }`}
                        >
                          <div className="flex items-start gap-4">
                            <div
                              className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                                isCompleted
                                  ? 'bg-green-100 text-green-700'
                                  : isCurrent
                                  ? 'bg-primary/10 text-primary'
                                  : 'border border-border bg-white text-text-tertiary dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                              }`}
                            >
                              {isCompleted ? <CheckCircle2 size={20} /> : <LessonIcon size={20} />}
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                                <div className="min-w-0">
                                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-text-tertiary">
                                    Lesson {String(lessonCounter).padStart(2, '0')}
                                  </p>
                                  <span className={`mt-1 text-sm md:text-base font-semibold ${isCurrent ? 'text-primary' : 'text-text-primary dark:text-slate-100'}`}>
                                    {lesson.title}
                                  </span>
                                </div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="inline-flex items-center rounded-full border border-border bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-text-secondary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                    {lessonType}
                                  </span>
                                  {lesson.duration && (
                                    <span className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-text-secondary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                      <Clock3 size={12} />
                                      {lesson.duration}
                                    </span>
                                  )}
                                </div>
                              </div>

                              {(lesson.description || lesson.content) && (
                                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-text-secondary">
                                  {lesson.description || String(lesson.content).split('\n')[0]}
                                </p>
                              )}
                            </div>

                            {!isCompleted && !isCurrent ? (
                              <Circle size={18} className="mt-1 shrink-0 text-text-tertiary" />
                            ) : null}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-5 text-sm text-text-tertiary">No lessons in this module.</div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

CourseCurriculum.propTypes = {
  modules: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      lessons: PropTypes.arrayOf(
        PropTypes.shape({
          id: PropTypes.string.isRequired,
          title: PropTypes.string.isRequired,
          duration: PropTypes.string,
          description: PropTypes.string,
          content: PropTypes.string,
          videoId: PropTypes.string,
          videoUrl: PropTypes.string,
          videoThumbnail: PropTypes.string,
          quiz: PropTypes.array,
        })
      ),
    })
  ),
  currentLessonId: PropTypes.string,
  completedLessonIds: PropTypes.arrayOf(PropTypes.string),
  onLessonSelect: PropTypes.func,
  className: PropTypes.string,
};

export default CourseCurriculum;
