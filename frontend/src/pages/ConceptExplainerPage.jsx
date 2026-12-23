import { useState, useMemo } from 'react';
import {
  Lightbulb,
  Sparkles,
  Trash2,
  BookOpen,
  Layers,
  Compass,
  AlertCircle,
  CheckCircle2,
  BookMarked,
} from 'lucide-react';
import { aiApi } from '../services/api.js';
import { useStudy } from '../context/StudyContext.jsx';
import { EXAMPLE_CONCEPT, INPUT_LIMITS } from '../data/examples.js';
import { Card } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { LoadingSkeleton } from '../components/ui/LoadingSkeleton.jsx';
import { SegmentedControl } from '../components/features/SegmentedControl.jsx';
import { OutputCard } from '../components/features/OutputCard.jsx';
import { ErrorBanner } from '../components/features/ErrorBanner.jsx';

const formatConceptForCopy = (data) => {
  const parts = [
    `# ${data.title}`,
    `\n## Simple Definition\n${data.simpleDefinition}`,
    `\n## Detailed Explanation\n${data.detailedExplanation}`,
    `\n## Step-by-Step Breakdown\n${data.stepByStepBreakdown
      .map((s, i) => `${i + 1}. **${s.step}**: ${s.detail}`)
      .join('\n')}`,
    `\n## Real-World Example: ${data.realWorldExample.title}\n${data.realWorldExample.description}`,
  ];

  if (data.importantTerminology?.length) {
    parts.push(
      `\n## Important Terminology\n${data.importantTerminology
        .map((t) => `- **${t.term}**: ${t.meaning}`)
        .join('\n')}`
    );
  }

  if (data.commonMisconceptions?.length) {
    parts.push(
      `\n## Common Misconceptions\n${data.commonMisconceptions
        .map((m) => `- Myth: ${m.misconception}\n  Fact: ${m.correction}`)
        .join('\n')}`
    );
  }

  parts.push(`\n## Five Key Takeaways\n${data.keyTakeaways.map((k) => `- ${k}`).join('\n')}`);
  return parts.join('\n');
};

