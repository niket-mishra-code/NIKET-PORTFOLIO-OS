import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Monitor, Power, Search, UserCircle2, X } from 'lucide-react';
import { AppIcon } from './AppIcon';
import { ThemeToggle } from './ThemeToggle';
import { WALLPAPERS } from '../data/apps';
import { usePortfolio } from '../context/PortfolioContext';

export function StartMenu({
  isOpen,
  isDark,
  apps,
  openWindowIds,
  wallpaperId,
  onToggleTheme,
  onSelectWallpaper,
  onOpenApp,
  onCloseAll,
  onClose,
}) {
  const { profile } = usePortfolio();
  const [query, setQuery] = useState('');
  const searchRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      const timer = window.setTimeout(() => {
        if (window.innerWidth >= 768) {
          searchRef.current?.focus();
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  const filteredApps = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return apps;
    return apps.filter(
      (app) =>
        app.title.toLowerCase().includes(term) ||
        app.summary.toLowerCase().includes(term)
    );
  }, [apps, query]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-label="Start Menu"
      onClick={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      className="fixed bottom-14 left-2 right-2 z-[900] mx-auto flex max-h-[calc(100dvh-76px)] w-auto max-w-[540px] animate-menu-up flex-col overflow-hidden rounded-2xl border border-slate-900/10 bg-white/80 shadow-flyout-light backdrop-blur-2xl transition-colors duration-300 sm:left-1/2 sm:right-auto sm:w-[500px] sm:-translate-x-1/2 dark:border-white/15 dark:bg-[#0f172a]/85 dark:shadow-flyout"
    >
      {/* Search bar */}
      <div className="p-5 pb-3">
        <div className="relative flex items-center">
          <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-500 dark:text-slate-400" />
          <input
            ref={searchRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search apps and portfolio modules..."
            className="w-full rounded-full border border-slate-900/[0.12] bg-slate-900/[0.04] py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder-slate-500 outline-none transition-colors focus:border-sky-500/70 focus:bg-white/90 dark:border-white/[0.12] dark:bg-slate-950/60 dark:text-white dark:placeholder-slate-400 dark:focus:border-sky-400/70 dark:focus:bg-slate-950/80"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 rounded-full p-1 text-slate-500 hover:bg-slate-900/10 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Pinned apps grid */}
      <div className="os-scroll flex-1 overflow-y-auto px-5 pb-4">
        <div className="mb-3 flex items-center justify-between px-1">
          <span className="text-[13px] font-semibold text-slate-900 dark:text-white/95">
            {query ? 'Search Results' : 'Pinned'}
          </span>
          <span className="rounded-md bg-slate-900/[0.06] px-2 py-0.5 text-[11px] text-slate-600 dark:bg-white/[0.07] dark:text-slate-300">
            {filteredApps.length} {filteredApps.length === 1 ? 'app' : 'apps'}
          </span>
        </div>

        {filteredApps.length > 0 ? (
          <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4">
            {filteredApps.map((app) => {
              const isRunning = openWindowIds.includes(app.id);
              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => {
                    onOpenApp(app.id);
                    onClose();
                  }}
                  className="group relative flex flex-col items-center gap-2 rounded-xl px-2 py-3 text-center transition-colors hover:bg-slate-900/[0.06] active:scale-[0.97] dark:hover:bg-white/10"
                >
                  <div className="transition-transform duration-150 group-hover:scale-105">
                    <AppIcon app={app} size="md" />
                  </div>
                  <span className="line-clamp-1 text-xs font-medium text-slate-800 dark:text-slate-100/95">
                    {app.title}
                  </span>
                  {isRunning && (
                    <span
                      className="h-1 w-3 rounded-full bg-sky-600 dark:bg-sky-400"
                      title="Currently open"
                    />
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-slate-900/10 bg-slate-900/[0.02] py-8 text-center dark:border-white/10 dark:bg-white/[0.02]">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              No apps match &ldquo;{query}&rdquo;
            </p>
          </div>
        )}

        {/* Wallpaper selector */}
        <div className="mt-5 border-t border-slate-900/10 pt-4 dark:border-white/10">
          <div className="mb-2.5 flex items-center gap-1.5 px-1 text-[12px] font-medium text-slate-700 dark:text-slate-300">
            <Monitor className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            Wallpaper Theme
          </div>
          <div className="grid grid-cols-3 gap-2">
            {WALLPAPERS.map((wp) => {
              const selected = wp.id === wallpaperId;
              return (
                <button
                  key={wp.id}
                  type="button"
                  onClick={() => onSelectWallpaper(wp.id)}
                  className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition-all ${
                    selected
                      ? 'border-sky-500/70 bg-sky-500/15 text-slate-900 dark:border-sky-400/70 dark:bg-sky-500/15 dark:text-white'
                      : 'border-slate-900/10 bg-slate-900/[0.03] text-slate-700 hover:bg-slate-900/[0.07] dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:bg-white/[0.08]'
                  }`}
                >
                  <span
                    className={`h-5 w-5 shrink-0 rounded-md bg-gradient-to-br ${
                      isDark ? wp.swatch : wp.lightSwatch
                    } ring-1 ring-slate-900/10 dark:ring-white/20`}
                  />
                  <span className="truncate text-[11px] font-medium">{wp.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer bar with user badge, Dark/Light switch, and Close All action */}
      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-900/10 bg-slate-100/75 px-4 py-3 transition-colors duration-300 sm:px-5 dark:border-white/10 dark:bg-slate-950/55">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-indigo-600 text-white ring-1 ring-slate-900/10 dark:ring-white/25">
            <UserCircle2 className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <p className="text-xs font-semibold text-slate-900 dark:text-white">
              {profile?.name || 'Portfolio Desktop'}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {profile?.role || 'Live Portfolio OS'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} variant="menu" />

          <button
            type="button"
            onClick={() => {
              onCloseAll();
              onClose();
            }}
            disabled={openWindowIds.length === 0}
            aria-label="Close all windows"
            title={openWindowIds.length === 0 ? 'No open windows' : 'Close all windows'}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-900/[0.08] hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <Power className="h-3.5 w-3.5 text-rose-500 dark:text-rose-400" />
            <span className="hidden sm:inline">Close All</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
