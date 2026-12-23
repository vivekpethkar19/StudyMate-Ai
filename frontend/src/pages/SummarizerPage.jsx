import { useState, useMemo } from 'react';
import {
  FileText,
  Sparkles,
  Trash2,
  BookOpen,
  CheckCircle2,
  Tag,
  BookmarkCheck,
  Lightbulb,
} from 'lucide-react';
import { aiApi } from '../services/api.js';
import { useStudy } from '../context/StudyContext.jsx';
import { EXAMPLE_NOTES, INPUT_LIMITS } from '../data/examples.js';
import { Card } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { LoadingSkeleton } from '../components/ui/LoadingSkeleton.jsx';
import { OutputCard } from '../components/features/OutputCard.jsx';
import { ErrorBanner } from '../components/features/ErrorBanner.jsx';

const formatSummaryForCopy = (summary) => {
  const sections = [
    `# ${summary.title}`,
    `\n## Overview\n${summary.overview}`,
    `\n## Main Concepts\n${summary.mainConcepts.map((c) => `- ${c}`).join('\n')}`,
    `\n## Key Points\n${summary.keyPoints.map((p) => `- ${p}`).join('\n')}`,
  ];

  if (summary.definitions?.length) {
    sections.push(
      `\n## Key Definitions\n${summary.definitions
        .map((d) => `- **${d.term}**: ${d.definition}`)
        .join('\n')}`
    );
  }

  sections.push(`\n## Important Keywords\n${summary.keywords.join(', ')}`);
  sections.push(`\n## Revision Takeaway\n${summary.revisionTakeaway}`);
  return sections.join('\n');
};