export function ConceptExplainerPage() {
  const { settings, addHistoryItem, showToast } = useStudy();
  const [topic, setTopic] = useState('');
  const [subject, setSubject] = useState('');
  const [level, setLevel] = useState(settings.defaultExplainLevel || 'Beginner');
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const copyText = useMemo(() => (result ? formatConceptForCopy(result) : ''), [result]);

  const validate = () => {
    const next = {};
    const tTrim = topic.trim();
    const sTrim = subject.trim();

    if (!tTrim) {
      next.topic = 'Please enter the academic topic you want explained.';
    } else if (tTrim.length < INPUT_LIMITS.MIN_TOPIC_LENGTH) {
      next.topic = `Topic must be at least ${INPUT_LIMITS.MIN_TOPIC_LENGTH} characters.`;
    } else if (tTrim.length > INPUT_LIMITS.MAX_TOPIC_LENGTH) {
      next.topic = `Topic must not exceed ${INPUT_LIMITS.MAX_TOPIC_LENGTH} characters.`;
    }

    if (sTrim.length > INPUT_LIMITS.MAX_SUBJECT_LENGTH) {
      next.subject = `Subject must not exceed ${INPUT_LIMITS.MAX_SUBJECT_LENGTH} characters.`;
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleGenerate = async (e) => {
    if (e?.preventDefault) e.preventDefault();
    if (!validate()) return;

    setApiError(null);
    setLoading(true);
    try {
      const data = await aiApi.explainConcept({
        topic: topic.trim(),
        subject: subject.trim(),
        level,
      });
      setResult(data);
      addHistoryItem({
        type: 'explainer',
        title: data.title,
        meta: subject.trim() ? `${subject.trim()} · ${level}` : level,
      });
      showToast('Concept explanation ready!', 'success');
    } catch (err) {
      setApiError({
        message: err.message || 'Unable to explain concept. Please try again.',
        code: err.code || 'AI_REQUEST_FAILED',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLoadExample = () => {
    setTopic(EXAMPLE_CONCEPT.topic);
    setSubject(EXAMPLE_CONCEPT.subject);
    setLevel(EXAMPLE_CONCEPT.level);
    setErrors({});
    setApiError(null);
    showToast('Example concept loaded.', 'info');
  };

  const handleClear = () => {
    setTopic('');
    setSubject('');
    setErrors({});
    setApiError(null);
    setResult(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-[12px] bg-[#F59E0B]/15 text-[#fbbf24] border border-[#F59E0B]/25 flex items-center justify-center shrink-0">
            <Lightbulb className="w-5 h-5" />
          </div>
          <Badge tone="orange">AI Concept Explainer</Badge>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-app-primary tracking-tight pt-1">
          Understand anything, step by step.
        </h1>
        <p className="text-sm sm:text-base text-app-secondary max-w-2xl">
          Learn difficult concepts through simple explanations and examples.
        </p>
      </div>

      {/* Input form */}
      <Card>
        <form onSubmit={handleGenerate} className="space-y-5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-sm font-semibold text-app-primary">What do you want to learn?</span>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" icon={BookOpen} onClick={handleLoadExample} disabled={loading}>
                Load example
              </Button>
              <Button
                variant="ghost"
                size="sm"
                icon={Trash2}
                onClick={handleClear}
                disabled={loading || (!topic && !subject && !result)}
              >
                Clear
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="explainer-topic" className="text-xs font-semibold text-app-secondary uppercase tracking-wider">
                Academic Topic <span className="text-rose-400">*</span>
              </label>
              <input
                id="explainer-topic"
                type="text"
                value={topic}
                onChange={(e) => {
                  setTopic(e.target.value);
                  if (errors.topic) setErrors((prev) => ({ ...prev, topic: '' }));
                }}
                placeholder="e.g., Big-O Notation, Mitosis, Opportunity Cost"
                disabled={loading}
                className={`w-full rounded-[12px] bg-app-input border px-4 py-3 text-sm text-app-primary placeholder:text-app-muted transition-colors focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/50 disabled:opacity-60 ${
                  errors.topic ? 'border-rose-500/60' : 'border-app hover:border-app-strong focus:border-[#F59E0B]'
                }`}
              />
              {errors.topic && <p className="text-xs text-rose-400 font-medium">{errors.topic}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="explainer-subject" className="text-xs font-semibold text-app-secondary uppercase tracking-wider">
                Subject <span className="text-app-muted font-normal lowercase">(optional)</span>
              </label>
              <input
                id="explainer-subject"
                type="text"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (errors.subject) setErrors((prev) => ({ ...prev, subject: '' }));
                }}
                placeholder="e.g., Computer Science, Biology, Economics"
                disabled={loading}
                className={`w-full rounded-[12px] bg-app-input border px-4 py-3 text-sm text-app-primary placeholder:text-app-muted transition-colors focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/50 disabled:opacity-60 ${
                  errors.subject ? 'border-rose-500/60' : 'border-app hover:border-app-strong focus:border-[#F59E0B]'
                }`}
              />
              {errors.subject && <p className="text-xs text-rose-400 font-medium">{errors.subject}</p>}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2 border-t border-app">
            <SegmentedControl
              label="Explanation level"
              options={['Beginner', 'Intermediate', 'Advanced']}
              value={level}
              onChange={setLevel}
              disabled={loading}
            />

            <Button
              type="submit"
              size="lg"
              icon={Sparkles}
              loading={loading}
              className="w-full sm:w-auto"
            >
              {loading ? 'Explaining Concept...' : 'Explain Concept'}
            </Button>
          </div>
        </form>
      </Card>

      {/* Error state */}
      {apiError && !loading && (
        <ErrorBanner
          title="Could not explain concept"
          message={apiError.message}
          code={apiError.code}
          onRetry={handleGenerate}
        />
      )}

      {/* Loading skeleton */}
      {loading && <LoadingSkeleton label={`Breaking down "${topic.trim() || 'your topic'}" at ${level} level...`} />}

      {/* Result */}
      {result && !loading && (
        <OutputCard
          title={result.title}
          subtitle={subject.trim() ? `${subject.trim()} · ${level} explanation` : `${level} explanation`}
          badge={<Badge tone="orange">{level}</Badge>}
          copyText={copyText}
          onRegenerate={handleGenerate}
          isRegenerating={loading}
        >
          {/* Simple Definition */}
          <div className="rounded-[14px] bg-[#F59E0B]/10 border border-[#F59E0B]/25 p-4 space-y-1.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#fcd34d]">
              Simple Definition
            </h3>
            <p className="text-sm sm:text-[15px] font-medium text-app-primary leading-relaxed">
              {result.simpleDefinition}
            </p>
          </div>

          {/* Detailed Explanation */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <BookMarked className="w-4 h-4 text-[#7950F2]" />
              <h3 className="text-sm font-semibold text-app-primary">Detailed Explanation</h3>
            </div>
            <p className="text-sm text-app-secondary leading-relaxed whitespace-pre-line">
              {result.detailedExplanation}
            </p>
          </div>

          {/* Step-by-step breakdown */}
          {result.stepByStepBreakdown?.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#3185FF]" />
                <h3 className="text-sm font-semibold text-app-primary">Step-by-Step Breakdown</h3>
              </div>
              <div className="space-y-2.5">
                {result.stepByStepBreakdown.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3.5 rounded-[14px] bg-app-input border border-app p-4"
                  >
                    <span className="w-7 h-7 rounded-full gradient-brand text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <div className="space-y-0.5">
                      <h4 className="text-sm font-semibold text-app-primary">{item.step}</h4>
                      <p className="text-xs sm:text-sm text-app-secondary leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Real-world example */}
          {result.realWorldExample && (
            <div className="rounded-[16px] bg-[#3185FF]/10 border border-[#3185FF]/25 p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#74c0fc]">
                <Compass className="w-4 h-4" />
                <h3 className="text-xs font-semibold uppercase tracking-wider">
                  Real-World Example: {result.realWorldExample.title}
                </h3>
              </div>
              <p className="text-sm text-app-primary leading-relaxed">
                {result.realWorldExample.description}
              </p>
            </div>
          )}

          {/* Terminology & Misconceptions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {result.importantTerminology?.length > 0 && (
              <div className="rounded-[14px] bg-app-input border border-app p-4 space-y-3">
                <h3 className="text-sm font-semibold text-app-primary">Important Terminology</h3>
                <dl className="space-y-2.5">
                  {result.importantTerminology.map((term, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <dt className="text-xs sm:text-sm font-semibold text-[#c4b5fd]">{term.term}</dt>
                      <dd className="text-xs text-app-secondary leading-relaxed">{term.meaning}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {result.commonMisconceptions?.length > 0 && (
              <div className="rounded-[14px] bg-app-input border border-app p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-400" />
                  <h3 className="text-sm font-semibold text-app-primary">Common Misconceptions</h3>
                </div>
                <div className="space-y-3">
                  {result.commonMisconceptions.map((item, idx) => (
                    <div key={idx} className="space-y-1 text-xs leading-relaxed">
                      <p className="text-rose-300 font-medium">Myth: {item.misconception}</p>
                      <p className="text-[#5eead4]">Correction: {item.correction}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 5 Key Takeaways */}
          <div className="rounded-[14px] bg-[#17B89B]/10 border border-[#17B89B]/30 p-5 space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#2dd4bf]" />
              <h3 className="text-sm font-semibold text-app-primary">Five Key Takeaways</h3>
            </div>
            <ul className="space-y-2">
              {result.keyTakeaways.map((takeaway, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-app-primary leading-relaxed">
                  <span className="font-mono text-xs text-[#5eead4] font-bold mt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>
        </OutputCard>
      )}
    </div>
  );
}
