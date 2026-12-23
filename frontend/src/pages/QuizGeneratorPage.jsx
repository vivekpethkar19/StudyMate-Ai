import { useState, useMemo } from 'react';
import {
  Brain,
  Sparkles,
  Trash2,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Trophy,
  PlusCircle,
} from 'lucide-react';
import { aiApi } from '../services/api.js';
import { useStudy } from '../context/StudyContext.jsx';
import { EXAMPLE_QUIZ_NOTES, INPUT_LIMITS } from '../data/examples.js';
import { Card } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { LoadingSkeleton } from '../components/ui/LoadingSkeleton.jsx';
import { SegmentedControl } from '../components/features/SegmentedControl.jsx';
import { ErrorBanner } from '../components/features/ErrorBanner.jsx';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function QuizGeneratorPage() {
  const { settings, addHistoryItem, showToast } = useStudy();
  const [notes, setNotes] = useState('');
  const [questionCount, setQuestionCount] = useState(settings.defaultQuizCount || 5);
  const [difficulty, setDifficulty] = useState(settings.defaultQuizDifficulty || 'Medium');
  const [validationError, setValidationError] = useState('');
  const [apiError, setApiError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Active quiz state
  const [quiz, setQuiz] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({}); // { [questionId]: optionIndex }
  const [submitted, setSubmitted] = useState(false);

  const charCount = notes.length;
  const isOverLimit = charCount > INPUT_LIMITS.MAX_NOTES_LENGTH;

  const validate = (value) => {
    const trimmed = value.trim();
    if (!trimmed) return 'Please paste your study notes to generate quiz questions.';
    if (trimmed.length < INPUT_LIMITS.MIN_NOTES_LENGTH) {
      return `Please enter at least ${INPUT_LIMITS.MIN_NOTES_LENGTH} characters of study notes.`;
    }
    if (trimmed.length > INPUT_LIMITS.MAX_NOTES_LENGTH) {
      return `Your notes exceed the maximum limit of ${INPUT_LIMITS.MAX_NOTES_LENGTH.toLocaleString()} characters.`;
    }
    return '';
  };

  const handleGenerate = async () => {
    const errorMsg = validate(notes);
    if (errorMsg) {
      setValidationError(errorMsg);
      return;
    }

    setValidationError('');
    setApiError(null);
    setLoading(true);
    setQuiz(null);
    setSelectedAnswers({});
    setCurrentIndex(0);
    setSubmitted(false);

    try {
      const data = await aiApi.generateQuiz({
        notes: notes.trim(),
        questionCount: Number(questionCount),
        difficulty,
      });
      setQuiz(data);
      addHistoryItem({
        type: 'quiz',
        title: data.title,
        meta: `${data.questions.length} Qs · ${data.difficulty}`,
      });
      showToast(`Generated ${data.questions.length}-question ${data.difficulty} quiz!`, 'success');
    } catch (err) {
      setApiError({
        message: err.message || 'Unable to generate quiz. Please try again.',
        code: err.code || 'AI_REQUEST_FAILED',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOption = (questionId, optionIndex) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleSubmitQuiz = () => {
    if (!quiz) return;
    const answeredCount = Object.keys(selectedAnswers).length;
    if (answeredCount < quiz.questions.length) {
      showToast(
        `Please answer all ${quiz.questions.length} questions before submitting (${answeredCount}/${quiz.questions.length} answered).`,
        'info'
      );
      return;
    }
    setSubmitted(true);
    showToast('Quiz submitted! Check your results below.', 'success');
  };

  const handleRetakeQuiz = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setSubmitted(false);
  };

  const handleNewQuiz = () => {
    setQuiz(null);
    setSelectedAnswers({});
    setCurrentIndex(0);
    setSubmitted(false);
  };

  const handleLoadExample = () => {
    setNotes(EXAMPLE_QUIZ_NOTES);
    setValidationError('');
    setApiError(null);
    showToast('Example HTTP notes loaded.', 'info');
  };

  const handleClear = () => {
    setNotes('');
    setValidationError('');
    setApiError(null);
    handleNewQuiz();
  };

  // Reliable index-based evaluation (never depends on matching option display strings)
  const scoreReport = useMemo(() => {
    if (!quiz || !submitted) return null;
    let correct = 0;
    const details = quiz.questions.map((q) => {
      const chosenIndex = selectedAnswers[q.id];
      const isCorrect = Number.isInteger(chosenIndex) && chosenIndex === q.correctOptionIndex;
      if (isCorrect) correct += 1;
      return { question: q, chosenIndex, isCorrect };
    });
    const total = quiz.questions.length;
    const incorrect = total - correct;
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { correct, incorrect, total, percentage, details };
  }, [quiz, submitted, selectedAnswers]);

  const currentQuestion = quiz?.questions[currentIndex];
  const answeredCount = quiz ? Object.keys(selectedAnswers).length : 0;
  const progressPercent = quiz ? Math.round((answeredCount / quiz.questions.length) * 100) : 0;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-[12px] bg-[#3185FF]/15 text-[#60a5fa] border border-[#3185FF]/25 flex items-center justify-center shrink-0">
            <Brain className="w-5 h-5" />
          </div>
          <Badge tone="blue">AI Quiz Generator</Badge>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-app-primary tracking-tight pt-1">
          Test your knowledge.
        </h1>
        <p className="text-sm sm:text-base text-app-secondary max-w-2xl">
          Create practice questions directly from your study notes.
        </p>
      </div>

      {/* Input form */}
      {!quiz && (
        <Card className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="quiz-notes" className="text-sm font-semibold text-app-primary">
              Source Study Notes
            </label>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" icon={BookOpen} onClick={handleLoadExample} disabled={loading}>
                Example notes
              </Button>
              <Button variant="ghost" size="sm" icon={Trash2} onClick={handleClear} disabled={loading || !notes}>
                Clear
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <textarea
              id="quiz-notes"
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                if (validationError) setValidationError('');
              }}
              placeholder="Paste the notes, chapter summary, or topic material you want to be quizzed on..."
              rows={7}
              disabled={loading}
              className={`w-full rounded-[14px] bg-app-input border px-4 py-3.5 text-sm text-app-primary placeholder:text-app-muted resize-y min-h-[160px] leading-relaxed transition-colors focus:outline-none focus:ring-2 focus:ring-[#3185FF]/50 disabled:opacity-60 ${
                validationError || isOverLimit
                  ? 'border-rose-500/60'
                  : 'border-app hover:border-app-strong focus:border-[#3185FF]'
              }`}
            />

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className={validationError ? 'text-rose-400 font-medium' : 'text-app-muted'}>
                {validationError || 'Questions are generated strictly from the notes you provide.'}
              </span>
              <span className={`font-mono tabular-nums ${isOverLimit ? 'text-rose-400 font-semibold' : 'text-app-muted'}`}>
                {charCount.toLocaleString()} / {INPUT_LIMITS.MAX_NOTES_LENGTH.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pt-1 border-t border-app">
            <div className="flex flex-wrap items-start gap-6">
              <SegmentedControl
                label="Number of questions"
                options={[
                  { label: '5 Questions', value: 5 },
                  { label: '10 Questions', value: 10 },
                  { label: '15 Questions', value: 15 },
                ]}
                value={questionCount}
                onChange={setQuestionCount}
                disabled={loading}
              />

              <SegmentedControl
                label="Difficulty"
                options={['Easy', 'Medium', 'Hard']}
                value={difficulty}
                onChange={setDifficulty}
                disabled={loading}
              />
            </div>

            <Button
              size="lg"
              icon={Sparkles}
              loading={loading}
              onClick={handleGenerate}
              disabled={isOverLimit}
              className="w-full md:w-auto shrink-0"
            >
              {loading ? 'Generating Quiz...' : 'Generate Quiz'}
            </Button>
          </div>
        </Card>
      )}

      {/* Error state */}
      {apiError && !loading && (
        <ErrorBanner
          title="Could not generate quiz"
          message={apiError.message}
          code={apiError.code}
          onRetry={handleGenerate}
        />
      )}

      {/* Loading skeleton */}
      {loading && <LoadingSkeleton label={`Building ${questionCount} ${difficulty.toLowerCase()} practice questions...`} />}

      {/* Interactive quiz player (before submission — never reveals correct answers!) */}
      {quiz && !submitted && currentQuestion && !loading && (
        <Card className="space-y-6 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-app">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg font-bold text-app-primary">{quiz.title}</h2>
                <Badge tone="blue">{quiz.difficulty}</Badge>
              </div>
              <p className="text-xs text-app-secondary">
                Question {currentIndex + 1} of {quiz.questions.length} · {answeredCount} answered
              </p>
            </div>

            <Button variant="ghost" size="sm" icon={PlusCircle} onClick={handleNewQuiz}>
              New quiz
            </Button>
          </div>

          {/* Progress bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-app-muted">
              <span>Quiz Progress</span>
              <span className="font-mono">{progressPercent}%</span>
            </div>
            <div className="h-2 rounded-full bg-app-input overflow-hidden border border-app">
              <div
                className="h-full gradient-brand transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Quick question jump pills */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {quiz.questions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = selectedAnswers[q.id] !== undefined;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-8 h-8 rounded-[9px] text-xs font-semibold transition-all cursor-pointer border ${
                      isCurrent
                        ? 'gradient-brand text-white border-transparent shadow-sm'
                        : isAnswered
                        ? 'bg-[#3185FF]/15 text-[#74c0fc] border-[#3185FF]/35'
                        : 'bg-app-input text-app-muted border-app hover:text-app-primary'
                    }`}
                    aria-label={`Go to question ${idx + 1}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question body */}
          <div className="space-y-4">
            <h3 className="text-base sm:text-lg font-semibold text-app-primary leading-snug">
              <span className="text-[#74c0fc] mr-2 font-mono">Q{currentIndex + 1}.</span>
              {currentQuestion.question}
            </h3>

            <div className="grid grid-cols-1 gap-3" role="radiogroup" aria-label={currentQuestion.question}>
              {currentQuestion.options.map((optionText, optIdx) => {
                const isSelected = selectedAnswers[currentQuestion.id] === optIdx;
                return (
                  <button
                    key={optIdx}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectOption(currentQuestion.id, optIdx)}
                    className={`w-full text-left flex items-start gap-3.5 p-4 rounded-[14px] border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#3185FF]/15 border-[#3185FF] text-app-primary shadow-sm shadow-[#3185FF]/15'
                        : 'bg-app-input border-app text-app-secondary hover:border-app-strong hover:text-app-primary'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isSelected
                          ? 'bg-[#3185FF] text-white'
                          : 'bg-white/6 text-app-secondary border border-app'
                      }`}
                    >
                      {OPTION_LETTERS[optIdx]}
                    </span>
                    <span className="text-sm leading-relaxed flex-1">{optionText}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-app">
            <Button
              variant="secondary"
              icon={ChevronLeft}
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
            >
              Previous
            </Button>

            <div className="flex items-center gap-2.5">
              {currentIndex < quiz.questions.length - 1 ? (
                <Button
                  variant="primary"
                  onClick={() =>
                    setCurrentIndex((prev) => Math.min(quiz.questions.length - 1, prev + 1))
                  }
                >
                  Next Question
                  <ChevronRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  variant="primary"
                  icon={CheckCircle2}
                  onClick={handleSubmitQuiz}
                >
                  Submit Quiz
                </Button>
              )}
            </div>
          </div>
        </Card>
      )}

      {/* Results screen (after submission) */}
      {quiz && submitted && scoreReport && (
        <div className="space-y-6 animate-fade-in">
          <Card className="relative overflow-hidden">
            <div
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                background:
                  scoreReport.percentage >= 70
                    ? 'radial-gradient(circle at 85% 20%, rgba(23, 184, 155, 0.22), transparent 55%)'
                    : 'radial-gradient(circle at 85% 20%, rgba(121, 80, 242, 0.22), transparent 55%)',
              }}
              aria-hidden="true"
            />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-[#F59E0B]" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-app-secondary">
                    Quiz Complete
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-app-primary">
                  You scored {scoreReport.correct} / {scoreReport.total} ({scoreReport.percentage}%)
                </h2>
                <p className="text-sm text-app-secondary">
                  {scoreReport.percentage >= 80
                    ? 'Outstanding mastery! Review any tricky explanations below.'
                    : scoreReport.percentage >= 50
                    ? 'Solid effort! Check the explanations below to lock in the weak spots.'
                    : 'Good practice run. Study the explanations below and try retaking the quiz.'}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 shrink-0">
                <div className="rounded-[14px] bg-app-input border border-app px-4 py-3 text-center">
                  <p className="text-xl font-bold text-[#2dd4bf]">{scoreReport.correct}</p>
                  <p className="text-[11px] text-app-muted font-medium">Correct</p>
                </div>
                <div className="rounded-[14px] bg-app-input border border-app px-4 py-3 text-center">
                  <p className="text-xl font-bold text-rose-400">{scoreReport.incorrect}</p>
                  <p className="text-[11px] text-app-muted font-medium">Incorrect</p>
                </div>
                <div className="rounded-[14px] bg-app-input border border-app px-4 py-3 text-center">
                  <p className="text-xl font-bold text-[#74c0fc]">{scoreReport.percentage}%</p>
                  <p className="text-[11px] text-app-muted font-medium">Score</p>
                </div>
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap gap-3 pt-5 mt-5 border-t border-app">
              <Button variant="primary" icon={RotateCcw} onClick={handleRetakeQuiz}>
                Retake Quiz
              </Button>
              <Button variant="secondary" icon={PlusCircle} onClick={handleNewQuiz}>
                Generate New Quiz
              </Button>
            </div>
          </Card>

          {/* Question-by-question review */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-app-primary">Answer Breakdown & Explanations</h3>
            {scoreReport.details.map(({ question, chosenIndex, isCorrect }, idx) => (
              <Card key={question.id} className="space-y-4" padding="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h4 className="text-sm sm:text-base font-semibold text-app-primary leading-snug">
                    <span className="text-app-muted font-mono mr-2">Q{idx + 1}.</span>
                    {question.question}
                  </h4>
                  <Badge tone={isCorrect ? 'teal' : 'danger'} className="shrink-0">
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Correct
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" />
                        Incorrect
                      </>
                    )}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {question.options.map((opt, optIdx) => {
                    const isAnswer = optIdx === question.correctOptionIndex;
                    const isUserPick = optIdx === chosenIndex;
                    let classes = 'bg-app-input border-app text-app-secondary';
                    if (isAnswer) {
                      classes = 'bg-[#17B89B]/12 border-[#17B89B]/50 text-app-primary';
                    } else if (isUserPick && !isAnswer) {
                      classes = 'bg-rose-500/12 border-rose-500/50 text-app-primary';
                    }
                    return (
                      <div
                        key={optIdx}
                        className={`flex items-start gap-2.5 px-3.5 py-2.5 rounded-[11px] border text-xs sm:text-sm ${classes}`}
                      >
                        <span className="font-bold font-mono shrink-0">{OPTION_LETTERS[optIdx]}.</span>
                        <span className="flex-1 leading-relaxed">{opt}</span>
                        {isAnswer && (
                          <CheckCircle2 className="w-4 h-4 text-[#2dd4bf] shrink-0 mt-0.5" />
                        )}
                        {isUserPick && !isAnswer && (
                          <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-[12px] bg-app-secondary border border-app px-4 py-3 text-xs sm:text-sm text-app-secondary leading-relaxed">
                  <span className="font-semibold text-app-primary mr-1.5">Explanation:</span>
                  {question.explanation}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
