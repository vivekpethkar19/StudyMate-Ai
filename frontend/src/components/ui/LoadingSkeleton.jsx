import { Sparkles } from 'lucide-react';

export function LoadingSkeleton({ label = 'Generating with Gemini AI...' }) {
  return (
    <div
      className="bg-app-card border border-app rounded-[20px] p-6 space-y-5 animate-fade-in"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl gradient-brand flex items-center justify-center text-white shrink-0">
          <Sparkles className="w-4 h-4 animate-pulse" />
        </div>
        <div className="space-y-1.5 flex-1">
          <p className="text-sm font-medium text-app-primary">{label}</p>
          <p className="text-xs text-app-muted">Structuring your personalized study material</p>
        </div>
      </div>

      <div className="space-y-3 pt-1">
        <div className="h-5 w-2/3 rounded-lg skeleton" />
        <div className="h-3.5 w-full rounded-md skeleton" />
        <div className="h-3.5 w-5/6 rounded-md skeleton" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <div className="h-20 rounded-xl skeleton" />
        <div className="h-20 rounded-xl skeleton" />
      </div>

      <div className="space-y-2.5 pt-1">
        <div className="h-3.5 w-4/5 rounded-md skeleton" />
        <div className="h-3.5 w-3/4 rounded-md skeleton" />
        <div className="h-3.5 w-2/3 rounded-md skeleton" />
      </div>
    </div>
  );
}
