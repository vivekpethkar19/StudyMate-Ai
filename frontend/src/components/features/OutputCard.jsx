import { Copy, Check, RotateCcw } from 'lucide-react';
import { useClipboard } from '../../hooks/useClipboard.js';
import { Button } from '../ui/Button.jsx';

export function OutputCard({
  title,
  subtitle,
  badge,
  copyText,
  onRegenerate,
  isRegenerating = false,
  headerRight,
  children,
}) {
  const { copied, copy } = useClipboard();

  return (
    <div className="bg-app-card border border-app rounded-[20px] shadow-app-card overflow-hidden animate-fade-in">
      <div className="px-6 py-4 border-b border-app flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-app-secondary/40">
        <div className="min-w-0 space-y-1">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h2 className="text-lg font-bold text-app-primary truncate">{title}</h2>
            {badge}
          </div>
          {subtitle && <p className="text-xs text-app-secondary">{subtitle}</p>}
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          {headerRight}
          {copyText && (
            <Button
              variant="secondary"
              size="sm"
              icon={copied ? Check : Copy}
              onClick={() => copy(copyText)}
            >
              {copied ? 'Copied' : 'Copy'}
            </Button>
          )}
          {onRegenerate && (
            <Button
              variant="secondary"
              size="sm"
              icon={RotateCcw}
              loading={isRegenerating}
              onClick={onRegenerate}
            >
              Generate again
            </Button>
          )}
        </div>
      </div>

      <div className="p-6 space-y-6">{children}</div>
    </div>
  );
}
