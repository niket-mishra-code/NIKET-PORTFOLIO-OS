import React from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  FileText,
  FolderKanban,
  Mail,
  MapPin,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { WindowEmpty, WindowError, WindowLoading } from './DataState';

export function AboutWindow({ onOpenApp }) {
  const { profile, initials, groupedSkills, education, loading, isWakingUp, error, retryFetch } =
    usePortfolio();

  if (loading) {
    return <WindowLoading variant="profile" label="Loading profile..." isWakingUp={isWakingUp} />;
  }
  if (error && !profile) return <WindowError message={error} onRetry={retryFetch} />;
  if (!profile) {
    return (
      <div className="p-5 sm:p-6">
        <WindowEmpty
          title="No profile found yet"
          description="Run the seed script or add your profile from the Admin Panel."
          actionLabel="Open Admin Panel"
          onAction={() => onOpenApp?.('admin')}
        />
      </div>
    );
  }

  const primaryEdu = education[0];

  return (
    <div className="flex flex-col gap-5 p-5 sm:p-6">
      {/* Profile Hero Card */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-900/10 bg-white/70 p-5 shadow-sm transition-colors duration-200 sm:p-6 dark:border-white/10 dark:bg-slate-900/55 dark:shadow-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-sky-400/20 blur-2xl dark:bg-sky-500/20"
        />

        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 text-xl font-bold tracking-tight text-white shadow-lg ring-1 ring-white/30">
            {initials}
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
              {profile.name}
            </h2>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5 font-medium text-sky-700 dark:text-sky-300">
                <Briefcase className="h-3.5 w-3.5 shrink-0" />
                {profile.role}
              </span>
              {profile.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  {profile.location}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Summary */}
        {profile.summary && (
          <p className="relative mt-5 text-sm leading-relaxed text-slate-700 dark:text-slate-200/90">
            {profile.summary}
          </p>
        )}

        {/* Quick actions */}
        <div className="relative mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onOpenApp?.('projects')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            <FolderKanban className="h-3.5 w-3.5" />
            View Projects
          </button>
          <button
            type="button"
            onClick={() => onOpenApp?.('resume')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-900/15 bg-white/80 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </button>
          <button
            type="button"
            onClick={() => onOpenApp?.('contact')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-900/15 bg-white/80 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
          >
            <Mail className="h-3.5 w-3.5" />
            Contact
          </button>
        </div>
      </section>

      {/* Live Snapshot Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => onOpenApp?.('skills')}
          className="group flex items-start justify-between gap-3 rounded-xl border border-slate-900/10 bg-white/60 p-4 text-left transition-colors hover:border-sky-500/40 hover:bg-white/85 dark:border-white/10 dark:bg-slate-900/45 dark:hover:border-sky-400/40 dark:hover:bg-slate-800/60"
        >
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              <Code2 className="h-3.5 w-3.5" />
              Skills
            </div>
            <p className="mt-1.5 text-sm font-medium text-slate-800 dark:text-slate-100">
              {groupedSkills.technical.length} Technical Skills
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {groupedSkills.databases.length} Databases &bull; {groupedSkills.soft.length} Soft Skills
            </p>
          </div>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-600 dark:group-hover:text-sky-300" />
        </button>

        <button
          type="button"
          onClick={() => onOpenApp?.('education')}
          className="group flex items-start justify-between gap-3 rounded-xl border border-slate-900/10 bg-white/60 p-4 text-left transition-colors hover:border-sky-500/40 hover:bg-white/85 dark:border-white/10 dark:bg-slate-900/45 dark:hover:border-sky-400/40 dark:hover:bg-slate-800/60"
        >
          <div className="min-w-0">
            <div className="text-xs font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-300">
              Education
            </div>
            <p className="mt-1.5 truncate text-sm font-medium text-slate-800 dark:text-slate-100">
              {primaryEdu ? primaryEdu.degree : 'View Education'}
            </p>
            <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
              {primaryEdu
                ? [primaryEdu.institution, primaryEdu.period].filter(Boolean).join(' • ')
                : `${education.length} entries`}
            </p>
          </div>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-600 dark:group-hover:text-sky-300" />
        </button>
      </div>
    </div>
  );
}
