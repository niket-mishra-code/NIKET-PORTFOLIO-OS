import React from 'react';
import { AppIcon } from './AppIcon';

export function DesktopIcon({ app, isSelected, isMobile, onSelect, onOpen }) {
  const handleClick = (e) => {
    e.stopPropagation();
    onSelect(app.id);
    // On mobile/touch widths, single tap launches immediately for effortless usability.
    if (isMobile) {
      onOpen(app.id);
    }
  };

  const handleDoubleClick = (e) => {
    e.stopPropagation();
    onOpen(app.id);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      onOpen(app.id);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      onKeyDown={handleKeyDown}
      aria-label={`Open ${app.title}`}
      title={isMobile ? app.title : `${app.title} (Double-click to open)`}
      className={`group flex w-full max-w-[88px] sm:w-[84px] flex-col items-center gap-1.5 rounded-lg px-1.5 py-2 text-center outline-none transition-all duration-150 focus-visible:ring-2 focus-visible:ring-sky-500/80 ${
        isSelected
          ? 'bg-white/60 ring-1 ring-sky-500/45 shadow-sm backdrop-blur-sm dark:bg-white/15 dark:ring-white/30 dark:shadow-none'
          : 'hover:bg-white/40 active:scale-[0.97] dark:hover:bg-white/10'
      }`}
    >
      <div className="transition-transform duration-150 group-hover:scale-105">
        <AppIcon app={app} size="lg" />
      </div>
      <span className="icon-label-shadow line-clamp-2 text-[12px] font-medium leading-[1.25] tracking-[0.01em] text-slate-900 transition-colors duration-300 dark:text-white/95">
        {app.title}
      </span>
    </button>
  );
}
