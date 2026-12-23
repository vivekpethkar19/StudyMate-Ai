import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useStudy } from '../../context/StudyContext.jsx';

const TOAST_STYLES = {
  success: {
    icon: CheckCircle2,
    classes: 'border-[#17B89B]/40 text-[#5eead4]',
  },
  error: {
    icon: AlertCircle,
    classes: 'border-rose-500/40 text-rose-400',
  },
  info: {
    icon: Info,
    classes: 'border-[#3185FF]/40 text-[#74c0fc]',
  },
};

export function ToastContainer() {
  const { toasts, dismissToast } = useStudy();

  if (!toasts.length) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const style = TOAST_STYLES[toast.type] || TOAST_STYLES.info;
        const Icon = style.icon;
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto animate-fade-in flex items-center gap-3 px-4 py-3 rounded-[14px] border backdrop-blur-md shadow-xl bg-app-card ${style.classes}`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span className="text-sm font-medium text-app-primary flex-1 leading-snug">
              {toast.message}
            </span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="text-app-muted hover:text-app-primary transition-colors cursor-pointer p-0.5 rounded"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
