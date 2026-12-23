import { Menu, Sun, Moon, Calendar } from 'lucide-react';
import { useStudy } from '../../context/StudyContext.jsx';

export function Header({ onMenuClick }) {
  const { theme, toggleTheme, settings } = useStudy();
  const displayName = (settings.displayName || 'Student').trim() || 'Student';
  const initials = displayName
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  return (
    <header className="sticky top-0 z-30 h-[72px] bg-app-glass border-b border-app px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-[10px] border border-app bg-app-card text-app-secondary hover:text-app-primary cursor-pointer shrink-0"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="min-w-0">
          <p className="text-[15px] sm:text-base font-bold text-app-primary font-display truncate">
            Welcome back! 👋
          </p>
          <p className="text-xs text-app-secondary truncate">What are we learning today?</p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-app-card border border-app text-xs font-medium text-app-secondary">
          <Calendar className="w-3.5 h-3.5 text-[#7950F2]" />
          <span>{formattedDate}</span>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          className="w-9 h-9 rounded-[11px] bg-app-card border border-app flex items-center justify-center text-app-secondary hover:text-app-primary hover:border-app-strong transition-all cursor-pointer"
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        <div
          className="w-9 h-9 rounded-full gradient-brand flex items-center justify-center text-white text-xs font-bold shadow-md shadow-[#7950F2]/20"
          title={displayName}
        >
          {initials}
        </div>
      </div>
    </header>
  );
}
