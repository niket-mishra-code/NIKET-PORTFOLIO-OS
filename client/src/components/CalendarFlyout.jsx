import React, { useMemo } from 'react';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export function CalendarFlyout({ isOpen, now, timeWithSeconds, fullDate }) {
  const calendar = useMemo(() => {
    const year = now.getFullYear();
    const month = now.getMonth();
    const today = now.getDate();
    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const cells = [];
    for (let i = firstDayIndex - 1; i >= 0; i -= 1) {
      cells.push({ day: daysInPrevMonth - i, isCurrentMonth: false, isToday: false });
    }
    for (let d = 1; d <= daysInMonth; d += 1) {
      cells.push({ day: d, isCurrentMonth: true, isToday: d === today });
    }
    while (cells.length % 7 !== 0) {
      cells.push({
        day: cells.length - (firstDayIndex + daysInMonth) + 1,
        isCurrentMonth: false,
        isToday: false,
      });
    }

    const monthLabel = now.toLocaleDateString([], { month: 'long', year: 'numeric' });
    return { cells, monthLabel };
  }, [now.getFullYear(), now.getMonth(), now.getDate()]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-label="Date and Time"
      onClick={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      className="fixed bottom-14 right-2 z-[900] w-[290px] max-w-[calc(100vw-16px)] animate-menu-up overflow-hidden rounded-2xl border border-slate-900/10 bg-white/85 p-4 shadow-flyout-light backdrop-blur-2xl transition-colors duration-300 dark:border-white/15 dark:bg-[#0f172a]/85 dark:shadow-flyout"
    >
      <div className="border-b border-slate-900/10 pb-3 dark:border-white/10">
        <div className="font-mono text-2xl font-semibold tracking-tight text-slate-900 tabular-nums dark:text-white">
          {timeWithSeconds}
        </div>
        <div className="mt-0.5 text-xs text-sky-700 dark:text-sky-300/90">{fullDate}</div>
      </div>

      <div className="mt-3">
        <div className="mb-2.5 text-sm font-semibold text-slate-900 dark:text-white/95">
          {calendar.monthLabel}
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-medium text-slate-500 dark:text-slate-400">
          {WEEKDAYS.map((day) => (
            <span key={day} className="py-1">
              {day}
            </span>
          ))}
        </div>
        <div className="mt-1 grid grid-cols-7 gap-1 text-center text-xs">
          {calendar.cells.map((cell, idx) => (
            <span
              key={`${cell.day}-${idx}`}
              className={`flex h-8 w-8 items-center justify-center justify-self-center rounded-full tabular-nums ${
                cell.isToday
                  ? 'bg-sky-600 font-semibold text-white shadow-[0_0_12px_rgba(2,132,199,0.4)] dark:bg-sky-500 dark:text-slate-950 dark:shadow-[0_0_12px_rgba(56,189,248,0.5)]'
                  : cell.isCurrentMonth
                  ? 'text-slate-800 dark:text-slate-100'
                  : 'text-slate-400 dark:text-slate-500/70'
              }`}
            >
              {cell.day}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
