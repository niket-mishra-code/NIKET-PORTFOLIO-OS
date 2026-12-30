import React from 'react';
import { AppIcon } from './AppIcon';
import { LayoutTemplate, Layers, Sparkles } from 'lucide-react';

export function WindowPreview({ app }) {
  return (
    <div className="flex h-full flex-col gap-5 p-5 sm:p-6">
      {/* Header banner */}
      <div className="flex flex-col gap-4 rounded-xl border border-slate-900/10 bg-slate-900/[0.03] p-4 transition-colors duration-300 sm:flex-row sm:items-center sm:justify-between sm:p-5 dark:border-white/10 dark:bg-white/[0.04]">
        <div className="flex items-center gap-4">
          <AppIcon app={app} size="xl" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white sm:text-xl">
                {app.title}
              </h2>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${app.badgeBg} ${app.accentText}`}
              >
                <Sparkles className="h-3 w-3" />
                UI Shell Preview
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300/85">{app.summary}</p>
          </div>
        </div>
      </div>

      {/* Planned sections grid */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
          <Layers className="h-3.5 w-3.5" />
          Planned Module Layout
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {app.plannedSections.map((section, idx) => (
            <div
              key={section}
              className="group rounded-xl border border-slate-900/10 bg-white/65 p-4 transition-colors duration-200 hover:border-sky-500/35 hover:bg-white/90 dark:border-white/10 dark:bg-slate-900/50 dark:hover:border-white/20 dark:hover:bg-slate-800/60"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
                  {section}
                </span>
                <span className="rounded bg-slate-900/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:bg-white/5 dark:text-slate-400">
                  0{idx + 1}
                </span>
              </div>
              <div className="mt-3 space-y-2">
                <div className="h-2 w-4/5 rounded-full bg-slate-900/[0.09] dark:bg-white/[0.08]" />
                <div className="h-2 w-3/5 rounded-full bg-slate-900/[0.06] dark:bg-white/[0.05]" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom status notice */}
      <div className="mt-auto flex items-start gap-3 rounded-xl border border-dashed border-slate-900/15 bg-slate-900/[0.03] px-4 py-3 text-xs leading-relaxed text-slate-600 transition-colors duration-300 dark:border-white/15 dark:bg-slate-950/35 dark:text-slate-300/80">
        <LayoutTemplate className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
        <p>
          Window shell ready. Try dragging the title bar, resizing any edge or corner,
          minimizing to the taskbar, or maximizing. Dynamic content and Express/MongoDB
          integration will plug into this view next.
        </p>
      </div>
    </div>
  );
}
