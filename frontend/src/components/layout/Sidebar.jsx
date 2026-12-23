import { NavLink, Link } from 'react-router-dom';
import {
  GraduationCap,
  LayoutDashboard,
  FileText,
  Brain,
  PenLine,
  Lightbulb,
  Settings,
  X,
} from 'lucide-react';
import { useStudy } from '../../context/StudyContext.jsx';

const NAV_ITEMS = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/summarizer', label: 'Note Summarizer', icon: FileText },
  { to: '/quiz', label: 'Quiz Generator', icon: Brain },
  { to: '/answer-improver', label: 'Answer Improver', icon: PenLine },
  { to: '/explainer', label: 'Concept Explainer', icon: Lightbulb },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar({ isOpen, onClose }) {
  const { settings } = useStudy();
  const displayName = (settings.displayName || 'Student').trim() || 'Student';
  const initials = displayName
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 h-dvh w-[264px] bg-app-secondary border-r border-app flex flex-col transition-transform duration-200 ease-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Primary navigation"
      >
        {/* Brand header */}
        <div className="h-[72px] px-5 flex items-center justify-between border-b border-app shrink-0">
          <Link
            to="/"
            onClick={onClose}
            className="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-[#7950F2] rounded-xl"
          >
            <div className="w-10 h-10 rounded-[12px] gradient-brand flex items-center justify-center text-white shadow-lg shadow-[#7950F2]/25 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <span className="font-display font-bold text-[16px] text-app-primary tracking-tight block">
                StudyMate <span className="gradient-brand-text">AI</span>
              </span>
              <span className="text-[11px] text-app-muted font-medium">
                Student Workspace
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-app-secondary hover:text-app-primary hover:bg-white/5 cursor-pointer"
            aria-label="Close navigation menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-1">
          <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-app-muted">
            Study Space
          </p>
          {NAV_ITEMS.slice(0, 5).map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center gap-3 px-3.5 py-2.5 rounded-[12px] text-sm font-medium transition-all relative ${
                  isActive
                    ? 'bg-[#7950F2]/15 text-app-primary border border-[#7950F2]/30 shadow-sm'
                    : 'text-app-secondary hover:text-app-primary hover:bg-white/5 border border-transparent'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full gradient-brand"
                      aria-hidden="true"
                    />
                  )}
                  <Icon
                    className={`w-[18px] h-[18px] shrink-0 transition-colors ${
                      isActive ? 'text-[#9f7aea]' : 'text-app-muted group-hover:text-app-primary'
                    }`}
                  />
                  <span className="truncate">{label}</span>
                </>
              )}
            </NavLink>
          ))}

          <div className="pt-5">
            <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-app-muted">
              Preferences
            </p>
            <NavLink
              to="/settings"
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center gap-3 px-3.5 py-2.5 rounded-[12px] text-sm font-medium transition-all relative ${
                  isActive
                    ? 'bg-[#7950F2]/15 text-app-primary border border-[#7950F2]/30 shadow-sm'
                    : 'text-app-secondary hover:text-app-primary hover:bg-white/5 border border-transparent'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full gradient-brand"
                      aria-hidden="true"
                    />
                  )}
                  <Settings
                    className={`w-[18px] h-[18px] shrink-0 transition-colors ${
                      isActive ? 'text-[#9f7aea]' : 'text-app-muted group-hover:text-app-primary'
                    }`}
                  />
                  <span className="truncate">Settings</span>
                </>
              )}
            </NavLink>
          </div>
        </nav>

        {/* Bottom profile card */}
        <div className="p-3 border-t border-app shrink-0">
          <div className="flex items-center gap-3 p-2.5 rounded-[14px] bg-app-card border border-app">
            <div className="w-9 h-9 rounded-full gradient-brand flex items-center justify-center text-white text-xs font-bold shrink-0">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-app-primary truncate">{displayName}</p>
              <p className="text-[11px] text-app-muted truncate">Student</p>
            </div>
            <Link
              to="/settings"
              onClick={onClose}
              className="p-1.5 rounded-lg text-app-muted hover:text-app-primary hover:bg-white/5 transition-colors"
              title="Open settings"
              aria-label="Open settings"
            >
              <Settings className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
