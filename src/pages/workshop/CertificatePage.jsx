import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { ArrowLeft, Award, BookOpen } from 'lucide-react';
import Certificate from '../../components/workshop/Certificate';
import { getCertificateById } from '../../lib/workshopProgress';
import { COURSES } from '../../lib/workshopData';

export default function CertificatePage() {
  const { certificateId } = useParams();
  const navigate = useNavigate();

  const record = getCertificateById(certificateId);
  const certificate = record?.progress?.certificate;
  const courseTitle = certificate?.courseTitle || 'Secure Her Course';
  const linkedCourse = record ? COURSES.find((c) => c.id === record.courseId) : null;

  const handleDownloadPDF = async (studentName, certificateRef) => {
    if (!certificateRef?.current) return;
    const canvas = await html2canvas(certificateRef.current, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
    pdf.addImage(imgData, 'PNG', 0, 0, pdf.internal.pageSize.getWidth(), pdf.internal.pageSize.getHeight());
    pdf.save(`${certificateId}.pdf`);
  };

  /* ── 404 ── */
  if (!record || !certificate) {
    return (
      <div className="bg-[#f7f7fc] pb-20 transition-colors dark:bg-slate-950">
        <div className="container-base px-6 py-20 md:px-8">
          <div className="mx-auto max-w-md rounded-[2rem] border border-border bg-white p-10 text-center shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-3xl bg-primary/10 text-primary">
              <Award size={24} />
            </div>
            <h1 className="text-2xl font-bold text-text-primary dark:text-slate-100">Certificate not found</h1>
            <p className="mt-3 text-sm text-text-secondary dark:text-slate-300">
              We couldn't find a certificate with that ID. It may have been issued in a different
              browser session or cleared from storage.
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
          {linkedCourse && (
            <>
              <span>/</span>
              <Link
                to={`/workshop-academy/course/${linkedCourse.slug}`}
                className="transition-colors hover:text-text-primary dark:hover:text-slate-300"
              >
                {linkedCourse.title}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="font-semibold text-text-primary dark:text-slate-200">Certificate</span>
        </nav>

        {/* ── Page header ── */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            <Award size={13} />
            Official certificate
          </div>
          <h1 className="mt-3 text-2xl font-bold text-text-primary dark:text-slate-100 md:text-3xl">
            Your Secure Her Certificate
          </h1>
          <p className="mt-2 text-sm text-text-secondary dark:text-slate-300">
            Download or share your certificate of completion for{' '}
            <span className="font-semibold text-text-primary dark:text-slate-100">{courseTitle}</span>.
          </p>
        </div>

        <div className="grid gap-8 xl:grid-cols-[1fr_320px]">
          {/* ── Certificate + download ── */}
          <div className="rounded-[2rem] border border-border bg-white p-6 shadow-soft transition-colors dark:border-slate-800 dark:bg-slate-900 md:p-8">
            <Certificate
              courseTitle={courseTitle}
              courseDuration={certificate.courseDuration}
              completionDate={certificate.completionDate}
              certificateNumber={certificate.id}
              studentName={certificate.studentName}
              instructorName="Secure Her Academy"
              onDownloadPDF={handleDownloadPDF}
              readOnly
            />
          </div>

          {/* ── Certificate details sidebar ── */}
          <aside className="space-y-5">
            {/* Details */}
            <div className="rounded-[1.75rem] border border-border bg-white p-6 shadow-soft transition-colors dark:border-slate-800 dark:bg-slate-900">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-text-tertiary dark:text-slate-400">
                Certificate details
              </p>
              <div className="mt-4 space-y-2 text-sm">
                {[
                  { label: 'ID', value: certificate.id?.slice(0, 22) + '…' },
                  { label: 'Issued to', value: certificate.studentName || '—' },
                  { label: 'Course', value: courseTitle },
                  { label: 'Completed', value: certificate.completionDate || '—' },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex items-start justify-between gap-3 rounded-xl border border-border bg-surface-secondary px-4 py-3 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <span className="shrink-0 text-text-secondary dark:text-slate-400">{label}</span>
                    <span className="break-all text-right font-semibold text-text-primary dark:text-slate-100">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="space-y-3">
              {linkedCourse && (
                <button
                  onClick={() => navigate(`/workshop-academy/course/${linkedCourse.slug}`)}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-border bg-white px-5 py-3 text-sm font-semibold text-text-primary shadow-soft transition-all duration-200 hover:border-primary/30 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                >
                  <BookOpen size={15} />
                  Back to {linkedCourse.title}
                </button>
              )}
              <button
                onClick={() => navigate('/workshop-academy')}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700"
              >
                Explore more courses
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
