import React, { useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  Layers3,
  PlayCircle,
  Shield,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { CourseCurriculum, CourseThumbnail, ProgressBar } from '../../components/workshop';
import {
  COURSE_CATEGORIES,
  COURSES,
  getCourseBySlug,
  getCourseLessons,
  getFirstLesson,
} from '../../lib/workshopData';
import {
  getCourseProgress,
  calculateProgress,
  getCompletedLessonCount,
  setCurrentLesson,
} from '../../lib/workshopProgress';

export default function CourseLandingPage() {
  const { courseSlug } = useParams();
  const navigate = useNavigate();
  const course = getCourseBySlug(courseSlug);

  useEffect(() => {
    if (!course) return;
    const progress = getCourseProgress(course.id);
    const firstLesson = getFirstLesson(course);
    if (!progress.currentLessonId && firstLesson) {
      setCurrentLesson(course.id, firstLesson.id);
    }
  }, [course]);

  const lessons = useMemo(() => (course ? getCourseLessons(course) : []), [course]);
  const totalLessons = lessons.length;
  const progress = course ? calculateProgress(course.id, totalLessons) : 0;
  const completedLessons = course ? getCompletedLessonCount(course.id) : 0;
  const progressState = course ? getCourseProgress(course.id) : {};
  const currentLesson = lessons.find((l) => l.id === progressState.currentLessonId) || lessons[0];

  const relatedCourses = useMemo(() => {
    if (!course) return [];
    return COURSES.filter((c) => c.category === course.category && c.slug !== course.slug).slice(0, 3);
  }, [course]);

  const category = course
    ? COURSE_CATEGORIES.find((c) => c.slug === course.category || c.id === course.category)
    : null;

  /* ── 404 ── */
  if (!course) {
    return (
      <div className="bg-background pb-20 transition-colors dark:bg-slate-950">
        <div className="container-base px-6 py-20 md:px-8">
          <div className="mx-auto max-w-md rounded-[2rem] border border-border bg-white p-10 text-center shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-3xl bg-primary/10 text-primary">
              <BookOpen size={24} />
            </div>
            <h1 className="text-2xl font-bold text-text-primary dark:text-slate-100">Course not found</h1>
            <p className="mt-3 text-sm text-text-secondary dark:text-slate-300">
              We couldn't locate this course. Return to the Workshop Academy to explore available courses.
            </p>
            <Link
              to="/workshop-academy"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-primary-dark"
            >
              <ArrowLeft size={16} />
              Back to Academy
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const ctaLabel = progress === 100 ? 'Review Course' : progress > 0 ? 'Continue Course' : 'Start Learning';

  return (
    <div className="bg-[#f7f7fc] pb-20 transition-colors dark:bg-slate-950">
      {/* ── Course hero ── */}
      <section className="border-b border-border/70 bg-white transition-colors dark:border-slate-800 dark:bg-slate-900">
        <div className="container-base px-6 py-12 md:px-8 md:py-14">
          {/* Breadcrumb */}
          <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-text-tertiary dark:text-slate-500" aria-label="Breadcrumb">
            <Link to="/workshop-academy" className="transition-colors hover:text-text-primary dark:hover:text-slate-300">
              Workshop Academy
            </Link>
            <span>/</span>
            {category && (
              <>
                <Link
                  to={`/workshop-academy/category/${category.slug}`}
                  className="transition-colors hover:text-text-primary dark:hover:text-slate-300"
                >
                  {category.name}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="font-semibold text-text-primary dark:text-slate-200">{course.title}</span>
          </nav>

          <div className="grid items-stretch gap-0 overflow-hidden rounded-[2rem] border border-border shadow-elevated dark:border-slate-800 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Left: info */}
            <div className="flex flex-col justify-between bg-white p-8 transition-colors dark:bg-slate-900 md:p-10 lg:p-12">
              <div>
                {/* Category chip */}
                <div className="inline-flex items-center gap-2 rounded-full bg-secondary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
                  <span aria-hidden="true">{category?.icon}</span>
                  {category?.name || 'Workshop Academy'}
                </div>

                <h1 className="mt-5 text-3xl font-bold leading-tight text-text-primary dark:text-slate-50 md:text-4xl lg:text-[2.6rem]">
                  {course.title}
                </h1>

                <p className="mt-4 max-w-2xl text-base leading-7 text-text-secondary dark:text-slate-300 md:text-lg">
                  {course.fullDescription || course.description}
                </p>

                {/* Metadata grid */}
                <div className="mt-7 flex flex-wrap gap-3">
                  {[
                    { icon: UserRound, label: 'Instructor', value: course.instructor || 'Workshop Academy' },
                    { icon: Shield, label: 'Level', value: course.difficulty || 'All levels' },
                    { icon: Clock3, label: 'Duration', value: course.duration || 'Self-paced' },
                    { icon: Layers3, label: 'Lessons', value: `${totalLessons} lessons` },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex min-w-[100px] flex-1 flex-col rounded-2xl border border-border bg-surface-secondary px-4 py-4 dark:border-slate-800 dark:bg-slate-800/60">
                      <div className="flex items-center gap-1.5 text-text-tertiary dark:text-slate-400">
                        <Icon size={13} className="shrink-0" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.12em] leading-tight">{label}</span>
                      </div>
                      <p className="mt-2 text-sm font-semibold leading-snug text-text-primary dark:text-slate-100">{value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Progress + CTA */}
              <div className="mt-8 space-y-5">
                {progress > 0 && (
                  <div className="rounded-[1.5rem] border border-border bg-surface-secondary p-5 dark:border-slate-800 dark:bg-slate-800/50">
                    <div className="mb-3 flex items-center justify-between gap-4">
                      <p className="text-sm font-semibold text-text-primary dark:text-slate-100">
                        {progress === 100 ? 'Course completed' : 'In progress'}
                      </p>
                      <span className="text-sm font-bold text-primary">{progress}%</span>
                    </div>
                    <ProgressBar
                      completed={completedLessons}
                      total={totalLessons}
                      showLessonCount
                      showPercentage={false}
                      size="sm"
                    />
                  </div>
                )}

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    onClick={() =>
                      currentLesson
                        ? navigate(`/workshop-academy/course/${course.slug}/lesson/${currentLesson.id}`)
                        : navigate(`/workshop-academy/course/${course.slug}`)
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-md"
                  >
                    {progress === 100 ? (
                      <><CheckCircle2 size={17} /> {ctaLabel}</>
                    ) : progress > 0 ? (
                      <><PlayCircle size={17} /> {ctaLabel}</>
                    ) : (
                      <><Sparkles size={17} /> {ctaLabel}</>
                    )}
                  </button>
                  <button
                    onClick={() => document.getElementById('curriculum')?.scrollIntoView({ behavior: 'smooth' })}
                    className="flex items-center justify-center gap-2 rounded-full border border-border bg-white px-6 py-3.5 text-sm font-semibold text-text-primary transition-all duration-200 hover:border-primary/30 hover:shadow-sm dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-slate-700 dark:hover:bg-slate-700"
                  >
                    View Curriculum
                  </button>
                </div>
              </div>
            </div>

            {/* Right: thumbnail */}
            <CourseThumbnail
              src={course.thumbnail}
              title={course.title}
              category={course.category}
              categoryLabel={category?.name}
              className="min-h-[320px] rounded-none lg:min-h-full"
              aspectClassName="h-full min-h-[320px]"
              priority
            />
          </div>
        </div>
      </section>

      {/* ── Curriculum + sidebar ── */}
      <div className="container-base px-6 pt-12 md:px-8" id="curriculum">
        <div className="grid gap-10 xl:grid-cols-[1fr_300px]">
          {/* Left: curriculum + outcomes */}
          <div className="space-y-8">
            {/* Curriculum */}
            <div className="rounded-[2rem] border border-border bg-white p-6 shadow-soft transition-colors dark:border-slate-800 dark:bg-slate-900 md:p-8">
              <div className="mb-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-primary">Course content</p>
                <h2 className="mt-2 text-xl font-bold text-text-primary dark:text-slate-100">Curriculum</h2>
                <p className="mt-1.5 text-sm text-text-secondary dark:text-slate-300">
                  {course.modules?.length || 0} modules · {totalLessons} lessons
                </p>
              </div>
              <CourseCurriculum
                modules={course.modules}
                currentLessonId={currentLesson?.id}
                completedLessonIds={progressState.completedLessons || []}
                onLessonSelect={(id) => navigate(`/workshop-academy/course/${course.slug}/lesson/${id}`)}
              />
            </div>

            {/* What you'll learn */}
            {course.whatYouLearn?.length > 0 && (
              <div className="rounded-[2rem] border border-border bg-white p-6 shadow-soft transition-colors dark:border-slate-800 dark:bg-slate-900 md:p-8">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">Outcomes</p>
                    <h2 className="text-lg font-bold text-text-primary dark:text-slate-100">What you'll learn</h2>
                  </div>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {course.whatYouLearn.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-border bg-surface-secondary px-4 py-3.5 dark:border-slate-800 dark:bg-slate-800/50"
                    >
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-500" />
                      <span className="text-sm leading-relaxed text-text-secondary dark:text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Requirements */}
            {course.requirements?.length > 0 && (
              <div className="rounded-[2rem] border border-border bg-white p-6 shadow-soft transition-colors dark:border-slate-800 dark:bg-slate-900 md:p-8">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                    <BookOpen size={18} />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-secondary">Before you start</p>
                    <h2 className="text-lg font-bold text-text-primary dark:text-slate-100">Requirements</h2>
                  </div>
                </div>
                <ul className="space-y-2">
                  {course.requirements.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-border bg-surface-secondary px-4 py-3.5 dark:border-slate-800 dark:bg-slate-800/50"
                    >
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-secondary" />
                      <span className="text-sm leading-relaxed text-text-secondary dark:text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right: sidebar */}
          <aside className="space-y-6">
            {/* Progress overview */}
            <div className="rounded-[1.75rem] border border-border bg-white p-6 shadow-soft transition-colors dark:border-slate-800 dark:bg-slate-900">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-text-tertiary dark:text-slate-400">
                Your progress
              </p>
              <div className="mt-4 space-y-3 text-sm">
                {[
                  { label: 'Completed', value: `${completedLessons} of ${totalLessons}` },
                  { label: 'Progress', value: `${progress}%` },
                  { label: 'Category', value: category?.name || '—' },
                  { label: 'Level', value: course.difficulty || '—' },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface-secondary px-4 py-3 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <span className="text-text-secondary dark:text-slate-400">{label}</span>
                    <span className="font-semibold text-text-primary dark:text-slate-100">{value}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() =>
                  currentLesson
                    ? navigate(`/workshop-academy/course/${course.slug}/lesson/${currentLesson.id}`)
                    : undefined
                }
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-bold text-white transition-all duration-200 hover:bg-primary-dark"
              >
                {ctaLabel}
                <ArrowRight size={16} />
              </button>
            </div>

            {/* More in this category */}
            {relatedCourses.length > 0 && (
              <div className="rounded-[1.75rem] border border-border bg-white p-6 shadow-soft transition-colors dark:border-slate-800 dark:bg-slate-900">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-text-tertiary dark:text-slate-400">
                  More in {category?.name}
                </p>
                <div className="mt-4 space-y-2">
                  {relatedCourses.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => navigate(`/workshop-academy/course/${c.slug}`)}
                      className="group w-full rounded-xl border border-border bg-surface-secondary px-4 py-4 text-left transition-all duration-200 hover:border-primary/30 hover:bg-white dark:border-slate-800 dark:bg-slate-800/50 dark:hover:bg-slate-800"
                    >
                      <p className="text-sm font-semibold leading-snug text-text-primary transition-colors group-hover:text-primary dark:text-slate-100">
                        {c.title}
                      </p>
                      <p className="mt-1 text-xs text-text-tertiary dark:text-slate-500">
                        {c.duration} · {c.difficulty}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
