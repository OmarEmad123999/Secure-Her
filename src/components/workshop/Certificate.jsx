import React, { useState, useRef } from 'react';
import PropTypes from 'prop-types';
import { Download, Share2, Award, Shield, CheckCircle2 } from 'lucide-react';

/**
 * Certificate — premium course completion certificate
 * Supports PDF download via html2canvas + jsPDF (handled by parent via onDownloadPDF callback)
 */
const Certificate = ({
  courseTitle = '',
  courseDuration = '',
  completionDate = '',
  certificateNumber = '',
  studentName = '',
  instructorName = 'Secure Her Academy',
  onDownloadPDF,
  onShare,
  onNext,
  className = '',
  companyLogo = null,
  readOnly = false,
}) => {
  const [nameInput, setNameInput] = useState(studentName);
  const [nameError, setNameError] = useState('');
  const certificateRef = useRef(null);

  const effectiveName = readOnly ? (studentName || nameInput) : nameInput;

  const validate = () => {
    if (!effectiveName.trim()) {
      setNameError('Please enter your name to continue.');
      return false;
    }
    setNameError('');
    return true;
  };

  const handleDownload = async () => {
    if (!validate()) return;
    if (onDownloadPDF) await onDownloadPDF(effectiveName, certificateRef);
  };

  const handleShare = () => {
    if (!validate()) return;
    if (onShare) onShare(effectiveName);
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Name input */}
      {!readOnly && (
        <div className="rounded-[1.5rem] border border-border bg-surface-secondary p-6 dark:border-slate-800 dark:bg-slate-800/60">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-text-tertiary dark:text-slate-400">
            Personalise your certificate
          </p>
          <label htmlFor="cert-name" className="mt-3 block text-sm font-semibold text-text-primary dark:text-slate-100">
            Your full name <span className="text-accent">*</span>
          </label>
          <input
            id="cert-name"
            type="text"
            value={nameInput}
            onChange={(e) => {
              setNameInput(e.target.value);
              if (nameError) setNameError('');
            }}
            placeholder="Enter your full name"
            className={`mt-2 w-full rounded-xl border-2 bg-white px-4 py-3 text-sm text-text-primary placeholder:text-text-tertiary transition-colors focus:outline-none dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 ${
              nameError ? 'border-accent focus:border-accent' : 'border-border focus:border-primary dark:border-slate-700'
            }`}
          />
          {nameError && (
            <p className="mt-1.5 text-xs font-semibold text-accent">{nameError}</p>
          )}
          <p className="mt-2 text-xs text-text-tertiary dark:text-slate-500">
            This name will appear on your certificate
          </p>
        </div>
      )}

      {/* Certificate document */}
      <div
        ref={certificateRef}
        className="overflow-hidden rounded-[2rem] border border-border bg-white shadow-elevated dark:border-slate-700 dark:bg-slate-900"
      >
        {/* Header band */}
        <div className="relative overflow-hidden bg-gradient-to-r from-primary via-secondary to-primary px-8 py-10 text-center text-white">
          {/* Decorative rings */}
          <div className="pointer-events-none absolute left-6 top-6 h-20 w-20 rounded-full border border-white/15" />
          <div className="pointer-events-none absolute left-10 top-10 h-10 w-10 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute right-6 bottom-6 h-16 w-16 rounded-full border border-white/15" />
          <div className="pointer-events-none absolute right-10 bottom-10 h-8 w-8 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_60%_0%,rgba(255,255,255,0.12),transparent_50%)]" />

          <div className="relative flex flex-col items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/15 backdrop-blur-sm">
              <Award size={28} />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/70">
                Secure Her Academy
              </p>
              <h2 className="mt-1.5 text-2xl font-bold text-white md:text-3xl">
                Certificate of Completion
              </h2>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-8 py-10 text-center md:px-12 md:py-12">
          {companyLogo && (
            <img src={companyLogo} alt="Secure Her" className="mx-auto mb-8 h-10 object-contain" />
          )}

          <p className="text-sm font-semibold text-text-tertiary dark:text-slate-400">
            This certificate is proudly presented to
          </p>

          <div className="mx-auto mt-4 max-w-sm">
            <div className="border-b-2 border-primary pb-3">
              <p className="min-h-[2.5rem] text-3xl font-bold text-primary md:text-4xl">
                {effectiveName || 'Your Name'}
              </p>
            </div>
          </div>

          <p className="mx-auto mt-6 max-w-sm text-sm leading-relaxed text-text-secondary dark:text-slate-400">
            For successfully completing the course
          </p>

          <p className="mx-auto mt-3 max-w-lg text-xl font-bold leading-snug text-text-primary dark:text-slate-100 md:text-2xl">
            {courseTitle}
          </p>

          {courseDuration && (
            <p className="mt-2 text-sm text-text-tertiary dark:text-slate-400">
              {courseDuration}
            </p>
          )}

          {/* Detail strip */}
          <div className="mx-auto mt-8 grid max-w-lg grid-cols-2 gap-4 border-t border-b border-border py-6 text-left dark:border-slate-800 md:grid-cols-4">
            {completionDate && (
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-text-tertiary dark:text-slate-500">Date</p>
                <p className="mt-1 text-sm font-semibold text-text-primary dark:text-slate-100">{completionDate}</p>
              </div>
            )}
            {certificateNumber && (
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-text-tertiary dark:text-slate-500">Cert. ID</p>
                <p className="mt-1 truncate font-mono text-xs font-semibold text-text-primary dark:text-slate-100">{certificateNumber.slice(0, 16)}</p>
              </div>
            )}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-text-tertiary dark:text-slate-500">Issued by</p>
              <p className="mt-1 text-sm font-semibold text-text-primary dark:text-slate-100">Secure Her</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-text-tertiary dark:text-slate-500">Type</p>
              <p className="mt-1 text-sm font-semibold text-text-primary dark:text-slate-100">Digital</p>
            </div>
          </div>

          {/* Signatures */}
          <div className="mx-auto mt-8 grid max-w-sm grid-cols-2 gap-8">
            <div className="text-center">
              <div className="mx-auto mb-2 h-px w-full bg-border dark:bg-slate-700" />
              <p className="text-sm font-semibold text-text-primary dark:text-slate-100">{instructorName}</p>
              <p className="text-xs text-text-tertiary dark:text-slate-500">Instructor</p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-2 h-px w-full bg-border dark:bg-slate-700" />
              <p className="text-sm font-semibold text-text-primary dark:text-slate-100">Secure Her Team</p>
              <p className="text-xs text-text-tertiary dark:text-slate-500">Academy Director</p>
            </div>
          </div>
        </div>

        {/* Footer band */}
        <div className="border-t border-border bg-surface-secondary px-8 py-4 text-center dark:border-slate-800 dark:bg-slate-800/60">
          <div className="flex items-center justify-center gap-2 text-xs text-text-tertiary dark:text-slate-500">
            <Shield size={13} />
            This certificate verifies successful completion of the above course by Secure Her Academy.
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="space-y-3">
        <button
          onClick={handleDownload}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-md"
        >
          <Download size={18} />
          Download Certificate (PDF)
        </button>

        <div className="flex gap-3">
          {onShare && (
            <button
              onClick={handleShare}
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-border bg-surface-secondary py-3 text-sm font-semibold text-text-primary transition-all duration-200 hover:border-primary/30 hover:bg-white dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              <Share2 size={16} />
              Share
            </button>
          )}
          {onNext && (
            <button
              onClick={onNext}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-secondary py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-secondary-dark"
            >
              Next step
            </button>
          )}
        </div>
      </div>

      {/* Tips */}
      <div className="rounded-2xl border border-border bg-surface-secondary px-5 py-5 dark:border-slate-800 dark:bg-slate-800/50">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-text-tertiary dark:text-slate-400">
          What to do next
        </p>
        <ul className="mt-3 space-y-2">
          {[
            'Download your certificate and keep it safe',
            'Share your achievement with your network',
            'Add this to your resume or portfolio',
            'Explore more courses to expand your skills',
          ].map((tip) => (
            <li key={tip} className="flex items-start gap-2.5 text-sm text-text-secondary dark:text-slate-300">
              <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-500" />
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

Certificate.propTypes = {
  courseTitle: PropTypes.string,
  courseDuration: PropTypes.string,
  completionDate: PropTypes.string,
  certificateNumber: PropTypes.string,
  studentName: PropTypes.string,
  instructorName: PropTypes.string,
  onDownloadPDF: PropTypes.func,
  onShare: PropTypes.func,
  onNext: PropTypes.func,
  className: PropTypes.string,
  companyLogo: PropTypes.string,
  readOnly: PropTypes.bool,
};

export default Certificate;
