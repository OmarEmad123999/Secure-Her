import React from 'react';
import PropTypes from 'prop-types';
import { CheckCircle2, XCircle, RotateCw, ArrowRight, Trophy } from 'lucide-react';

/**
 * QuizResult — premium quiz results summary component
 */
const QuizResult = ({
  score = 0,
  totalQuestions = 0,
  passingScore = 70,
  feedback = '',
  answers = [],
  onContinue,
  onRetry,
  onViewAnswers,
  className = '',
}) => {
  const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
  const isPassed = percentage >= passingScore;
  const correctAnswers = answers.filter((a) => a.isCorrect).length;

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Score hero */}
      <div className={`relative overflow-hidden rounded-[2rem] border-2 px-8 py-10 text-center ${
        isPassed
          ? 'border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 dark:border-emerald-500/25 dark:bg-gradient-to-br dark:from-emerald-500/8 dark:to-teal-500/8'
          : 'border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 dark:border-amber-500/25 dark:bg-gradient-to-br dark:from-amber-500/8 dark:to-orange-500/8'
      }`}>
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/40 blur-2xl dark:bg-white/5" />
        <div className="pointer-events-none absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-white/40 blur-2xl dark:bg-white/5" />

        <div className="relative">
          {/* Icon */}
          <div className={`mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-4 ${
            isPassed
              ? 'border-emerald-200 bg-white text-emerald-500 dark:border-emerald-500/30 dark:bg-slate-900'
              : 'border-amber-200 bg-white text-amber-500 dark:border-amber-500/30 dark:bg-slate-900'
          }`}>
            {percentage === 100
              ? <Trophy size={36} />
              : isPassed
              ? <CheckCircle2 size={36} />
              : <XCircle size={36} />
            }
          </div>

          {/* Score */}
          <p className={`text-6xl font-bold tabular-nums ${
            isPassed ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'
          }`}>
            {percentage}%
          </p>

          <p className={`mt-2 text-xl font-bold ${
            isPassed ? 'text-emerald-800 dark:text-emerald-200' : 'text-amber-800 dark:text-amber-200'
          }`}>
            {percentage === 100
              ? 'Perfect score!'
              : isPassed
              ? 'Great work — you passed!'
              : 'Keep going — you\'ve got this'}
          </p>

          {feedback && (
            <p className={`mx-auto mt-3 max-w-md text-sm leading-relaxed ${
              isPassed ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'
            }`}>
              {feedback}
            </p>
          )}

          {/* Stats row */}
          <div className="mx-auto mt-8 grid max-w-xs grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/80 px-4 py-4 dark:bg-slate-900/80">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-text-tertiary dark:text-slate-400">Correct</p>
              <p className="mt-1 text-2xl font-bold text-emerald-600 dark:text-emerald-400">{correctAnswers}</p>
            </div>
            <div className="rounded-2xl bg-white/80 px-4 py-4 dark:bg-slate-900/80">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-text-tertiary dark:text-slate-400">Total</p>
              <p className="mt-1 text-2xl font-bold text-text-primary dark:text-slate-100">{totalQuestions}</p>
            </div>
          </div>

          {/* Pass badge */}
          <div className="mt-5 flex justify-center">
            <span className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold uppercase tracking-[0.18em] ${
              isPassed
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                : 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300'
            }`}>
              {isPassed ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
              {isPassed ? 'Passed' : `${passingScore}% required to pass`}
            </span>
          </div>
        </div>
      </div>

      {/* Per-question summary */}
      {answers.length > 0 && (
        <div className="rounded-[1.75rem] border border-border bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-text-tertiary dark:text-slate-400">
            Question breakdown
          </p>
          <div className="space-y-2">
            {answers.map((answer, index) => (
              <div
                key={index}
                className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 ${
                  answer.isCorrect
                    ? 'bg-emerald-50 dark:bg-emerald-500/8'
                    : 'bg-rose-50 dark:bg-rose-500/8'
                }`}
              >
                <span className="text-sm font-medium text-text-secondary dark:text-slate-300">
                  Question {index + 1}
                </span>
                <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                  answer.isCorrect
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'text-rose-700 dark:text-rose-300'
                }`}>
                  {answer.isCorrect ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                  {answer.isCorrect ? 'Correct' : 'Incorrect'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="space-y-3">
        {onContinue && (
          <button
            onClick={onContinue}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-md"
          >
            Continue to next lesson
            <ArrowRight size={18} />
          </button>
        )}
        {onRetry && !isPassed && (
          <button
            onClick={onRetry}
            className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-amber-200 bg-amber-50 py-3.5 text-sm font-bold text-amber-700 transition-all duration-200 hover:bg-amber-100 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-500/15"
          >
            <RotateCw size={16} />
            Retry quiz
          </button>
        )}
        {onViewAnswers && (
          <button
            onClick={onViewAnswers}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-border bg-surface-secondary py-3.5 text-sm font-bold text-text-primary transition-all duration-200 hover:border-primary/30 hover:bg-white dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            Review answers
          </button>
        )}
      </div>

      <p className="text-center text-xs text-text-tertiary dark:text-slate-500">
        {isPassed
          ? 'This lesson is now marked complete. Keep up the momentum.'
          : 'Review the lesson material, then retry when you feel ready.'}
      </p>
    </div>
  );
};

QuizResult.propTypes = {
  score: PropTypes.number,
  totalQuestions: PropTypes.number,
  passingScore: PropTypes.number,
  feedback: PropTypes.string,
  answers: PropTypes.arrayOf(PropTypes.shape({ isCorrect: PropTypes.bool })),
  onContinue: PropTypes.func,
  onRetry: PropTypes.func,
  onViewAnswers: PropTypes.func,
  className: PropTypes.string,
};

export default QuizResult;