export function SummarizerPage() {
  const { addHistoryItem, showToast } = useStudy();
  const [notes, setNotes] = useState('');
  const [validationError, setValidationError] = useState('');
  const [apiError, setApiError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const charCount = notes.length;
  const isOverLimit = charCount > INPUT_LIMITS.MAX_NOTES_LENGTH;

  const copyText = useMemo(() => (result ? formatSummaryForCopy(result) : ''), [result]);

  const validate = (value) => {
    const trimmed = value.trim();
    if (!trimmed) return 'Please paste or enter your study notes before generating a summary.';
    if (trimmed.length < INPUT_LIMITS.MIN_NOTES_LENGTH) {
      return `Please enter at least ${INPUT_LIMITS.MIN_NOTES_LENGTH} characters so the AI has enough material to summarize.`;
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

    try {
      const data = await aiApi.summarizeNotes(notes.trim());
      setResult(data);
      addHistoryItem({
        type: 'summarizer',
        title: data.title,
        meta: `${data.keyPoints.length} key points`,
      });
      showToast('Summary generated successfully!', 'success');
    } catch (err) {
      setApiError({
        message: err.message || 'Unable to generate summary. Please try again.',
        code: err.code || 'AI_REQUEST_FAILED',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLoadExample = () => {
    setNotes(EXAMPLE_NOTES);
    setValidationError('');
    setApiError(null);
    showToast('Example biology notes loaded.', 'info');
  };

  const handleClear = () => {
    setNotes('');
    setValidationError('');
    setApiError(null);
    setResult(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-[12px] bg-[#7950F2]/15 text-[#9f7aea] border border-[#7950F2]/25 flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <Badge tone="purple">AI Note Summarizer</Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-app-primary tracking-tight pt-1">
            Turn lengthy notes into clear summaries.
          </h1>
          <p className="text-sm sm:text-base text-app-secondary max-w-2xl">
            Transform your study material into organized, easy-to-understand revision notes.
          </p>
        </div>
      </div>

      {/* Input workspace */}
      <Card className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="summarizer-notes" className="text-sm font-semibold text-app-primary">
            Your Study Notes
          </label>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" icon={BookOpen} onClick={handleLoadExample} disabled={loading}>
              Example notes
            </Button>
            <Button
              variant="ghost"
              size="sm"
              icon={Trash2}
              onClick={handleClear}
              disabled={loading || (!notes && !result)}
            >
              Clear
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <textarea
            id="summarizer-notes"
            value={notes}
            onChange={(e) => {
              setNotes(e.target.value);
              if (validationError) setValidationError('');
            }}
            placeholder="Paste lecture transcripts, textbook excerpts, or messy class notes here. StudyMate AI will extract the overview, core concepts, key points, definitions, keywords, and a revision takeaway..."
            rows={8}
            disabled={loading}
            className={`w-full rounded-[14px] bg-app-input border px-4 py-3.5 text-sm text-app-primary placeholder:text-app-muted resize-y min-h-[180px] leading-relaxed transition-colors focus:outline-none focus:ring-2 focus:ring-[#7950F2]/50 disabled:opacity-60 ${
              validationError || isOverLimit
                ? 'border-rose-500/60'
                : 'border-app hover:border-app-strong focus:border-[#7950F2]'
            }`}
          />

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className={validationError ? 'text-rose-400 font-medium' : 'text-app-muted'}>
              {validationError || 'Tip: Clear paragraphs or bullet points produce sharper summaries.'}
            </span>
            <span
              className={`font-mono tabular-nums ${
                isOverLimit ? 'text-rose-400 font-semibold' : 'text-app-muted'
              }`}
            >
              {charCount.toLocaleString()} / {INPUT_LIMITS.MAX_NOTES_LENGTH.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="pt-1 flex items-center justify-end gap-3">
          <Button
            size="lg"
            icon={Sparkles}
            loading={loading}
            onClick={handleGenerate}
            disabled={isOverLimit}
            className="w-full sm:w-auto"
          >
            {loading ? 'Summarizing Notes...' : 'Generate Summary'}
          </Button>
        </div>
      </Card>

      {/* Error state */}
      {apiError && !loading && (
        <ErrorBanner
          title="Could not generate summary"
          message={apiError.message}
          code={apiError.code}
          onRetry={handleGenerate}
        />
      )}

      {/* Loading skeleton */}
      {loading && <LoadingSkeleton label="Summarizing your notes with Gemini AI..." />}

      {/* Result output */}
      {result && !loading && (
        <OutputCard
          title={result.title}
          subtitle="Structured strictly from your supplied notes"
          badge={<Badge tone="purple">Summary Ready</Badge>}
          copyText={copyText}
          onRegenerate={handleGenerate}
          isRegenerating={loading}
        >
          {/* Overview */}
          <div className="rounded-[14px] bg-app-input border border-app p-4 space-y-1.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#b197fc]">
              Overview
            </h3>
            <p className="text-sm text-app-primary leading-relaxed">{result.overview}</p>
          </div>

          {/* Main Concepts */}
          {result.mainConcepts?.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-[#7950F2]" />
                <h3 className="text-sm font-semibold text-app-primary">Main Concepts</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {result.mainConcepts.map((concept, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-[10px] bg-[#7950F2]/12 border border-[#7950F2]/25 text-xs font-medium text-app-primary"
                  >
                    {concept}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Key Points */}
          {result.keyPoints?.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#17B89B]" />
                <h3 className="text-sm font-semibold text-app-primary">Important Points</h3>
              </div>
              <ul className="space-y-2.5">
                {result.keyPoints.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-app-secondary leading-relaxed"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#17B89B]/15 text-[#5eead4] text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="text-app-primary">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Key Definitions */}
          {result.definitions?.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#3185FF]" />
                <h3 className="text-sm font-semibold text-app-primary">Key Definitions</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {result.definitions.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-[14px] bg-app-input border border-app p-4 space-y-1"
                  >
                    <dt className="text-sm font-semibold text-[#74c0fc]">{item.term}</dt>
                    <dd className="text-xs sm:text-sm text-app-secondary leading-relaxed">
                      {item.definition}
                    </dd>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Keywords */}
          {result.keywords?.length > 0 && (
            <div className="space-y-2.5">
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-[#F59E0B]" />
                <h3 className="text-sm font-semibold text-app-primary">Important Keywords</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {result.keywords.map((keyword, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-full bg-white/6 border border-app text-xs font-medium text-app-secondary"
                  >
                    #{keyword}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Revision Takeaway */}
          <div className="rounded-[14px] border border-[#17B89B]/30 bg-[#17B89B]/10 p-4 flex items-start gap-3">
            <BookmarkCheck className="w-5 h-5 text-[#2dd4bf] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5eead4]">
                Revision Takeaway
              </h3>
              <p className="text-sm text-app-primary leading-relaxed">
                {result.revisionTakeaway}
              </p>
            </div>
          </div>
        </OutputCard>
      )}
    </div>
  );
}
