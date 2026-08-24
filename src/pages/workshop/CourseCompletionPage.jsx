import React, { useMemo } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { ArrowLeft, ArrowRight, Award, BookOpen, CheckCircle2, Trophy } from 'lucide-react';
import Certificate from '../../components/workshop/Certificate';
import { getCourseBySlug, getCourseLessons } from '../../lib/workshopData';
import {
  getCourseProgress,
  setCertificateId,
  markCourseComplete,
  createCertificateId,
  getCompletedLessonCount,
} from '../../lib/workshopProgress';

export default function CourseCompletionPage() {
  const { courseSlug } = useParams();
  const navigate = useNavigate();

  const course = getCourseBySlug(courseSlug);
  const progress = course ? getCourseProgress(course.id) : null;
  const lessons = useMemo(() => (course ? getCourseLessons(course) : []), [course]);
  const totalLessons = lessons.length;
  const completedLessons = course ? getCompletedLessonCount(course.id) : 0;
  const isComplete = completedLessons === totalLessons && totalLessons > 0;
  const certificate = progress?.certificate;

  const completionDate = certificate?.createdAt
    ? new Date(certificate.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : isComplete
    ? new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : null;

  const handleDownloadPDF = async (studentName, certificateRef) => {
    if (!course || !certificateRef?.current) return;
    const certificateId = certificate?.id || createCertificateId(course.id);
    const certData = {
      id: certificateId,
      studentName,
      courseTitle: course.title,
      courseDuration: course.duration,
      completionDate: completionDate || new Date().toLocaleDateString(),
      createdAt: new Date().toISOString(),
    };
    setCertificateId(course.id, certData);
    if (!progress?.completedAt) markCourseComplete(course.id, certData);
    const canvas = await html2canvas(certificateRef.current, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
    pdf.addImage(imgData, 'PNG', 0, 0, pdf.internal.pageSize.getWidth(), pdf.internal.pageSize.getHeight());
    pdf.save(`${course.slug}-certificate.pdf`);
  };

  /* ── 404 ── */
  if (!course) {
    return (
      <div className="bg-[#f7f7fc] pb-20 transition-colors dark:bg-slate-950">
        <div className="container-base px-6 py-20 md:px-8">
          <div className="mx-auto max-w-md rounded-[2rem] border border-border bg-white p-10 text-center shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-3xl bg-primary/10 text-primary">
              <BookOpen size={24} />
            </div>
            <h1 className="text-2xl font-bold text-text-primary dark:text-slate-100">Course not found</h1>
            <p className="mt-3 text-sm text-text-secondary dark:text-slate-300">
              This course doesn't exist or may have been removed.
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
      <div className="container-base px-6 pt-8 md:px-8">
        {/* ── Breadcrumb ── */}
        <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-text-tertiary dark:text-slate-500" aria-label="Breadcrumb">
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
          <span className="font-semibold text-text-primary dark:text-slate-200">Completion</span>
        </nav>

        <div className="grid gap-8 xl:grid-cols-[1fr_340px]">
          {/* ── Left: celebration + certificate ── */}
          <div className="space-y-6">
            {/* Success / incomplete banner */}
            {isComplete ? (
              <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary via-secondary to-primary px-8 py-10 text-white shadow-elevated">
                {/* Decorative */}
                <div className="pointer-events-none absolute right-0 top-0 h-48 w-48 -translate-y-1/3 translate-x-1/3 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute bottom-0 left-8 h-32 w-32 translate-y-1/2 rounded-full bg-white/10 blur-2xl" />

                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-7">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15">
                    <Trophy size={32} />
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/12 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white/80 backdrop-blur-sm">
                      <Award size={12} />
                      Course complete
                    </div>
                    <h1 className="mt-3 text-2xl font-bold text-white md:text-3xl">
                      Congratulations — you finished!
                    </h1>
                    <p className="mt-2 text-base leading-7 text-white/80">
                      <span className="font-bold text-white">{course.title}</span> is complete.
                      Generate your official Secure Her certificate below.
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/12 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm">
                        <CheckCircle2 size={15} />
                        {completedLessons} of {totalLessons} lessons
                      </div>
                      {completionDate && (
                        <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/12 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm">
                          Completed {completionDate}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-[2rem] border-2 border-amber-200 bg-amber-50 px-6 py-6 dark:border-amber-500/25 dark:bg-amber-500/8">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400">
                    <BookOpen size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-amber-900 dark:text-amber-200">
                      Course not yet complete
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-amber-800 dark:text-amber-300">
                      You've completed {completedLessons} of {totalLessons} lessons. Finish all lessons
                      to unlock your certificate.
                    </p>
                    <button
                      onClick={() => navigate(`/workshop-academy/course/${course.slug}`)}
                      className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-amber-700 transition-colors hover:text-amber-900 dark:text-amber-300 dark:hover:text-amber-100"
                    >
                      Continue course
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Certificate */}
            <div className="rounded-[2rem] border border-border bg-white p-6 shadow-soft transition-colors dark:border-slate-800 dark:bg-slate-900 md:p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-text-tertiary dark:text-slate-400">
                Your certificate
              </p>
              <h2 className="mt-2 text-xl font-bold text-text-primary dark:text-slate-100">
                Official Certificate of Completion
              </h2>
              <p className="mt-1 text-sm text-text-secondary dark:text-slate-300">
                Enter your name, then download your personalized certificate as a PDF.
              </p>

              <div className="mt-6">
                <Certificate
                  courseTitle={course.title}
                  courseDuration={course.duration}
                  completionDate={completionDate || new Date().toLocaleDateString()}
                  certificateNumber={certificate?.id || createCertificateId(course.id)}
                  studentName={certificate?.studentName || ''}
                  instructorName={course.instructor || 'Secure Her Academy'}
                  onDownloadPDF={handleDownloadPDF}
                />
              </div>
            </div>
          </div>

          {/* ── Right: sidebar ── */}
          <aside className="space-y-5">
            {/* Summary */}
            <div className="rounded-[1.75rem] border border-border bg-white p-6 shadow-soft transition-colors dark:border-slate-800 dark:bg-slate-900">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-text-tertiary dark:text-slate-400">
                Course summary
              </p>
              <div className="mt-4 space-y-2 text-sm">
                {[
                  { label: 'Course', value: course.title },
                  { label: 'Duration', value: course.duration || '—' },
                  { label: 'Lessons', value: `${completedLessons} / ${totalLessons}` },
                  { label: 'Status', value: isComplete ? 'Complete' : 'In progress' },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex items-start justify-between gap-3 rounded-xl border border-border bg-surface-secondary px-4 py-3 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <span className="shrink-0 text-text-secondary dark:text-slate-400">{label}</span>
                    <span className="text-right font-semibold text-text-primary dark:text-slate-100">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button
                onClick={() => navigate(`/workshop-academy/course/${course.slug}`)}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-border bg-white px-5 py-3 text-sm font-semibold text-text-primary shadow-soft transition-all duration-200 hover:border-primary/30 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
              >
                <ArrowLeft size={15} />
                Back to course
              </button>
              <button
                onClick={() => navigate('/workshop-academy')}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700"
              >
                Explore more courses
                <ArrowRight size={15} />
              </button>
            </div>

            {/* What's next */}
            <div className="rounded-[1.75rem] border border-border bg-white p-6 shadow-soft transition-colors dark:border-slate-800 dark:bg-slate-900">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-text-tertiary dark:text-slate-400">
                What's next
              </p>
              <ul className="mt-4 space-y-3">
                {[
                  'Download and save your certificate',
                  'Share your achievement',
                  'Explore related courses',
                  'Build on your new skills',
                ].map((step) => (
                  <li key={step} className="flex items-start gap-2.5 text-sm text-text-secondary dark:text-slate-300">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-500" />
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
