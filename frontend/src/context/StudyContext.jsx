import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const STORAGE_KEYS = {
  history: 'studymate_ai_history_v1',
  settings: 'studymate_ai_settings_v1',
  theme: 'studymate_ai_theme_v1',
};

const DEFAULT_SETTINGS = {
  displayName: 'Student',
  defaultQuizCount: 5,
  defaultQuizDifficulty: 'Medium',
  defaultAnswerLength: 'Medium',
  defaultExplainLevel: 'Beginner',
};

const MAX_HISTORY_ITEMS = 25;

const safeLoadJson = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
};

const StudyContext = createContext(null);

export function StudyProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    return saved === 'light' ? 'light' : 'dark';
  });

  const [settings, setSettings] = useState(() => ({
    ...DEFAULT_SETTINGS,
    ...safeLoadJson(STORAGE_KEYS.settings, {}),
  }));

  // Strictly real activities from actual AI generations — never pre-populated with fake data
  const [history, setHistory] = useState(() => {
    const loaded = safeLoadJson(STORAGE_KEYS.history, []);
    return Array.isArray(loaded) ? loaded : [];
  });

  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    } catch {
      // Ignore storage errors
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history));
    } catch {
      // Ignore storage errors
    }
  }, [history]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const updateSettings = useCallback((partial) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  }, []);

  const addHistoryItem = useCallback((item) => {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      timestamp: new Date().toISOString(),
      ...item,
    };
    setHistory((prev) => [entry, ...prev].slice(0, MAX_HISTORY_ITEMS));
    return entry;
  }, []);

  const removeHistoryItem = useCallback((id) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = 'success', duration = 3400) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  return (
    <StudyContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        settings,
        updateSettings,
        history,
        addHistoryItem,
        removeHistoryItem,
        clearHistory,
        toasts,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
}

export function useStudy() {
  const ctx = useContext(StudyContext);
  if (!ctx) {
    throw new Error('useStudy must be used within a StudyProvider.');
  }
  return ctx;
}
