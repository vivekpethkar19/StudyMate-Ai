import { useState, useMemo } from 'react';
import {
  PenLine,
  Sparkles,
  Trash2,
  BookOpen,
  CheckCircle2,
  ArrowUpRight,
  AlertTriangle,
} from 'lucide-react';
import { aiApi } from '../services/api.js';
import { useStudy } from '../context/StudyContext.jsx';
import { EXAMPLE_ANSWER, INPUT_LIMITS } from '../data/examples.js';
import { Card } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { LoadingSkeleton } from '../components/ui/LoadingSkeleton.jsx';
import { SegmentedControl } from '../components/features/SegmentedControl.jsx';
import { OutputCard } from '../components/features/OutputCard.jsx';
import { ErrorBanner } from '../components/features/ErrorBanner.jsx';

export function AnswerImproverPage() {
  const { settings, addHistoryItem, showToast } = useStudy();
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [targetLength, setTargetLength] = useState(settings.defaultAnswerLength || 'Medium');
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const copyText = useMemo(() => {
    if (!result) return '';
    return [
      result.improvedAnswer,
      '',
      'Main Improvements:',
      ...result.mainImprovements.map((i) => `- ${i}`),
      ...(result.suggestions?.length
        ? ['', 'Suggestions for Further Improvement:', ...result.suggestions.map((s) => `- ${s}`)]
        : []),
      ...(result.factualNotes ? ['', `Factual Check Note:\n${result.factualNotes}`] : []),
    ].join('\n');
  }, [result]);

  const validate = () => {
    const next = {};
    const qTrim = question.trim();
    const aTrim = answer.trim();

    if (!qTrim) {
      next.question = 'Please enter the assignment or exam question.';
    } else if (qTrim.length < INPUT_LIMITS.MIN_QUESTION_LENGTH) {
      next.question = `Question must be at least ${INPUT_LIMITS.MIN_QUESTION_LENGTH} characters.`;
    } else if (qTrim.length > INPUT_LIMITS.MAX_QUESTION_LENGTH) {
      next.question = `Question must not exceed ${INPUT_LIMITS.MAX_QUESTION_LENGTH.toLocaleString()} characters.`;
    }

    if (!aTrim) {
      next.answer = 'Please enter your draft answer to improve.';
    } else if (aTrim.length < INPUT_LIMITS.MIN_ANSWER_LENGTH) {
      next.answer = `Answer must be at least ${INPUT_LIMITS.MIN_ANSWER_LENGTH} characters.`;
    } else if (aTrim.length > INPUT_LIMITS.MAX_ANSWER_LENGTH) {
      next.answer = `Answer must not exceed ${INPUT_LIMITS.MAX_ANSWER_LENGTH.toLocaleString()} characters.`;
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleGenerate = async () => {
    if (!validate()) return;

    setApiError(null);
    setLoading(true);
    try {
      const data = await aiApi.improveAnswer({
        question: question.trim(),
        answer: answer.trim(),
        targetLength,
      });
      setResult(data);
      addHistoryItem({
        type: 'improver',
        title: question.trim().slice(0, 64) + (question.trim().length > 64 ? '…' : ''),
        meta: `${targetLength} response`,
      });
      showToast('Answer improved successfully!', 'success');
    } catch (err) {
      setApiError({
        message: err.message || 'Unable to improve answer. Please try again.',
        code: err.code || 'AI_REQUEST_FAILED',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLoadExample = () => {
    setQuestion(EXAMPLE_ANSWER.question);
    setAnswer(EXAMPLE_ANSWER.answer);
    setErrors({});
    setApiError(null);
    showToast('Example question and draft answer loaded.', 'info');
  };

  const handleClear = () => {
    setQuestion('');
    setAnswer('');
    setErrors({});
    setApiError(null);
    setResult(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-[12px] bg-[#17B89B]/15 text-[#2dd4bf] border border-[#17B89B]/25 flex items-center justify-center shrink-0">
            <PenLine className="w-5 h-5" />
          </div>
          <Badge tone="teal">AI Answer Improver</Badge>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-app-primary tracking-tight pt-1">
          Make your answers better.
        </h1>
        <p className="text-sm sm:text-base text-app-secondary max-w-2xl">
          Turn rough answers into clear, structured academic responses.
        </p>
      </div>

      {/* Input form */}
      <Card className="space-y-5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="text-sm font-semibold text-app-primary">Draft Workspace</span>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" icon={BookOpen} onClick={handleLoadExample} disabled={loading}>
              Load example
            </Button>
            <Button
              variant="ghost"
              size="sm"
              icon={Trash2}
              onClick={handleClear}
              disabled={loading || (!question && !answer && !result)}
            >
              Clear
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="improver-question" className="text-xs font-semibold text-app-secondary uppercase tracking-wider">
              Question
            </label>
            <span className="text-xs font-mono text-app-muted tabular-nums">
              {question.length} / {INPUT_LIMITS.MAX_QUESTION_LENGTH.toLocaleString()}
            </span>
          </div>
          <textarea
            id="improver-question"
            value={question}
            onChange={(e) => {
              setQuestion(e.target.value);
              if (errors.question) setErrors((prev) => ({ ...prev, question: '' }));
            }}
            placeholder="Enter the exam, quiz, or homework question..."
            rows={2}
            disabled={loading}
            className={`w-full rounded-[14px] bg-app-input border px-4 py-3 text-sm text-app-primary placeholder:text-app-muted resize-y leading-relaxed transition-colors focus:outline-none focus:ring-2 focus:ring-[#17B89B]/50 disabled:opacity-60 ${
              errors.question ? 'border-rose-500/60' : 'border-app hover:border-app-strong focus:border-[#17B89B]'
            }`}
          />
          {errors.question && <p className="text-xs text-rose-400 font-medium">{errors.question}</p>}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="improver-answer" className="text-xs font-semibold text-app-secondary uppercase tracking-wider">
              Your Existing Answer
            </label>
            <span className="text-xs font-mono text-app-muted tabular-nums">
              {answer.length} / {INPUT_LIMITS.MAX_ANSWER_LENGTH.toLocaleString()}
            </span>
          </div>
          <textarea
            id="improver-answer"
            value={answer}
            onChange={(e) => {
              setAnswer(e.target.value);
              if (errors.answer) setErrors((prev) => ({ ...prev, answer: '' }));
            }}
            placeholder="Paste your rough draft answer here. StudyMate AI will preserve your meaning while sharpening grammar, clarity, structure, and academic tone..."
            rows={6}
            disabled={loading}
            className={`w-full rounded-[14px] bg-app-input border px-4 py-3.5 text-sm text-app-primary placeholder:text-app-muted resize-y min-h-[140px] leading-relaxed transition-colors focus:outline-none focus:ring-2 focus:ring-[#17B89B]/50 disabled:opacity-60 ${
              errors.answer ? 'border-rose-500/60' : 'border-app hover:border-app-strong focus:border-[#17B89B]'
            }`}
          />
          {errors.answer && <p className="text-xs text-rose-400 font-medium">{errors.answer}</p>}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2 border-t border-app">
          <SegmentedControl
            label="Target answer length"
            options={['Short', 'Medium', 'Detailed']}
            value={targetLength}
            onChange={setTargetLength}
            disabled={loading}
          />

          <Button
            size="lg"
            icon={Sparkles}
            loading={loading}
            onClick={handleGenerate}
            className="w-full sm:w-auto"
          >
            {loading ? 'Improving Answer...' : 'Improve Answer'}
          </Button>
        </div>
      </Card>

      {/* Error state */}
      {apiError && !loading && (
        <ErrorBanner
          title="Could not improve answer"
          message={apiError.message}
          code={apiError.code}
          onRetry={handleGenerate}
        />
      )}

      {/* Loading skeleton */}
      {loading && <LoadingSkeleton label="Refining clarity, grammar, and academic structure..." />}

      {/* Result */}
      {result && !loading && (
        <OutputCard
          title="Improved Academic Answer"
          subtitle={`Tailored to ${targetLength.toLowerCase()} response length`}
          badge={<Badge tone="teal">{targetLength}</Badge>}
          copyText={copyText}
          onRegenerate={handleGenerate}
          isRegenerating={loading}
        >
          {/* Factual warning if the AI flagged inaccuracies */}
          {result.factualNotes && result.factualNotes.trim() && (
            <div className="rounded-[14px] border border-[#F59E0B]/40 bg-[#F59E0B]/10 p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#fbbf24] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#fcd34d]">
                  Factual Accuracy Note
                </h3>
                <p className="text-sm text-app-primary leading-relaxed">{result.factualNotes}</p>
              </div>
            </div>
          )}

          {/* Main improved answer */}
          <div className="rounded-[16px] bg-app-input border border-[#17B89B]/25 p-5 space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5eead4]">
              Refined Response
            </h3>
            <div className="text-sm sm:text-[15px] text-app-primary leading-relaxed whitespace-pre-line">
              {result.improvedAnswer}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Main improvements made */}
            <div className="rounded-[14px] bg-app-input border border-app p-4 space-y-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2dd4bf]" />
                <h3 className="text-sm font-semibold text-app-primary">Main Improvements Made</h3>
              </div>
              <ul className="space-y-2">
                {result.mainImprovements.map((item, idx) => (
                  <li key={idx} className="text-xs sm:text-sm text-app-secondary leading-relaxed flex items-start gap-2">
                    <span className="text-[#2dd4bf] mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Suggestions */}
            <div className="rounded-[14px] bg-app-input border border-app p-4 space-y-3">
              <div className="flex items-center gap-2">
                <ArrowUpRight className="w-4 h-4 text-[#74c0fc]" />
                <h3 className="text-sm font-semibold text-app-primary">Suggestions to Go Further</h3>
              </div>
              {result.suggestions?.length > 0 ? (
                <ul className="space-y-2">
                  {result.suggestions.map((tip, idx) => (
                    <li key={idx} className="text-xs sm:text-sm text-app-secondary leading-relaxed flex items-start gap-2">
                      <span className="text-[#74c0fc] mt-1">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-app-muted">No additional changes needed — your response is strong!</p>
              )}
            </div>
          </div>
        </OutputCard>
      )}
    </div>
  );
}
