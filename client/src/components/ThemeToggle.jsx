import React from 'react';
import { Moon, Sun } from 'lucide-react';

export function ThemeToggle({ isDark, onToggle, variant = 'tray' }) {
  const nextLabel = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';

  if (variant === 'menu') {
    return (
      <button
        type="button"
        onClick={onToggle}
        role="switch"
        aria-checked={isDark}
        aria-label={nextLabel}
        title={nextLabel}
        className="group flex items-center gap-2 rounded-full border border-slate-900/10 bg-slate-900/[0.06] px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-all duration-200 hover:bg-slate-900/[0.1] dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:bg-white/[0.12]"
      >
        <span className="relative flex h-4 w-4 items-center justify-center">
          <Sun
            className={`absolute h-3.5 w-3.5 text-amber-500 transition-all duration-300 ${
              isDark ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
            }`}
          />
          <Moon
            className={`absolute h-3.5 w-3.5 text-sky-300 transition-all duration-300 ${
              isDark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
            }`}
          />
        </span>
        <span className="select-none">{isDark ? 'Dark' : 'Light'}</span>
        {/* Sliding pill switch track */}
        <span
          className={`relative ml-0.5 flex h-4 w-7 items-center rounded-full p-0.5 transition-colors duration-300 ${
            isDark ? 'bg-sky-500/80' : 'bg-amber-400/90'
          }`}
          aria-hidden="true"
        >
          <span
            className={`h-3 w-3 rounded-full bg-white shadow-sm transition-transform duration-300 ease-out ${
              isDark ? 'translate-x-3' : 'translate-x-0'
            }`}
          />
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={nextLabel}
      title={nextLabel}
      className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-700 transition-colors duration-200 hover:bg-slate-900/[0.08] active:scale-95 dark:text-slate-200 dark:hover:bg-white/10"
    >
      <Sun
        className={`absolute h-[17px] w-[17px] text-amber-500 transition-all duration-300 ${
          isDark ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
        }`}
      />
      <Moon
        className={`absolute h-[17px] w-[17px] text-sky-300 transition-all duration-300 ${
          isDark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
        }`}
      />
    </button>
  );
}
