import React from 'react';
import { BatteryFull, ChevronUp, Volume2, Wifi } from 'lucide-react';
import { AppIcon, WindowsLogo } from './AppIcon';
import { ThemeToggle } from './ThemeToggle';

export function Taskbar({
  openWindows,
  activeWindowId,
  appsById,
  isDark,
  isStartOpen,
  isCalendarOpen,
  clock,
  onToggleTheme,
  onToggleStart,
  onToggleCalendar,
  onTaskbarAppClick,
}) {
  return (
    <footer
      onClick={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      className="fixed inset-x-0 bottom-0 z-[1000] flex h-12 max-w-full items-center justify-between gap-1 overflow-hidden border-t border-slate-900/10 bg-white/75 px-1.5 shadow-[0_-8px_28px_rgba(15,23,42,0.12)] backdrop-blur-2xl transition-colors duration-300 sm:px-3 dark:border-white/[0.12] dark:bg-[#0b1326]/80 dark:shadow-[0_-8px_32px_rgba(2,6,23,0.45)]"
    >
      {/* Left spacer keeps Start + active apps centered on desktop */}
      <div className="hidden w-[212px] shrink-0 md:flex" />

      {/* Center dock: Start button + open app indicators */}
      <div className="no-scrollbar flex min-w-0 flex-1 touch-pan-x items-center gap-1 overflow-x-auto md:justify-center">
        <button
          type="button"
          onClick={onToggleStart}
          aria-label="Start Menu"
          aria-expanded={isStartOpen}
          title="Start"
          className={`group flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-all duration-150 ${
            isStartOpen
              ? 'bg-slate-900/10 ring-1 ring-slate-900/10 dark:bg-white/15 dark:ring-white/20'
              : 'hover:bg-slate-900/[0.07] active:scale-95 dark:hover:bg-white/10'
          }`}
        >
          <WindowsLogo className="h-[20px] w-[20px] transition-transform duration-150 group-hover:scale-105" />
        </button>

        {openWindows.length > 0 && (
          <span
            className="mx-1 h-5 w-px shrink-0 bg-slate-900/15 dark:bg-white/15"
            aria-hidden="true"
          />
        )}

        {openWindows.map((win) => {
          const app = appsById[win.id];
          if (!app) return null;
          const isFocused = activeWindowId === win.id && !win.isMinimized;

          return (
            <button
              key={win.id}
              type="button"
              onClick={() => onTaskbarAppClick(win.id)}
              aria-label={`${app.title}${win.isMinimized ? ' (minimized)' : isFocused ? ' (active)' : ''}`}
              title={app.title}
              className={`group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-all duration-150 ${
                isFocused
                  ? 'bg-slate-900/[0.09] ring-1 ring-slate-900/10 dark:bg-white/[0.14] dark:ring-white/15'
                  : 'hover:bg-slate-900/[0.07] active:scale-95 dark:hover:bg-white/10'
              }`}
            >
              <div
                className={`transition-transform duration-150 group-hover:scale-105 ${
                  win.isMinimized ? 'opacity-65' : 'opacity-100'
                }`}
              >
                <AppIcon app={app} size="sm" />
              </div>

              {/* Active app bottom indicator pill */}
              <span
                className={`absolute bottom-1 h-[3px] rounded-full transition-all duration-200 ${
                  isFocused
                    ? 'w-4 bg-sky-600 shadow-[0_0_8px_rgba(2,132,199,0.55)] dark:bg-sky-400 dark:shadow-[0_0_8px_rgba(56,189,248,0.8)]'
                    : win.isMinimized
                    ? 'w-1.5 bg-slate-500/70 dark:bg-slate-400/75'
                    : 'w-2.5 bg-slate-600/65 dark:bg-white/60'
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {/* Right system tray + Dark/Light toggle + live clock/date */}
      <div className="flex shrink-0 items-center justify-end gap-0.5 md:w-[212px]">
        <div
          className="hidden items-center gap-1.5 rounded-lg px-1.5 py-2 text-slate-700/85 sm:flex dark:text-slate-200/85"
          aria-hidden="true"
        >
          <ChevronUp className="h-3.5 w-3.5 opacity-70" />
          <Wifi className="h-3.5 w-3.5" />
          <Volume2 className="h-3.5 w-3.5" />
          <BatteryFull className="h-4 w-4" />
        </div>

        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} variant="tray" />

        <button
          type="button"
          onClick={onToggleCalendar}
          aria-label={`Clock: ${clock.time}, ${clock.date}. Toggle calendar`}
          aria-expanded={isCalendarOpen}
          title={clock.fullDate}
          className={`flex h-10 shrink-0 flex-col items-end justify-center whitespace-nowrap rounded-lg px-1.5 text-right leading-[1.2] transition-colors sm:px-2.5 ${
            isCalendarOpen
              ? 'bg-slate-900/10 ring-1 ring-slate-900/10 dark:bg-white/15 dark:ring-white/20'
              : 'hover:bg-slate-900/[0.07] active:bg-slate-900/10 dark:hover:bg-white/10 dark:active:bg-white/15'
          }`}
        >
          <span className="text-[11px] font-medium text-slate-900 tabular-nums sm:text-[11.5px] dark:text-white">
            {clock.time}
          </span>
          <span className="text-[9.5px] text-slate-600 tabular-nums sm:text-[10.5px] dark:text-slate-300/90">
            {clock.date}
          </span>
        </button>
      </div>
    </footer>
  );
}
