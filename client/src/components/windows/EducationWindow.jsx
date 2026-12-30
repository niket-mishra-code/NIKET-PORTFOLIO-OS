import React from 'react';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { WindowEmpty, WindowError, WindowLoading } from './DataState';

export function EducationWindow({ onOpenApp }) {
  const { education, loading, isWakingUp, error, retryFetch } = usePortfolio();

  if (loading) {
    return (
      <WindowLoading variant="education" label="Loading education..." isWakingUp={isWakingUp} />
    );
  }
  if (error && education.length === 0) return <WindowError message={error} onRetry={retryFetch} />;

  return (
    <div className="flex flex-col gap-5 p-5 sm:p-6">
      <div>
        <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
          Education
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Academic degrees and accelerator programs synced from MongoDB
        </p>
      </div>

      {education.length === 0 ? (
        <WindowEmpty
          title="No education entries yet"
          description="Add your degrees or programs from the Admin Panel."
          actionLabel="Open Admin Panel"
          onAction={() => onOpenApp?.('admin')}
        />
      ) : (
        <div className="relative space-y-4 pl-6 before:absolute before:bottom-3 before:left-[9px] before:top-3 before:w-[2px] before:bg-gradient-to-b before:from-violet-500 before:via-indigo-500/60 before:to-transparent">
          {education.map((entry) => (
            <article
              key={entry._id || entry.institution}
              className="relative rounded-2xl border border-slate-900/10 bg-white/70 p-5 shadow-sm transition-colors duration-200 hover:border-violet-500/40 dark:border-white/10 dark:bg-slate-900/55 dark:shadow-none dark:hover:border-violet-400/35"
            >
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[22px] top-6 h-3.5 w-3.5 rounded-full border-2 border-white bg-violet-600 shadow-sm dark:border-[#0f172a] dark:bg-violet-400"
              />

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-400 via-purple-500 to-indigo-700 text-white shadow-md ring-1 ring-white/25">
                  <GraduationCap className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-bold leading-snug text-slate-900 dark:text-white">
                    {entry.institution}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-violet-700 dark:text-violet-300">
                    {entry.degree}
                  </p>

                  {(entry.score || entry.period || entry.location) && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {entry.score && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-500/15 dark:text-emerald-200">
                          <Award className="h-3.5 w-3.5" />
                          {entry.score}
                        </span>
                      )}
                      {entry.period && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-slate-900/[0.04] px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200">
                          <Calendar className="h-3.5 w-3.5 text-slate-400" />
                          {entry.period}
                        </span>
                      )}
                      {entry.location && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-slate-900/[0.04] px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200">
                          <MapPin className="h-3.5 w-3.5 text-slate-400" />
                          {entry.location}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
