'use client';

import { useSyncExternalStore } from 'react';
import type { ThemeMode } from '@/types/chassis';

const THEME_EVENT = 'chassis-theme-change';

function subscribeTheme(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => { };
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getThemeSnapshot(): ThemeMode {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function getServerThemeSnapshot(): ThemeMode {
  return 'light';
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  const isDark = theme === 'dark';

  function handleToggle() {
    const root = document.documentElement;
    const currentlyDark = root.classList.contains('dark');
    const next: ThemeMode = currentlyDark ? 'light' : 'dark';
    root.classList.toggle('dark', next === 'dark');
    try {
      window.localStorage.setItem('chassis-theme', next);
    } catch {
      // Ignorar si localStorage no está disponible
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <div className="flex shrink-0 items-center gap-2.5">
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label={
          isDark
            ? 'Cambiar a edición clara Silver Studio'
            : 'Cambiar a edición oscura Stealth Black'
        }
        onClick={handleToggle}
        className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-studio-line bg-studio-surface/85 px-2.5 py-1 text-xs font-medium text-studio-ink transition-colors duration-150 hover:border-studio-ink dark:border-stealth-line dark:bg-stealth-surface/85 dark:text-stealth-ink dark:hover:border-stealth-ink"
      >
        <span
          aria-hidden="true"
          className="inline-flex h-4 w-4 items-center justify-center text-amber dark:text-stealth-cobalt"
        >
          {isDark ? (
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor">
              <path d="M6.2 1.8a6.2 6.2 0 1 0 8 8 5.2 5.2 0 0 1-8-8Z" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="8" cy="8" r="2.8" />
              <path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1" strokeLinecap="round" />
            </svg>
          )}
        </span>
        <span className="font-mono text-[11px]">
          {isDark ? 'OSC' : 'CLR'}
        </span>
        <span
          aria-hidden="true"
          className="relative inline-flex h-4 w-7 items-center rounded-full border border-studio-line bg-studio-panel p-0.5 dark:border-stealth-line dark:bg-stealth-bg"
        >
          <span
            className={`h-2.5 w-2.5 rounded-full transition-transform duration-200 ${isDark
              ? 'translate-x-3 bg-stealth-cobalt'
              : 'translate-x-0 bg-amber'
              }`}
          />
        </span>
      </button>
    </div>
  );
}
