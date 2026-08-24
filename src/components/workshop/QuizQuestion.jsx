import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { CheckCircle2, XCircle } from 'lucide-react';

/**
 * QuizQuestion — premium interactive quiz question component
 */
const QuizQuestion = ({
  questionId,
  questionNumber = 1,
  totalQuestions = 1,
  questionText = '',
  options = [],
  selectedOption = null,
  onSelectOption,
  onSubmit,
  isSubmitted = false,
  isLoading = false,
  className = '',
  showExplanation = false,
}) => {
  const [localSelected, setLocalSelected] = useState(selectedOption);

  useEffect(() => {
    setLocalSelected(selectedOption);
  }, [selectedOption, questionId]);

  const handleOptionClick = (optionId) => {
    if (!isSubmitted) {
      setLocalSelected(optionId);
      if (onSelectOption) onSelectOption(optionId);
    }
  };

  const handleSubmit = () => {
    if (localSelected && onSubmit) {
      onSubmit(questionId, localSelected);
    }
  };

  const normalizedOptions = options.map((option, index) => {
    if (typeof option === 'string') {
      return { id: `option-${index}`, text: option, isCorrect: false, explanation: '' };
    }
    return {
      id: option.id || `option-${index}`,
      text: option.text,
      isCorrect: Boolean(option.isCorrect),
      explanation: option.explanation || '',
    };
  });

  const correctOption = normalizedOptions.find((o) => o.isCorrect);
  const selectedOptionData = normalizedOptions.find((o) => o.id === localSelected);
  const isAnswerCorrect = isSubmitted && localSelected === correctOption?.id;

  const progressPct = Math.round(((questionNumber - 1) / totalQuestions) * 100);

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Progress strip */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-text-tertiary dark:text-slate-400">
            Question {questionNumber} of {totalQuestions}
          </span>
          <span className="text-[11px] font-bold tabular-nums text-primary">
            {progressPct}% complete
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-border dark:bg-slate-700">
          <div
            className="h-full rounded-full bg-gradient-primary transition-[width] duration-500 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="rounded-[1.5rem] border border-border bg-surface-secondary px-6 py-6 dark:border-slate-800 dark:bg-slate-800/60">
        <p className="text-xl font-bold leading-snug text-text-primary dark:text-slate-100 md:text-2xl">
          {questionText}
        </p>
      </div>

      {/* Options */}
      <div className="space-y-3">
        {normalizedOptions.map((option, index) => {
          const isSelected = localSelected === option.id;
          const isCorrect = isSubmitted && option.isCorrect;
          const isWrong = isSubmitted && isSelected && !option.isCorrect;

          let stateClasses = '';
          let letterClasses = '';
          let feedbackIcon = null;

          if (isCorrect) {
            stateClasses = 'border-emerald-400 bg-emerald-50 dark:border-emerald-500/40 dark:bg-emerald-500/10';
            letterClasses = 'bg-emerald-500 text-white';
            feedbackIcon = <CheckCircle2 size={18} />;
          } else if (isWrong) {
            stateClasses = 'border-rose-400 bg-rose-50 dark:border-rose-500/40 dark:bg-rose-500/10';
            letterClasses = 'bg-rose-500 text-white';
            feedbackIcon = <XCircle size={18} />;
          } else if (isSelected) {
            stateClasses = 'border-primary bg-primary/6 dark:border-primary/60 dark:bg-primary/12';
            letterClasses = 'bg-primary text-white';
          } else {
            stateClasses = `border-border bg-white dark:border-slate-800 dark:bg-slate-900/60 ${
              !isSubmitted ? 'hover:border-primary/40 hover:bg-primary/3 hover:-translate-y-px dark:hover:border-primary/35 dark:hover:bg-primary/8' : ''
            }`;
            letterClasses = 'bg-surface-secondary text-text-secondary dark:bg-slate-800 dark:text-slate-300';
          }

          return (
            <button
              key={option.id}
              onClick={() => handleOptionClick(option.id)}
              disabled={isSubmitted || isLoading}
              className={`w-full rounded-2xl border-2 p-4 text-left transition-all duration-200 ${stateClasses} ${isSubmitted ? 'cursor-default' : 'cursor-pointer'}`}
            >
              <div className="flex items-start gap-4">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors duration-200 ${letterClasses}`}>
                  {feedbackIcon || String.fromCharCode(65 + index)}
                </div>
                <div className="flex-1 pt-1.5">
                  <p className={`text-sm font-semibold leading-snug md:text-base ${
                    isCorrect ? 'text-emerald-800 dark:text-emerald-200'
                    : isWrong ? 'text-rose-800 dark:text-rose-200'
                    : 'text-text-primary dark:text-slate-100'
                  }`}>
                    {option.text}
                  </p>
                  {showExplanation && isSubmitted && (isCorrect || isWrong) && option.explanation && (
                    <p className={`mt-2 text-sm leading-relaxed ${
                      isCorrect ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'
                    }`}>
                      {option.explanation}
                    </p>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Feedback banner after submit */}
      {isSubmitted && (
        <div className={`rounded-2xl border-2 px-5 py-4 ${
          isAnswerCorrect
            ? 'border-emerald-300 bg-emerald-50 dark:border-emerald-500/30 dark:bg-emerald-500/8'
            : 'border-rose-300 bg-rose-50 dark:border-rose-500/30 dark:bg-rose-500/8'
        }`}>
          <div className="flex items-start gap-3">
            <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
              isAnswerCorrect ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
            }`}>
              {isAnswerCorrect ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
            </div>
            <div>
              <p className={`font-bold ${
                isAnswerCorrect ? 'text-emerald-800 dark:text-emerald-200' : 'text-rose-800 dark:text-rose-200'
              }`}>
                {isAnswerCorrect ? 'Correct!' : 'Not quite right'}
              </p>
              {!isAnswerCorrect && correctOption && (
                <p className={`mt-1 text-sm ${
                  isAnswerCorrect ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'
                }`}>
                  Correct answer: <span className="font-semibold">{correctOption.text}</span>
                </p>
              )}
              {selectedOptionData?.explanation && (
                <p className={`mt-1.5 text-sm leading-relaxed ${
                  isAnswerCorrect ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'
                }`}>
                  {selectedOptionData.explanation}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Submit */}
      {!isSubmitted && (
        <button
          onClick={handleSubmit}
          disabled={!localSelected || isLoading}
          className={`w-full rounded-full py-3.5 text-sm font-bold tracking-wide transition-all duration-200 ${
            localSelected && !isLoading
              ? 'bg-primary text-white shadow-sm hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-md'
              : 'cursor-not-allowed bg-surface-secondary text-text-tertiary dark:bg-slate-800 dark:text-slate-500'
          }`}
        >
          {isLoading ? 'Checking…' : 'Submit Answer'}
        </button>
      )}
    </div>
  );
};

QuizQuestion.propTypes = {
  questionId: PropTypes.string.isRequired,
  questionNumber: PropTypes.number,
  totalQuestions: PropTypes.number,
  questionText: PropTypes.string,
  options: PropTypes.array,
  selectedOption: PropTypes.string,
  onSelectOption: PropTypes.func,
  onSubmit: PropTypes.func,
  isSubmitted: PropTypes.bool,
  isLoading: PropTypes.bool,
  className: PropTypes.string,
  showExplanation: PropTypes.bool,
};

export default QuizQuestion;
