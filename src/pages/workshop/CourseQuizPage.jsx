import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, HelpCircle } from 'lucide-react';
import { QuizQuestion, QuizResult } from '../../components/workshop';
import {
  getCourseBySlug,
  findLesson,
  getNextLesson,
  getCourseLessons,
} from '../../lib/workshopData';
import {
  setQuizResult,
  setLessonCompleted,
  calculateProgress,
} from '../../lib/workshopProgress';

function normalizeQuiz(quiz) {
  return quiz.map((item) => ({
    ...item,
    options: item.options.map((option, index) => {
      if (typeof option === 'string') {
        return {
          id: `${item.id}-${index}`,
          text: option,
          isCorrect: item.correct === index,
          explanation: item.explanation || '',
        };
      }
      return {
        id: option.id || `${item.id}-${index}`,
        text: option.text,
        isCorrect: option.isCorrect ?? item.correct === index,
        explanation: option.explanation || item.explanation || '',
      };
    }),
  }));
}

export default function CourseQuizPage() {
  const { courseSlug, lessonId } = useParams();
  const navigate = useNavigate();

  const course = getCourseBySlug(courseSlug);
  const lessonEntry = course && lessonId ? findLesson(course, lessonId) : null;
  const lesson = lessonEntry?.lesson;
  const quiz = lesson?.quiz ? normalizeQuiz(lesson.quiz) : [];
  const totalQuestions = quiz.length;

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);

  const currentQuestion = quiz[currentQuestionIndex];
  const score = answers.filter((a) => a.isCorrect).length;
  const nextLesson = course ? getNextLesson(course, lessonId) : null;
  const totalCourseLessons = course ? getCourseLessons(course).length : 0;
  const courseProgress = course ? calculateProgress(course.id, totalCourseLessons) : 0;

  /* ── 404 ── */
  if (!course || !lesson) {
    return (
      <div className="bg-[#f7f7fc] pb-20 transition-colors dark:bg-slate-950">
        <div className="container-base px-6 py-20 md:px-8">
          <div className="mx-auto max-w-md rounded-[2rem] border border-border bg-white p-10 text-center shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-3xl bg-primary/10 text-primary">
              <HelpCircle size={24} />
            </div>
            <h1 className="text-2xl font-bold text-text-primary dark:text-slate-100">Quiz not found</h1>
            <p className="mt-3 text-sm text-text-secondary dark:text-slate-300">
              This lesson doesn't have a quiz. Return to the course to continue.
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

  const handleAnswerSubmit = (questionId, selectedOptionId) => {
    if (!currentQuestion) return;
    const selectedOption = currentQuestion.options.find((o) => o.id === selectedOptionId);
    const isCorrect = selectedOption?.isCorrect ?? false;
    const newAnswer = {
      questionId,
      selectedOptionId,
      selectedLabel: selectedOption?.text || '',
      isCorrect,
      correctLabel: currentQuestion.options.find((o) => o.isCorrect)?.text || '',
    };
    setAnswers((prev) => {
      const updated = [...prev, newAnswer];
      return updated;
    });
    setIsSubmitted(true);
  };

  const handleNextQuestion = () => {
    setIsSubmitted(false);
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // All questions answered — finalise using functional updater to get latest state
      setAnswers((finalAnswers) => {
        const finalPct =
          totalQuestions > 0
            ? Math.round((finalAnswers.filter((a) => a.isCorrect).length / totalQuestions) * 100)
            : 0;
        const finalPassed = finalPct >= 70;
        setQuizResult(course.id, lesson.id, {
          score: finalAnswers.filter((a) => a.isCorrect).length,
          totalQuestions,
          passed: finalPassed,
          answers: finalAnswers,
          completedAt: new Date().toISOString(),
        });
        if (finalPassed) {
          setLessonCompleted(course.id, lesson.id, true);
        }
        setReviewMode(true);
        return finalAnswers;
      });
    }
  };

  const handleRetry = () => {
    setAnswers([]);
    setIsSubmitted(false);
    setReviewMode(false);
    setCurrentQuestionIndex(0);
  };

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
          <Link
            to={`/workshop-academy/course/${course.slug}/lesson/${lesson.id}`}
            className="transition-colors hover:text-text-primary dark:hover:text-slate-300"
          >
            {lesson.title}
          </Link>
          <span>/</span>
          <span className="font-semibold text-text-primary dark:text-slate-200">Quiz</span>
        </nav>

        {/* ── Page header ── */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            <HelpCircle size={13} />
            Knowledge check
          </div>
          <h1 className="mt-3 text-2xl font-bold text-text-primary dark:text-slate-100 md:text-3xl">
            {lesson.title}
          </h1>
          <p className="mt-2 text-sm text-text-secondary dark:text-slate-300">
            {reviewMode
              ? 'Here are your quiz results.'
              : 'Answer each question and submit. You need 70% or above to pass.'}
          </p>
        </div>

        <div className="grid gap-8 xl:grid-cols-[1fr_300px]">
          {/* ── Quiz / result ── */}
          <div>
            {reviewMode ? (
              <QuizResult
                score={answers.filter((a) => a.isCorrect).length}
                totalQuestions={totalQuestions}
                answers={answers}
                passingScore={70}
                onContinue={() => {
                  if (nextLesson) {
                    navigate(`/workshop-academy/course/${course.slug}/lesson/${nextLesson.id}`);
                  } else {
                    navigate(`/workshop-academy/course/${course.slug}/completion`);
                  }
                }}
                onRetry={handleRetry}
              />
            ) : (
              <div className="space-y-5">
                <QuizQuestion
                  questionId={currentQuestion.id}
                  questionNumber={currentQuestionIndex + 1}
                  totalQuestions={totalQuestions}
                  questionText={currentQuestion.question}
                  options={currentQuestion.options}
                  onSubmit={handleAnswerSubmit}
                  isSubmitted={isSubmitted}
                  showExplanation
                />

                {isSubmitted && (
                  <div className="flex justify-end">
                    <button
                      onClick={handleNextQuestion}
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-md"
                    >
                      {currentQuestionIndex < totalQuestions - 1 ? 'Next Question' : 'Finish Quiz'}
                      <ArrowLeft size={16} className="rotate-180" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ── Sidebar ── */}
          <aside className="space-y-5">
            {/* Quiz overview */}
            <div className="rounded-[1.75rem] border border-border bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-text-tertiary dark:text-slate-400">
                Quiz overview
              </p>
              <div className="mt-4 space-y-2 text-sm">
                {[
                  { label: 'Questions', value: totalQuestions },
                  { label: 'Score so far', value: `${answers.filter((a) => a.isCorrect).length} / ${answers.length}` },
                  { label: 'To pass', value: '70%' },
                  { label: 'Course progress', value: `${courseProgress}%` },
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
            </div>

            {/* Back to lesson */}
            <Link
              to={`/workshop-academy/course/${course.slug}/lesson/${lesson.id}`}
              className="flex items-center gap-2 rounded-2xl border border-border bg-white px-5 py-4 text-sm font-semibold text-text-primary shadow-soft transition-all duration-200 hover:border-primary/30 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            >
              <BookOpen size={16} className="shrink-0 text-primary" />
              Review lesson before answering
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}
