import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Clock3,
  Compass,
  Filter,
  GraduationCap,
  Layers3,
  PlayCircle,
  Search,
  Shield,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { CourseCard, CourseThumbnail } from '../components/workshop';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { COURSE_CATEGORIES, COURSES, getCourseLessons, getFirstLesson } from '../lib/workshopData';
import { calculateProgress, getCourseProgress, getWorkshopProgress } from '../lib/workshopProgress';

function getCategoryByIdOrSlug(value) {
  return COURSE_CATEGORIES.find((category) => category.id === value || category.slug === value) || null;
}

function normalizeCourse(course) {
  const lessons = getCourseLessons(course);
  const totalLessons = lessons.length;
  const progress = calculateProgress(course.id, totalLessons);
  const progressState = getCourseProgress(course.id);
  const firstLesson = getFirstLesson(course);
  const currentLesson = lessons.find((lesson) => lesson.id === progressState.currentLessonId) || firstLesson;
  const category = getCategoryByIdOrSlug(course.category);

  return {
    ...course,
    totalLessons,
    progress,
    categoryData: category,
    currentLesson,
    firstLesson,
    started: progress > 0,
    completed: progress === 100,
  };
}

function formatNumber(value) {
  if (typeof value !== 'number') return '0';
  return new Intl.NumberFormat('en-US', { notation: value >= 1000 ? 'compact' : 'standard' }).format(value);
}

const categoryIconTones = {
  'digital-safety': 'bg-primary/12 text-primary dark:bg-primary/15 dark:text-primary-light',
  'online-privacy': 'bg-sky-500/12 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300',
  'social-media-safety': 'bg-pink-500/12 text-pink-600 dark:bg-pink-500/15 dark:text-pink-300',
  cyberbullying: 'bg-orange-500/12 text-orange-600 dark:bg-orange-500/15 dark:text-orange-300',
  'scams-phishing': 'bg-amber-500/12 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300',
  'password-security': 'bg-emerald-500/12 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300',
  'personal-data-protection': 'bg-cyan-500/12 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-300',
  'digital-confidence': 'bg-fuchsia-500/12 text-fuchsia-600 dark:bg-fuchsia-500/15 dark:text-fuchsia-300',
};

