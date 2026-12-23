import { Link } from 'react-router-dom';
import { Clock, Trash2, ArrowRight, Compass } from 'lucide-react';
import { useStudy } from '../../context/StudyContext.jsx';
import { FEATURE_BY_ID } from '../../data/features.js';
import { EmptyState } from '../ui/EmptyState.jsx';
import { Button } from '../ui/Button.jsx';

const formatRelativeTime = (isoString) => {
  const diffMs = Date.now() - new Date(isoString).getTime();
  const diffSec = Math.max(0, Math.floor(diffMs / 1000));
  if (diffSec < 60) return 'Just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDays = Math.floor(diffHr / 24);
  if (diffDays < 7) return `${diffDays}d ago`;
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(
    new Date(isoString)
  );
};

export function RecentActivity() {
  const { history, removeHistoryItem, clearHistory, showToast } = useStudy();

  const handleClearAll = () => {
    clearHistory();
    showToast('Recent activity cleared.', 'info');
  };

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Clock className="w-5 h-5 text-[#7950F2]" />
          <h2 className="text-xl font-bold text-app-primary">Recent Activity</h2>
        </div>

        {history.length > 0 && (
          <Button variant="ghost" size="sm" icon={Trash2} onClick={handleClearAll}>
            Clear history
          </Button>
        )}
      </div>

      {history.length === 0 ? (
        <EmptyState
          icon={Compass}
          title="Your study journey starts here."
          description="Use any of the four AI study tools above to summarize notes, generate practice quizzes, refine answers, or unpack tough concepts. Your real sessions will appear here."
          action={
            <Link to="/summarizer">
              <Button size="md" icon={ArrowRight}>
                Try Note Summarizer
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="bg-app-card border border-app rounded-[20px] overflow-hidden shadow-app-card">
          {history.slice(0, 8).map((item) => {
            const feature = FEATURE_BY_ID[item.type];
            const Icon = feature?.icon || Compass;
            return (
              <div
                key={item.id}
                className="flex items-center gap-4 p-4 sm:px-5 border-b border-app last:border-b-0 hover:bg-white/[0.03] transition-colors"
              >
                <div
                  className={`w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0 ${
                    feature?.iconBgClass || 'bg-white/10 text-app-secondary'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Link
                      to={feature?.path || '/'}
                      className="text-sm font-semibold text-app-primary hover:text-[#a78bfa] transition-colors truncate"
                    >
                      {item.title}
                    </Link>
                    {item.meta && (
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/6 border border-app text-app-secondary shrink-0">
                        {item.meta}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-app-muted mt-0.5 truncate">
                    {feature?.title || 'Study Session'} · {formatRelativeTime(item.timestamp)}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <Link
                    to={feature?.path || '/'}
                    className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-app-secondary hover:text-app-primary hover:bg-white/5 transition-colors"
                  >
                    Open
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => removeHistoryItem(item.id)}
                    className="p-1.5 rounded-lg text-app-muted hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                    aria-label="Remove activity entry"
                    title="Remove entry"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
