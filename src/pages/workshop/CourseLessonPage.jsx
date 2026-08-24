import React from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Menu,
  Sparkles,
} from 'lucide-react';
import LessonSidebar from '../../components/workshop/LessonSidebar';
import LessonContent from '../../components/workshop/LessonContent';
import CourseThumbnail from '../../components/workshop/CourseThumbnail';
import {
  getCourseBySlug,
  findLesson,
  getCourseLessons,
  getNextLesson,
  getPreviousLesson,
  COURSE_CATEGORIES,
} from '../../lib/workshopData';
import {
  getCourseProgress,
  setCurrentLesson,
  setLessonCompleted,
} from '../../lib/workshopProgress';

export default function CourseLessonPage() {
  const { courseSlug, lessonId } = useParams();
  const navigate = useNavigate();
  const course = getCourseBySlug(courseSlug);
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [sessionProgress, setSessionProgress] = React.useState(
    course ? getCourseProgress(course.id) : null
  );

  const lessons = React.useMemo(() => (course ? getCourseLessons(course) : []), [course]);
  const lessonEntry = React.useMemo(
    () => (course && lessonId ? findLesson(course, lessonId) : null),
    [course, lessonId]
  );
  const module = lessonEntry?.module;
  const lesson = lessonEntry?.lesson;

  const totalLessons = lessons.length;
  const completedLessons = sessionProgress?.completedLessons?.length || 0;
  const progressPercent = totalLessons
    ? Math.min(100, Math.round((completedLessons / totalLessons) * 100))
    : 0;
  const isLessonComplete = !!(sessionProgress?.completedLessons?.includes(lessonId));
  const nextLesson = course ? getNextLesson(course, lessonId) : null;
  const previousLesson = course ? getPreviousLesson(course, lessonId) : null;
  const lessonIndex = lessons.findIndex((l) => l.id === lessonId) + 1;
  const categoryName =
    COURSE_CATEGORIES.find(
      (c) => c.slug === course?.category || c.id === course?.category
    )?.name || 'Course';

  React.useEffect(() => {
    if (course && lesson) {
      setCurrentLesson(course.id, lesson.id);
      setSessionProgress(getCourseProgress(course.id));
    }
  }, [course, lesson]);

  const handleMarkComplete = () => {
    if (!course || !lesson) return;
    setLessonCompleted(course.id, lesson.id, true);
    setSessionProgress(getCourseProgress(course.id));
  };

  /* ── 404 ── */
  if (!course || !lesson) {
    return (
      <div className="bg-[#f7f7fc] pb-20 transition-colors dark:bg-slate-950">
        <div className="container-base px-6 py-20 md:px-8">
          <div className="mx-auto max-w-md rounded-[2rem] border border-border bg-white p-10 text-center shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-3xl bg-primary/10 text-primary">
              <BookOpen size={24} />
            </div>
            <h1 className="text-2xl font-bold text-text-primary dark:text-slate-100">Lesson not found</h1>
            <p className="mt-3 text-sm text-text-secondary dark:text-slate-300">
              We couldn't load this lesson. Return to the course to pick another.
            </p>
            <button
              onClick={() => navigate(`/workshop-academy/course/${courseSlug}`)}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-primary-dark"
            >
              <ArrowLeft size={16} />
              Back to course
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f7f7fc] pb-20 transition-colors dark:bg-slate-950">
      <div className="container-base px-6 pt-8 md:px-8">
        {/* ── Top bar: breadcrumb + mobile curriculum toggle ── */}
        <div className="mb-8 flex items-start justify-between gap-4">
          <nav className="flex flex-wrap items-center gap-2 text-sm text-text-tertiary dark:text-slate-500" aria-label="Breadcrumb">
            <Link to="/workshop-academy" className="transition-colors hover:text-text-primary dark:hover:text-slate-300">
              Workshop Academy
            </Link>
            <span>/</span>
            <Link
              to={`/workshop-academy/course/${course.slug}`}
              className="transition-colors hover:text-text-primary dark:hover:text-slate-300"
            >
              {course.title}
            </Link>
            <span>/</span>
            <span className="font-semibold text-text-primary dark:text-slate-200">
              Lesson {String(lessonIndex).padStart(2, '0')}
            </span>
          </nav>

          <button
            onClick={() => setSidebarOpen(true)}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-text-primary shadow-soft transition-all duration-200 hover:border-primary/30 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 xl:hidden"
            aria-label="Open lesson navigator"
          >
            <Menu size={15} />
            Lessons
          </button>
        </div>

        <div className="grid gap-8 xl:grid-cols-[1fr_320px]">
          {/* ── Main content column ── */}
          <div className="space-y-6 min-w-0">
            {/* Lesson hero card */}
            <div className="overflow-hidden rounded-[2rem] border border-border bg-white shadow-soft transition-colors dark:border-slate-800 dark:bg-slate-900">
              <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
                {/* Info */}
                <div className="p-6 md:p-8 lg:p-10">
                  {/* Module label */}
                  <div className="inline-flex items-center gap-2 rounded-full bg-secondary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-secondary">
                    <Sparkles size={13} />
                    {module?.title}
                  </div>

                  <h1 className="mt-4 text-2xl font-bold leading-tight text-text-primary dark:text-slate-50 md:text-3xl">
                    {lesson.title}
                  </h1>

                  {lesson.description && (
                    <p className="mt-3 max-w-xl text-base leading-7 text-text-secondary dark:text-slate-300">
                      {lesson.description}
                    </p>
                  )}

                  {/* Chips */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="rounded-full border border-border bg-surface-secondary px-3 py-1.5 text-xs font-semibold text-text-secondary dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300">
                      Lesson {String(lessonIndex).padStart(2, '0')} of {totalLessons}
                    </span>
                    {lesson.duration && (
                      <span className="rounded-full border border-border bg-surface-secondary px-3 py-1.5 text-xs font-semibold text-text-secondary dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300">
                        {lesson.duration}
                      </span>
                    )}
                    <span className="rounded-full border border-border bg-surface-secondary px-3 py-1.5 text-xs font-semibold text-text-secondary dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300">
                      {course.difficulty}
                    </span>
                    {isLessonComplete && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300">
                        <CheckCircle2 size={13} />
                        Completed
                      </span>
                    )}
                  </div>

                  {/* Progress strip */}
                  <div className="mt-6 rounded-2xl border border-border bg-surface-secondary px-4 py-4 dark:border-slate-800 dark:bg-slate-800/50">
                    <div className="mb-2.5 flex items-center justify-between gap-4">
                      <p className="text-xs font-semibold text-text-secondary dark:text-slate-400">
                        Course progress — {completedLessons} of {totalLessons} lessons
                      </p>
                      <span className="text-sm font-bold tabular-nums text-primary">{progressPercent}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-border dark:bg-slate-700">
                      <div
                        className="h-full rounded-full bg-gradient-primary transition-[width] duration-700 ease-out"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Thumbnail */}
                <div className="border-t border-border lg:border-l lg:border-t-0 dark:border-slate-800">
                  <CourseThumbnail
                    src={course.thumbnail}
                    title={course.title}
                    category={course.category}
                    categoryLabel={categoryName}
                    className="h-full min-h-[240px] rounded-none"
                    aspectClassName="h-full min-h-[240px]"
                    priority
                  />
                </div>
              </div>

              {/* Lesson body */}
              <div className="border-t border-border px-6 py-8 dark:border-slate-800 md:px-8 lg:px-10">
                <LessonContent
                  lessonId={lesson.id}
                  title={lesson.title}
                  description={lesson.description || module?.title}
                  videoId={lesson.videoId}
                  videoUrl={lesson.videoUrl}
                  videoThumbnail={lesson.videoThumbnail || course.thumbnail}
                  content={lesson.content}
                  tips={lesson.tips}
                  hasQuiz={Boolean(lesson.quiz && lesson.quiz.length > 0)}
                  quizTitle={`Quiz — ${lesson.title}`}
                  onQuizStart={() =>
                    navigate(`/workshop-academy/course/${course.slug}/lesson/${lesson.id}/quiz`)
                  }
                />
              </div>

              {/* Mark complete + quiz */}
              <div className="border-t border-border bg-surface-secondary/50 px-6 py-6 dark:border-slate-800 dark:bg-slate-800/40 md:px-8 lg:px-10">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    onClick={handleMarkComplete}
                    disabled={isLessonComplete}
                    className={`flex flex-1 items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold transition-all duration-200 ${
                      isLessonComplete
                        ? 'cursor-default border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300'
                        : 'bg-primary text-white shadow-sm hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-md'
                    }`}
                  >
                    <CheckCircle2 size={17} />
                    {isLessonComplete ? 'Lesson Completed' : 'Mark as Complete'}
                  </button>
                  {lesson.quiz && lesson.quiz.length > 0 && (
                    <button
                      onClick={() =>
                        navigate(
                          `/workshop-academy/course/${course.slug}/lesson/${lesson.id}/quiz`
                        )
                      }
                      className="flex flex-1 items-center justify-center gap-2 rounded-full border border-border bg-white py-3.5 text-sm font-semibold text-text-primary shadow-soft transition-all duration-200 hover:border-primary/30 hover:shadow-md dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-slate-700"
                    >
                      Take Quiz
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* ── Lesson navigation ── */}
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                onClick={() =>
                  previousLesson &&
                  navigate(
                    `/workshop-academy/course/${course.slug}/lesson/${previousLesson.id}`
                  )
                }
                disabled={!previousLesson}
                className={`group flex items-center gap-4 rounded-2xl border px-5 py-5 text-left transition-all duration-200 ${
                  previousLesson
                    ? 'border-border bg-white hover:border-primary/30 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
                    : 'cursor-not-allowed border-border bg-surface-secondary opacity-50 dark:border-slate-800 dark:bg-slate-800/50'
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-secondary transition-colors group-hover:border-primary/30 group-hover:bg-white dark:border-slate-800 dark:bg-slate-800">
                  <ChevronLeft size={18} className="text-text-tertiary dark:text-slate-500" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-text-tertiary dark:text-slate-500">
                    Previous lesson
                  </p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-text-primary dark:text-slate-100">
                    {previousLesson?.title || 'None'}
                  </p>
                </div>
              </button>

              <button
                onClick={() => {
                  if (nextLesson) {
                    navigate(
                      `/workshop-academy/course/${course.slug}/lesson/${nextLesson.id}`
                    );
                  } else {
                    navigate(`/workshop-academy/course/${course.slug}/completion`);
                  }
                }}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-primary bg-primary px-5 py-5 text-left text-white transition-all duration-200 hover:bg-primary-dark hover:shadow-soft"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/70">
                    {nextLesson ? 'Next lesson' : 'Finish course'}
                  </p>
                  <p className="mt-0.5 truncate text-sm font-bold text-white">
                    {nextLesson?.title || 'Go to completion'}
                  </p>
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                  <ChevronRight size={18} />
                </div>
              </button>
            </div>
          </div>

          {/* ── Desktop sidebar ── */}
          <div className="hidden xl:block">
            <LessonSidebar
              className="sticky top-24 rounded-[2rem] border border-border bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900"
              courseTitle={course.title}
              modules={course.modules}
              currentLessonId={lesson.id}
              completedLessonIds={sessionProgress?.completedLessons || []}
              completedLessons={completedLessons}
              totalLessons={totalLessons}
              onLessonSelect={(id) =>
                navigate(`/workshop-academy/course/${course.slug}/lesson/${id}`)
              }
              onPrevious={() =>
                previousLesson &&
                navigate(
                  `/workshop-academy/course/${course.slug}/lesson/${previousLesson.id}`
                )
              }
              onNext={() => {
                if (nextLesson) {
                  navigate(
                    `/workshop-academy/course/${course.slug}/lesson/${nextLesson.id}`
                  );
                } else {
                  navigate(`/workshop-academy/course/${course.slug}/completion`);
                }
              }}
              isPrevDisabled={!previousLesson}
              isNextDisabled={false}
            />
          </div>
        </div>
      </div>

      {/* ── Mobile sidebar drawer ── */}
      <LessonSidebar
        courseTitle={course.title}
        modules={course.modules}
        currentLessonId={lesson.id}
        completedLessonIds={sessionProgress?.completedLessons || []}
        completedLessons={completedLessons}
        totalLessons={totalLessons}
        onLessonSelect={(id) => {
          setSidebarOpen(false);
          navigate(`/workshop-academy/course/${course.slug}/lesson/${id}`);
        }}
        onPrevious={() =>
          previousLesson &&
          navigate(
            `/workshop-academy/course/${course.slug}/lesson/${previousLesson.id}`
          )
        }
        onNext={() => {
          if (nextLesson) {
            navigate(`/workshop-academy/course/${course.slug}/lesson/${nextLesson.id}`);
          } else {
            navigate(`/workshop-academy/course/${course.slug}/completion`);
          }
        }}
        isPrevDisabled={!previousLesson}
        isNextDisabled={false}
        isOpen={sidebarOpen}
        isMobile
        onClose={() => setSidebarOpen(false)}
      />
    </div>
  );
}