export default function WorkshopAcademyPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeDifficulty, setActiveDifficulty] = useState('all');

  const courses = useMemo(() => COURSES.map(normalizeCourse), []);
  const workshopProgress = useMemo(() => getWorkshopProgress(), []);

  const stats = useMemo(() => {
    const totalCourses = courses.length;
    const totalLessons = courses.reduce((sum, course) => sum + course.totalLessons, 0);
    const totalLearners = courses.reduce((sum, course) => sum + (Number(course.students) || 0), 0);
    return { totalCourses, totalLessons, totalLearners };
  }, [courses]);

  const featuredCourses = useMemo(() => {
    return courses
      .slice()
      .sort((a, b) => {
        const progressWeight = b.progress - a.progress;
        if (progressWeight !== 0) return progressWeight;
        return (Number(b.students) || 0) - (Number(a.students) || 0);
      })
      .slice(0, 3);
  }, [courses]);

  const featuredCourse = featuredCourses[0] || null;
  const featuredSideCourses = featuredCourses.slice(1);

  const continueLearningCourses = useMemo(() => {
    return courses
      .filter((course) => course.progress > 0 && course.progress < 100)
      .sort((a, b) => b.progress - a.progress)
      .slice(0, 3);
  }, [courses]);

  const popularCourses = useMemo(() => {
    return courses
      .slice()
      .sort((a, b) => (Number(b.students) || 0) - (Number(a.students) || 0))
      .slice(0, 4);
  }, [courses]);

  const difficulties = useMemo(() => {
    return ['all', ...new Set(courses.map((course) => course.difficulty).filter(Boolean))];
  }, [courses]);

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return courses.filter((course) => {
      const matchesSearch =
        !query ||
        `${course.title} ${course.description} ${course.instructor} ${course.categoryData?.name || ''}`
          .toLowerCase()
          .includes(query);

      const matchesCategory =
        activeCategory === 'all' || course.category === activeCategory || course.categoryData?.slug === activeCategory;

      const matchesDifficulty = activeDifficulty === 'all' || course.difficulty === activeDifficulty;

      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }, [courses, searchQuery, activeCategory, activeDifficulty]);

  const academyHighlights = useMemo(() => {
    const completedCertificates = Object.values(workshopProgress).filter((item) => item?.certificate?.id).length;

    return [
      {
        label: 'Courses',
        value: stats.totalCourses,
        icon: GraduationCap,
        tone: 'text-primary',
      },
      {
        label: 'Lessons',
        value: stats.totalLessons,
        icon: Layers3,
        tone: 'text-secondary',
      },
      {
        label: 'Learners',
        value: formatNumber(stats.totalLearners),
        icon: TrendingUp,
        tone: 'text-emerald-500',
      },
      {
        label: 'Certificates',
        value: completedCertificates,
        icon: Shield,
        tone: 'text-accent',
      },
    ];
  }, [stats, workshopProgress]);

  const handleCategoryOpen = (slug) => {
    navigate(`/workshop-academy/category/${slug}`);
  };

  const handleCourseOpen = (slug) => {
    navigate(`/workshop-academy/course/${slug}`);
  };

  return (
    <div className="bg-[#f7f7fc] text-text-primary transition-colors dark:bg-slate-950 dark:text-slate-100">
      <section className="relative overflow-hidden border-b border-border/70 bg-[radial-gradient(circle_at_top_left,rgba(108,99,255,0.16),transparent_30%),radial-gradient(circle_at_86%_14%,rgba(139,92,246,0.13),transparent_22%),linear-gradient(180deg,#fcfbff_0%,#f4f2ff_54%,#f7f7fc_100%)] transition-colors dark:border-slate-800 dark:bg-[radial-gradient(circle_at_top_left,rgba(108,99,255,0.20),transparent_30%),radial-gradient(circle_at_86%_14%,rgba(139,92,246,0.15),transparent_24%),linear-gradient(180deg,#020617_0%,#0a1020_54%,#020617_100%)]">
        <div className="absolute inset-0 pointer-events-none opacity-75 dark:opacity-55">
          <div className="absolute left-[7%] top-16 h-24 w-24 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute right-[8%] top-24 h-28 w-28 rounded-full bg-secondary/10 blur-3xl" />
          <div className="absolute bottom-8 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full bg-accent/10 blur-2xl" />
        </div>

        <div className="container-base relative px-6 py-14 md:px-8 md:py-16 xl:py-20">
          <div className="grid items-start gap-10 xl:grid-cols-[1.04fr_0.96fr] xl:gap-12">
            <div className="space-y-8 pt-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/82 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.24em] text-primary shadow-sm backdrop-blur-md dark:border-primary/20 dark:bg-slate-900/78">
                <Sparkles size={14} />
                Workshop Academy
              </div>

              <div className="max-w-2xl space-y-5">
                <h1 className="text-[2.45rem] font-bold leading-[1.04] tracking-[-0.03em] text-text-primary dark:text-slate-50 md:text-[3.25rem] xl:text-[3.8rem]">
                  Practical digital safety learning, designed for real online life.
                </h1>
                <p className="max-w-xl text-base leading-7 text-text-secondary dark:text-slate-300 md:text-lg">
                  Workshop Academy is your place to learn privacy, safer social media habits,
                  password protection, scam awareness, and digital confidence through structured,
                  easy-to-follow courses.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button
                  size="lg"
                  className="shadow-[0_14px_34px_rgba(108,99,255,0.24)]"
                  onClick={() => navigate(featuredCourse ? `/workshop-academy/course/${featuredCourse.slug}` : '/workshop-academy/category/digital-safety')}
                >
                  Start Learning
                  <ArrowRight size={18} className="ml-2" />
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => document.getElementById('all-courses')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Browse Courses
                </Button>
              </div>

              <div className="grid max-w-3xl gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {academyHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="rounded-[1.4rem] border border-white/80 bg-white/78 px-4 py-4 shadow-sm backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-slate-900/80"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950/5 ${item.tone} dark:bg-white/5`}>
                          <Icon size={18} />
                        </div>
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-text-tertiary dark:text-slate-400">
                            {item.label}
                          </p>
                          <p className="mt-1 text-lg font-bold text-text-primary dark:text-slate-100">{item.value}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4">
              {featuredCourse && (
                <section className="grid gap-5 rounded-[2rem] border border-white/80 bg-white/84 p-4 shadow-[0_26px_90px_rgba(76,29,149,0.12)] backdrop-blur-sm transition-colors dark:border-slate-800 dark:bg-slate-900/90 lg:grid-cols-[0.92fr_1.08fr] lg:p-5">
                  <div className="relative overflow-hidden rounded-[1.75rem]">
                    <CourseThumbnail
                      src={featuredCourse.thumbnail}
                      title={featuredCourse.title}
                      category={featuredCourse.category}
                      categoryLabel={featuredCourse.categoryData?.name}
                      className="h-full min-h-[290px] rounded-[1.75rem]"
                      aspectClassName="h-full min-h-[290px]"
                      priority
                    />
                    <div className="absolute inset-x-4 bottom-4 rounded-[1.4rem] border border-white/20 bg-slate-950/50 px-4 py-4 text-white shadow-xl backdrop-blur-md">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/70">Why this course matters</p>
                      <p className="mt-2 text-sm leading-6 text-white/90">
                        Learn how scammers think, spot common tactics early, and respond with more confidence in real online situations.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between px-2 py-2 md:px-4 md:py-4 lg:px-5 lg:py-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-primary">Featured Course</p>
                        {featuredCourse.progress === 100 ? (
                          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/12 dark:text-emerald-300">
                            <ShieldCheck size={14} />
                            Completed
                          </span>
                        ) : featuredCourse.progress > 0 ? (
                          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-xs font-semibold text-primary dark:border-primary/20 dark:bg-primary/12 dark:text-primary-light">
                            {featuredCourse.progress}% complete
                          </span>
                        ) : null}
                      </div>

                      <h2 className="mt-4 max-w-[18ch] text-[2rem] font-bold leading-[1.1] tracking-[-0.02em] text-text-primary dark:text-slate-100 md:text-[2.4rem]">
                        {featuredCourse.title}
                      </h2>

                      <p className="mt-4 max-w-2xl text-[0.98rem] leading-7 text-text-secondary dark:text-slate-300">
                        {featuredCourse.fullDescription || featuredCourse.description}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-3">
                        <div className="flex min-w-[90px] flex-1 flex-col rounded-[1.35rem] border border-border bg-surface-secondary px-4 py-4 dark:border-slate-800 dark:bg-slate-800/85">
                          <div className="flex items-center gap-2 text-text-tertiary dark:text-slate-400">
                            <Shield size={14} className="shrink-0" />
                            <span className="text-[11px] font-bold uppercase tracking-[0.12em]">Level</span>
                          </div>
                          <p className="mt-2 text-sm font-semibold text-text-primary dark:text-slate-100">{featuredCourse.difficulty}</p>
                        </div>
                        <div className="flex min-w-[90px] flex-1 flex-col rounded-[1.35rem] border border-border bg-surface-secondary px-4 py-4 dark:border-slate-800 dark:bg-slate-800/85">
                          <div className="flex items-center gap-2 text-text-tertiary dark:text-slate-400">
                            <Clock3 size={14} className="shrink-0" />
                            <span className="text-[11px] font-bold uppercase tracking-[0.12em]">Duration</span>
                          </div>
                          <p className="mt-2 text-sm font-semibold text-text-primary dark:text-slate-100">{featuredCourse.duration}</p>
                        </div>
                        <div className="flex min-w-[90px] flex-1 flex-col rounded-[1.35rem] border border-border bg-surface-secondary px-4 py-4 dark:border-slate-800 dark:bg-slate-800/85">
                          <div className="flex items-center gap-2 text-text-tertiary dark:text-slate-400">
                            <Layers3 size={14} className="shrink-0" />
                            <span className="text-[11px] font-bold uppercase tracking-[0.12em]">Lessons</span>
                          </div>
                          <p className="mt-2 text-sm font-semibold text-text-primary dark:text-slate-100">{featuredCourse.totalLessons} lessons</p>
                        </div>
                      </div>

                      {featuredCourse.progress > 0 ? (
                        <div className="mt-6 rounded-[1.35rem] border border-border bg-white/75 px-4 py-4 dark:border-slate-800 dark:bg-slate-950/70">
                          <div className="flex items-center justify-between gap-4">
                            <div>
                              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-text-tertiary dark:text-slate-400">Progress</p>
                              <p className="mt-1 text-sm font-semibold text-text-primary dark:text-slate-100">
                                {featuredCourse.progress === 100 ? 'Course completed' : `${featuredCourse.progress}% complete`}
                              </p>
                            </div>
                            <p className="text-lg font-bold text-primary">{featuredCourse.progress}%</p>
                          </div>
                          <div className="mt-3 h-2 overflow-hidden rounded-full bg-border dark:bg-slate-800">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-secondary"
                              style={{ width: `${featuredCourse.progress}%` }}
                            />
                          </div>
                        </div>
                      ) : null}
                    </div>

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                      <Button className="group/button" onClick={() => handleCourseOpen(featuredCourse.slug)}>
                        {featuredCourse.progress === 100 ? 'Review Course' : featuredCourse.started ? 'Continue Course' : 'Open Course'}
                        <ArrowRight size={17} className="ml-2 transition-transform duration-200 group-hover/button:translate-x-1" />
                      </Button>
                      {featuredCourse.firstLesson ? (
                        <Button
                          variant="ghost"
                          onClick={() => navigate(`/workshop-academy/course/${featuredCourse.slug}/lesson/${featuredCourse.firstLesson.id}`)}
                        >
                          <PlayCircle size={16} className="mr-2" />
                          Preview First Lesson
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </section>
              )}

              {featuredSideCourses.length > 0 && (
                <div className="grid gap-4 md:grid-cols-2">
                  {featuredSideCourses.map((course) => (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => handleCourseOpen(course.slug)}
                      className="group rounded-[1.5rem] border border-white/75 bg-white/78 p-4 text-left shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary/25 dark:border-slate-800 dark:bg-slate-900/82"
                    >
                      <div className="flex items-start gap-4">
                        <div className="h-20 w-24 shrink-0 overflow-hidden rounded-2xl">
                          <CourseThumbnail
                            src={course.thumbnail}
                            title={course.title}
                            category={course.category}
                            categoryLabel={course.categoryData?.name}
                            className="h-full rounded-2xl"
                            aspectClassName="h-full"
                            showOverlayDetails={false}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-secondary/80">{course.categoryData?.name}</p>
                          <h3 className="mt-2 line-clamp-2 text-base font-semibold text-text-primary transition-colors group-hover:text-primary dark:text-slate-100">
                            {course.title}
                          </h3>
                          <p className="mt-2 text-sm text-text-secondary dark:text-slate-300">
                            {course.duration} • {course.totalLessons} lessons
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-12">
        <div className="container-base px-6 md:px-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-secondary/80">Categories</p>
              <h2 className="mt-3 text-2xl font-semibold text-text-primary dark:text-slate-100 md:text-3xl">Navigate by learning focus</h2>
            </div>
            <Button variant="ghost" onClick={() => setActiveCategory('all')}>
              Clear selection
            </Button>
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {COURSE_CATEGORIES.map((category) => {
              const count = courses.filter((course) => course.category === category.id || course.category === category.slug).length;
              const isSelected = activeCategory === category.slug;
              const tone = categoryIconTones[category.slug] || 'bg-primary/12 text-primary dark:bg-primary/15 dark:text-primary-light';

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category.slug);
                    handleCategoryOpen(category.slug);
                  }}
                  className={`group rounded-[1.45rem] border px-4 py-4 text-left transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/25 ${
                    isSelected
                      ? 'border-primary/35 bg-primary/8 shadow-[0_18px_44px_rgba(108,99,255,0.12)] dark:border-primary/35 dark:bg-primary/12'
                      : 'border-border bg-white/78 shadow-sm hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/82'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${tone}`}>
                      <span className="text-lg" aria-hidden="true">{category.icon}</span>
                    </div>
                    <Badge variant="neutral" className="border-0 bg-slate-950/5 text-text-primary dark:bg-white/10 dark:text-slate-100">
                      {count}
                    </Badge>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-text-primary dark:text-slate-100">{category.name}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-text-secondary dark:text-slate-300">
                    {category.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {continueLearningCourses.length > 0 && (
        <section className="py-8 md:py-10">
          <div className="container-base px-6 md:px-8">
            <div className="grid gap-6 xl:grid-cols-[0.82fr_1.18fr]">
              <div className="rounded-[2rem] bg-slate-950 px-6 py-7 text-white shadow-[0_28px_80px_rgba(15,23,42,0.24)] dark:bg-slate-900 md:px-8 md:py-8">
                <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-white/65">Continue Learning</p>
                <h2 className="mt-4 text-2xl font-semibold leading-snug text-white md:text-[2rem]">
                  Your progress is saved and ready when you are.
                </h2>
                <p className="mt-4 max-w-md text-sm leading-7 text-white/72 md:text-base">
                  Jump back into the exact course and lesson you were working on, without searching through the full library again.
                </p>
              </div>

              <div className="grid gap-4 xl:grid-cols-3">
                {continueLearningCourses.map((course) => (
                  <button
                    key={course.id}
                    type="button"
                    onClick={() =>
                      navigate(
                        course.currentLesson
                          ? `/workshop-academy/course/${course.slug}/lesson/${course.currentLesson.id}`
                          : `/workshop-academy/course/${course.slug}`
                      )
                    }
                    className="group overflow-hidden rounded-[1.6rem] border border-border bg-white text-left shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-primary/25 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="relative h-40 overflow-hidden border-b border-border dark:border-slate-800">
                      <CourseThumbnail
                        src={course.thumbnail}
                        title={course.title}
                        category={course.category}
                        categoryLabel={course.categoryData?.name}
                        className="h-full rounded-none"
                        aspectClassName="h-full"
                        showOverlayDetails={false}
                      />
                      <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3">
                        <Badge variant="neutral" className="border-0 bg-white/92 text-text-primary shadow-sm backdrop-blur-md">
                          {course.categoryData?.name}
                        </Badge>
                        <Badge variant="primary">{course.progress}%</Badge>
                      </div>
                    </div>

                    <div className="p-5">
                      <h3 className="text-lg font-semibold text-text-primary transition-colors group-hover:text-primary dark:text-slate-100">
                        {course.title}
                      </h3>
                      <p className="mt-2 text-sm text-text-secondary dark:text-slate-300">
                        Current lesson: <span className="font-medium text-text-primary dark:text-slate-100">{course.currentLesson?.title || 'Ready to continue'}</span>
                      </p>

                      <div className="mt-4 h-2 overflow-hidden rounded-full bg-border dark:bg-slate-800">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-secondary"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3">
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-text-tertiary dark:text-slate-400">Progress</p>
                          <p className="mt-1 text-sm font-semibold text-text-primary dark:text-slate-100">
                            {course.progress}% complete
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-transform duration-200 group-hover:translate-x-0.5">
                          Continue
                          <ArrowRight size={16} />
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="py-10 md:py-12">
        <div className="container-base px-6 md:px-8">
          <div className="grid gap-8 xl:grid-cols-[0.92fr_1.08fr] xl:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-secondary/80">Featured Collection</p>
              <h2 className="mt-3 text-3xl font-semibold text-text-primary dark:text-slate-100">
                Premium course cards for the academy’s strongest starting points
              </h2>
              <p className="mt-3 max-w-xl text-text-secondary dark:text-slate-300">
                Explore a curated set of courses that combine practical safety skills, strong structure, and approachable learning for first-time and returning learners.
              </p>
            </div>
            <div className="flex justify-start xl:justify-end">
              <Link
                to="/workshop-academy/category/digital-confidence"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
              >
                Explore curated path
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="mt-8 grid gap-6 xl:grid-cols-3">
            {featuredCourses.map((course) => (
              <CourseCard
                key={course.id}
                id={course.id}
                thumbnail={course.thumbnail}
                category={course.category}
                categoryName={course.categoryData?.name}
                title={course.title}
                description={course.description}
                instructor={course.instructor}
                difficulty={course.difficulty}
                students={course.students}
                duration={course.duration}
                lessonsCount={course.totalLessons}
                progress={course.progress}
                isEnrolled={course.started}
                onClick={() => handleCourseOpen(course.slug)}
                onContinue={() => handleCourseOpen(course.slug)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-10" id="all-courses">
        <div className="container-base px-6 md:px-8">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-primary">All Courses</p>
              <h2 className="mt-3 text-3xl font-semibold text-text-primary dark:text-slate-100">Browse the full academy library</h2>
              <p className="mt-3 max-w-2xl text-text-secondary dark:text-slate-300">
                Search by topic, narrow by category, and filter by difficulty to quickly find the course that matches your goals.
              </p>
            </div>
          </div>

          <div className="mt-7 rounded-[1.8rem] border border-border bg-white/78 p-4 shadow-soft backdrop-blur-sm transition-colors dark:border-slate-800 dark:bg-slate-900/86 md:p-5">
            <div className="grid gap-3 xl:grid-cols-[1.35fr_0.95fr_0.78fr]">
              <label className="relative block">
                <span className="sr-only">Search workshop courses</span>
                <Search size={18} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-text-tertiary dark:text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search courses, topics, or instructors"
                  className="w-full rounded-full border border-border bg-surface px-12 py-3.5 text-text-primary outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/10 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </label>

              <label className="flex items-center gap-3 rounded-full border border-border bg-surface px-4 py-2.5 transition-all dark:border-slate-700 dark:bg-slate-950">
                <Filter size={16} className="text-text-tertiary dark:text-slate-400" />
                <span className="sr-only">Filter by category</span>
                <select
                  value={activeCategory}
                  onChange={(e) => setActiveCategory(e.target.value)}
                  className="w-full bg-transparent text-sm font-medium text-text-primary outline-none dark:text-slate-100"
                >
                  <option value="all">All categories</option>
                  {COURSE_CATEGORIES.map((category) => (
                    <option key={category.id} value={category.slug}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex items-center gap-3 rounded-full border border-border bg-surface px-4 py-2.5 transition-all dark:border-slate-700 dark:bg-slate-950">
                <Shield size={16} className="text-text-tertiary dark:text-slate-400" />
                <span className="sr-only">Filter by difficulty</span>
                <select
                  value={activeDifficulty}
                  onChange={(e) => setActiveDifficulty(e.target.value)}
                  className="w-full bg-transparent text-sm font-medium text-text-primary outline-none dark:text-slate-100"
                >
                  {difficulties.map((difficulty) => (
                    <option key={difficulty} value={difficulty}>
                      {difficulty === 'all' ? 'All levels' : difficulty}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {filteredCourses.length > 0 ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  id={course.id}
                  thumbnail={course.thumbnail}
                  category={course.category}
                  categoryName={course.categoryData?.name}
                  title={course.title}
                  description={course.description}
                  instructor={course.instructor}
                  difficulty={course.difficulty}
                  students={course.students}
                  duration={course.duration}
                  lessonsCount={course.totalLessons}
                  progress={course.progress}
                  isEnrolled={course.started}
                  onClick={() => handleCourseOpen(course.slug)}
                  onContinue={() => handleCourseOpen(course.slug)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-[1.8rem] border border-dashed border-border bg-white/70 px-6 py-14 text-center shadow-sm transition-colors dark:border-slate-700 dark:bg-slate-900/80">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-3xl bg-primary/10 text-primary">
                <Search size={24} />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-text-primary dark:text-slate-100">No courses match these filters</h3>
              <p className="mx-auto mt-3 max-w-xl text-text-secondary dark:text-slate-300">
                Try broadening your search or resetting the selected category and difficulty to see more academy courses.
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <Button
                  variant="secondary"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                    setActiveDifficulty('all');
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-10 pb-20 md:py-12 md:pb-24">
        <div className="container-base px-6 md:px-8">
          <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
            <Card className="border-border bg-white/80 p-6 shadow-soft backdrop-blur-sm transition-colors dark:border-slate-800 dark:bg-slate-900/88 md:p-8">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-secondary/80">Popular Right Now</p>
                  <h2 className="mt-3 text-2xl font-semibold text-text-primary dark:text-slate-100">High-interest courses learners return to most</h2>
                </div>
                <Badge variant="neutral" className="self-start dark:bg-slate-800">Top engagement</Badge>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {popularCourses.map((course) => (
                  <button
                    key={course.id}
                    onClick={() => handleCourseOpen(course.slug)}
                    className="group rounded-[1.5rem] border border-border bg-surface p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-900"
                  >
                    <div className="flex items-start gap-4">
                      <div className="h-20 w-24 shrink-0 overflow-hidden rounded-2xl">
                        <CourseThumbnail
                          src={course.thumbnail}
                          title={course.title}
                          category={course.category}
                          categoryLabel={course.categoryData?.name}
                          className="h-full rounded-2xl"
                          aspectClassName="h-full"
                          showOverlayDetails={false}
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-text-tertiary dark:text-slate-400">
                          {course.categoryData?.name || 'Workshop Academy'}
                        </p>
                        <h3 className="mt-2 line-clamp-2 text-base font-semibold text-text-primary transition-colors group-hover:text-primary dark:text-slate-100">
                          {course.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-sm text-text-secondary dark:text-slate-300">{course.description}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </Card>

            <div className="grid gap-6">
              <div className="rounded-[2rem] bg-slate-950 px-6 py-7 text-white shadow-[0_28px_80px_rgba(15,23,42,0.26)] dark:bg-slate-900 md:px-8 md:py-8">
                <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-white/65">Workshop Academy Promise</p>
                <h2 className="mt-3 text-2xl font-semibold leading-snug text-white md:text-[2rem]">
                  Calm design, practical lessons, and structure that supports consistent learning.
                </h2>
              </div>

              <Card className="border-border bg-white/80 p-6 shadow-soft backdrop-blur-sm transition-colors dark:border-slate-800 dark:bg-slate-900/88 md:p-8">
                <div className="space-y-4">
                  {[
                    'Clear course journeys with lessons, quizzes, completion, and certificates.',
                    'Practical online safety topics designed around real digital experiences.',
                    'Saved progress that helps learners continue naturally across the academy.',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3 rounded-2xl border border-border bg-surface px-4 py-4 dark:border-slate-800 dark:bg-slate-950">
                      <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                      <p className="text-sm leading-relaxed text-text-secondary dark:text-slate-300">{item}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


