import React, { useMemo, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Search } from 'lucide-react';
import { CourseCard } from '../../components/workshop';
import {
  COURSE_CATEGORIES,
  getCategoryBySlug,
  getCoursesByCategory,
  getCourseLessons,
} from '../../lib/workshopData';
import { calculateProgress } from '../../lib/workshopProgress';

export default function WorkshopCategoryPage() {
  const { categorySlug } = useParams();
  const navigate = useNavigate();
  const category = getCategoryBySlug(categorySlug);
  const [searchQuery, setSearchQuery] = useState('');

  const courses = useMemo(() => {
    if (!category) return [];
    return getCoursesByCategory(categorySlug).map((course) => {
      const totalLessons = getCourseLessons(course).length;
      return {
        ...course,
        totalLessons,
        progress: calculateProgress(course.id, totalLessons),
      };
    });
  }, [category, categorySlug]);

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter((c) =>
      `${c.title} ${c.description} ${c.instructor}`.toLowerCase().includes(q)
    );
  }, [courses, searchQuery]);

  const relatedCategories = useMemo(
    () => COURSE_CATEGORIES.filter((c) => c.slug !== categorySlug).slice(0, 4),
    [categorySlug]
  );

  /* ── 404 state ── */
  if (!category) {
    return (
      <div className="bg-background pb-20 transition-colors dark:bg-slate-950">
        <div className="container-base px-6 py-20 md:px-8">
          <div className="mx-auto max-w-md rounded-[2rem] border border-border bg-white p-10 text-center shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-3xl bg-primary/10 text-primary">
              <BookOpen size={24} />
            </div>
            <h1 className="text-2xl font-bold text-text-primary dark:text-slate-100">Category not found</h1>
            <p className="mt-3 text-sm text-text-secondary dark:text-slate-300">
              The category you're looking for doesn't exist. Head back to the Workshop Academy to explore available topics.
            </p>
            <button
              onClick={() => navigate('/workshop-academy')}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-primary-dark"
            >
              <ArrowLeft size={16} />
              Back to Academy
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f7f7fc] pb-20 transition-colors dark:bg-slate-950">
      {/* ── Hero banner ── */}
      <div className="relative overflow-hidden border-b border-border/70 dark:border-slate-800">
        {category.image && (
          <div className="absolute inset-0">
            <img
              src={category.image}
              alt={category.name}
              className="h-full w-full object-cover"
              loading="eager"
            />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-950/75 to-slate-950/50" />

        <div className="container-base relative z-10 px-6 py-14 md:px-8 md:py-18">
          {/* Breadcrumb */}
          <nav className="mb-8 flex items-center gap-2 text-sm text-white/60" aria-label="Breadcrumb">
            <Link to="/workshop-academy" className="transition-colors hover:text-white/90">
              Workshop Academy
            </Link>
            <span>/</span>
            <span className="text-white/90">{category.name}</span>
          </nav>

          <div className="grid items-end gap-8 xl:grid-cols-[1fr_auto]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white/80 backdrop-blur-md">
                <span aria-hidden="true">{category.icon}</span>
                Category
              </div>
              <h1 className="mt-4 text-4xl font-bold leading-tight text-white md:text-5xl">
                {category.name}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/75 md:text-lg">
                {category.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <div className="rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md">
                  {courses.length} {courses.length === 1 ? 'course' : 'courses'}
                </div>
                <Link
                  to="/workshop-academy"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition-colors hover:text-white"
                >
                  <ArrowLeft size={14} />
                  All categories
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="container-base px-6 pt-12 md:px-8">
        <div className="grid gap-10 xl:grid-cols-[1fr_300px]">
          {/* Left: search + courses */}
          <div className="space-y-8">
            {/* Search bar */}
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-white px-5 py-3.5 shadow-soft transition-colors dark:border-slate-800 dark:bg-slate-900">
              <Search size={18} className="shrink-0 text-text-tertiary dark:text-slate-500" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search in ${category.name}…`}
                className="w-full bg-transparent text-sm text-text-primary outline-none placeholder:text-text-tertiary dark:text-slate-100 dark:placeholder:text-slate-500"
              />
            </div>

            {/* Results header */}
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-text-tertiary dark:text-slate-500">
                  {searchQuery ? 'Search results' : 'All courses'}
                </p>
                <h2 className="mt-1.5 text-xl font-bold text-text-primary dark:text-slate-100">
                  {searchQuery
                    ? `${filteredCourses.length} course${filteredCourses.length !== 1 ? 's' : ''} found`
                    : `${courses.length} course${courses.length !== 1 ? 's' : ''} in this category`}
                </h2>
              </div>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Course grid */}
            {filteredCourses.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2">
                {filteredCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    id={course.id}
                    thumbnail={course.thumbnail}
                    category={course.category}
                    categoryName={category.name}
                    title={course.title}
                    description={course.description}
                    instructor={course.instructor}
                    difficulty={course.difficulty}
                    students={course.students}
                    duration={course.duration}
                    lessonsCount={course.totalLessons}
                    progress={course.progress}
                    isEnrolled={course.progress > 0}
                    onClick={() => navigate(`/workshop-academy/course/${course.slug}`)}
                    onContinue={() => navigate(`/workshop-academy/course/${course.slug}`)}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-[2rem] border border-dashed border-border bg-white px-8 py-14 text-center shadow-soft dark:border-slate-700 dark:bg-slate-900">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Search size={22} />
                </div>
                <h3 className="text-lg font-bold text-text-primary dark:text-slate-100">
                  No courses matched
                </h3>
                <p className="mt-2 text-sm text-text-secondary dark:text-slate-300">
                  Try a different search term or{' '}
                  <button
                    onClick={() => setSearchQuery('')}
                    className="font-semibold text-primary underline-offset-2 hover:underline"
                  >
                    clear the search
                  </button>{' '}
                  to see all courses.
                </p>
              </div>
            )}
          </div>

          {/* Right: sidebar */}
          <aside className="space-y-6">
            {/* Related categories */}
            <div className="rounded-[1.75rem] border border-border bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-text-tertiary dark:text-slate-400">
                Explore more topics
              </p>
              <h3 className="mt-2 text-base font-bold text-text-primary dark:text-slate-100">
                Related categories
              </h3>
              <div className="mt-4 space-y-2">
                {relatedCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => navigate(`/workshop-academy/category/${cat.slug}`)}
                    className="group flex w-full items-center gap-3 rounded-xl border border-border bg-surface-secondary px-4 py-3.5 text-left transition-all duration-200 hover:border-primary/30 hover:bg-white dark:border-slate-800 dark:bg-slate-800/60 dark:hover:bg-slate-800"
                  >
                    <span className="text-lg" aria-hidden="true">{cat.icon}</span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-text-primary dark:text-slate-100">
                        {cat.name}
                      </p>
                    </div>
                    <ArrowRight size={14} className="shrink-0 text-text-tertiary transition-transform duration-200 group-hover:translate-x-0.5 dark:text-slate-500" />
                  </button>
                ))}
              </div>
              <Link
                to="/workshop-academy"
                className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
              >
                View all categories
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* Academy CTA */}
            <div className="rounded-[1.75rem] bg-slate-950 p-6 text-white dark:bg-slate-900">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">
                Workshop Academy
              </p>
              <h3 className="mt-3 text-lg font-bold text-white">
                Your progress is always saved
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                Pick up exactly where you left off, across any course or lesson.
              </p>
              <Link
                to="/workshop-academy"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-primary-dark"
              >
                Browse all courses
                <ArrowRight size={14} />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
