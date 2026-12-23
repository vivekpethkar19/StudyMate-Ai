import { useState, useCallback, useRef, useEffect } from 'react';
import { useStudy } from '../context/StudyContext.jsx';

export function useClipboard() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);
  const { showToast } = useStudy();

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const copy = useCallback(
    async (text, successMessage = 'Copied to clipboard') => {
      if (!text) return false;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
        }
        setCopied(true);
        showToast(successMessage, 'success');
        if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
        timeoutRef.current = window.setTimeout(() => setCopied(false), 2000);
        return true;
      } catch {
        showToast('Could not copy text to clipboard.', 'error');
        return false;
      }
    },
    [showToast]
  );

  return { copied, copy };
}
