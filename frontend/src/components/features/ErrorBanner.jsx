import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Button } from '../ui/Button.jsx';

export function ErrorBanner({ title = 'Something went wrong', message, onRetry, code }) {
  return (
    <div
      role="alert"
      className="rounded-[18px] border border-rose-500/30 bg-rose-500/10 p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 animate-fade-in"
    >
      <div className="w-10 h-10 rounded-xl bg-rose-500/15 text-rose-400 flex items-center justify-center shrink-0">
        <AlertTriangle className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="text-sm font-semibold text-app-primary">{title}</h3>
          {code && (
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/20">
              {code}
            </span>
          )}
        </div>
        <p className="text-sm text-app-secondary leading-relaxed">{message}</p>
      </div>
      {onRetry && (
        <Button variant="secondary" size="sm" icon={RotateCcw} onClick={onRetry} className="shrink-0">
          Try again
        </Button>
      )}
    </div>
  );
}
