import { useState, useEffect, useCallback } from 'react';
import {
  Settings,
  User,
  Palette,
  SlidersHorizontal,
  Server,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Sun,
  Moon,
  Save,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext.jsx';
import { aiApi } from '../services/api.js';
import { Card } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { SegmentedControl } from '../components/features/SegmentedControl.jsx';

export function SettingsPage() {
  const { theme, setTheme, settings, updateSettings, history, clearHistory, showToast } = useStudy();
  const [nameInput, setNameInput] = useState(settings.displayName || 'Student');
  const [health, setHealth] = useState({ status: 'checking', data: null, error: null });
  const [confirmClear, setConfirmClear] = useState(false);

  const checkBackend = useCallback(async () => {
    setHealth({ status: 'checking', data: null, error: null });
    try {
      const data = await aiApi.checkHealth();
      setHealth({ status: 'ok', data, error: null });
    } catch (err) {
      setHealth({ status: 'error', data: null, error: err.message });
    }
  }, []);

  useEffect(() => {
    checkBackend();
  }, [checkBackend]);

  const handleSaveName = (e) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) {
      showToast('Display name cannot be empty.', 'error');
      return;
    }
    updateSettings({ displayName: trimmed });
    showToast('Profile name updated.', 'success');
  };

  const handleClearHistory = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    clearHistory();
    setConfirmClear(false);
    showToast('All local study activity has been cleared.', 'info');
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      {/* Header */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-[12px] bg-white/8 text-app-primary border border-app flex items-center justify-center shrink-0">
            <Settings className="w-5 h-5" />
          </div>
          <Badge>Workspace Preferences</Badge>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-app-primary tracking-tight pt-1">
          Settings
        </h1>
        <p className="text-sm sm:text-base text-app-secondary">
          Customize your profile, appearance, tool defaults, and inspect backend API status.
        </p>
      </div>

      {/* Profile */}
      <Card className="space-y-4">
        <div className="flex items-center gap-2.5">
          <User className="w-4 h-4 text-[#7950F2]" />
          <h2 className="text-base font-bold text-app-primary">Student Profile</h2>
        </div>

        <form onSubmit={handleSaveName} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            maxLength={40}
            aria-label="Student display name"
            placeholder="Your display name"
            className="flex-1 rounded-[12px] bg-app-input border border-app px-4 py-2.5 text-sm text-app-primary placeholder:text-app-muted focus:outline-none focus:ring-2 focus:ring-[#7950F2]/50 focus:border-[#7950F2]"
          />
          <Button type="submit" icon={Save} className="shrink-0">
            Save Name
          </Button>
        </form>
        <p className="text-xs text-app-muted">
          Stored locally in your browser. No account or personal data is sent to external servers.
        </p>
      </Card>

      {/* Appearance */}
      <Card className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Palette className="w-4 h-4 text-[#3185FF]" />
          <h2 className="text-base font-bold text-app-primary">Appearance</h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setTheme('dark')}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-[14px] border text-sm font-medium transition-all cursor-pointer ${
              theme === 'dark'
                ? 'bg-[#7950F2]/15 border-[#7950F2] text-app-primary'
                : 'bg-app-input border-app text-app-secondary hover:text-app-primary'
            }`}
          >
            <Moon className="w-4 h-4" />
            Dark Mode (Default)
          </button>

          <button
            type="button"
            onClick={() => setTheme('light')}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-[14px] border text-sm font-medium transition-all cursor-pointer ${
              theme === 'light'
                ? 'bg-[#3185FF]/15 border-[#3185FF] text-app-primary'
                : 'bg-app-input border-app text-app-secondary hover:text-app-primary'
            }`}
          >
            <Sun className="w-4 h-4" />
            Light Mode
          </button>
        </div>
      </Card>

      {/* Default tool settings */}
      <Card className="space-y-5">
        <div className="flex items-center gap-2.5">
          <SlidersHorizontal className="w-4 h-4 text-[#17B89B]" />
          <h2 className="text-base font-bold text-app-primary">Default Study Preferences</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <SegmentedControl
            label="Default quiz questions"
            options={[
              { label: '5', value: 5 },
              { label: '10', value: 10 },
              { label: '15', value: 15 },
            ]}
            value={settings.defaultQuizCount}
            onChange={(val) => {
              updateSettings({ defaultQuizCount: val });
              showToast(`Default quiz count set to ${val}.`, 'info');
            }}
          />

          <SegmentedControl
            label="Default quiz difficulty"
            options={['Easy', 'Medium', 'Hard']}
            value={settings.defaultQuizDifficulty}
            onChange={(val) => {
              updateSettings({ defaultQuizDifficulty: val });
              showToast(`Default difficulty set to ${val}.`, 'info');
            }}
          />

          <SegmentedControl
            label="Default answer length"
            options={['Short', 'Medium', 'Detailed']}
            value={settings.defaultAnswerLength}
            onChange={(val) => {
              updateSettings({ defaultAnswerLength: val });
              showToast(`Default answer length set to ${val}.`, 'info');
            }}
          />

          <SegmentedControl
            label="Default explanation level"
            options={['Beginner', 'Intermediate', 'Advanced']}
            value={settings.defaultExplainLevel}
            onChange={(val) => {
              updateSettings({ defaultExplainLevel: val });
              showToast(`Default explanation level set to ${val}.`, 'info');
            }}
          />
        </div>
      </Card>

      {/* Backend connection status */}
      <Card className="space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2.5">
            <Server className="w-4 h-4 text-[#F59E0B]" />
            <h2 className="text-base font-bold text-app-primary">Backend & Gemini Status</h2>
          </div>

          <Button
            variant="secondary"
            size="sm"
            icon={RefreshCw}
            loading={health.status === 'checking'}
            onClick={checkBackend}
          >
            Re-check
          </Button>
        </div>

        {health.status === 'checking' && (
          <p className="text-sm text-app-secondary">Checking connection to backend API...</p>
        )}

        {health.status === 'error' && (
          <div className="rounded-[14px] bg-rose-500/10 border border-rose-500/30 p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-app-primary">Backend unreachable</p>
              <p className="text-xs text-app-secondary leading-relaxed">{health.error}</p>
            </div>
          </div>
        )}

        {health.status === 'ok' && health.data && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-[14px] bg-app-input border border-app p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-app-muted">Express Server</p>
                <p className="text-sm font-semibold text-app-primary">Connected</p>
              </div>
              <Badge tone="teal">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Online
              </Badge>
            </div>

            <div className="rounded-[14px] bg-app-input border border-app p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-app-muted">Gemini API Key</p>
                <p className="text-sm font-semibold text-app-primary">
                  {health.data.aiConfigured
                    ? `Configured (${health.data.model})`
                    : 'Not configured'}
                </p>
              </div>
              <Badge tone={health.data.aiConfigured ? 'teal' : 'orange'}>
                {health.data.aiConfigured ? 'Ready' : 'Action Needed'}
              </Badge>
            </div>
          </div>
        )}

        {health.status === 'ok' && !health.data?.aiConfigured && (
          <p className="text-xs text-app-secondary leading-relaxed">
            Copy <code className="px-1.5 py-0.5 rounded bg-white/6 font-mono">backend/.env.example</code> to{' '}
            <code className="px-1.5 py-0.5 rounded bg-white/6 font-mono">backend/.env</code>, add your{' '}
            <code className="px-1.5 py-0.5 rounded bg-white/6 font-mono">GEMINI_API_KEY</code>, and restart the backend server.
          </p>
        )}
      </Card>

      {/* Data management */}
      <Card className="space-y-4 border-rose-500/20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-app-primary">Local Study History</h2>
            <p className="text-xs text-app-secondary">
              You currently have {history.length} saved session{history.length === 1 ? '' : 's'} in this browser.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {confirmClear && (
              <Button variant="ghost" size="sm" onClick={() => setConfirmClear(false)}>
                Cancel
              </Button>
            )}
            <Button
              variant="danger"
              size="sm"
              icon={Trash2}
              disabled={history.length === 0}
              onClick={handleClearHistory}
            >
              {confirmClear ? 'Confirm Clear All' : 'Clear History'}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
