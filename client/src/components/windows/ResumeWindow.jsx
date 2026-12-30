import React from 'react';
import {
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Printer,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { WindowEmpty, WindowError, WindowLoading } from './DataState';

export function ResumeWindow({ onOpenApp }) {
  const {
    profile,
    groupedSkills,
    projects,
    education,
    resumeUrl,
    loading,
    isWakingUp,
    error,
    retryFetch,
  } = usePortfolio();

  if (loading) {
    return <WindowLoading variant="resume" label="Loading resume data..." isWakingUp={isWakingUp} />;
  }
  if (error && !profile && projects.length === 0) {
    return <WindowError message={error} onRetry={retryFetch} />;
  }
  if (!profile) {
    return (
      <div className="p-5 sm:p-6">
        <WindowEmpty
          title="Resume profile not available yet"
          description="Seed the database or update your profile and resume link in the Admin Panel."
          actionLabel="Open Admin Panel"
          onAction={() => onOpenApp?.('admin')}
        />
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col gap-4 p-4 sm:p-6">
      {/* Top Action Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-900/10 bg-white/70 px-4 py-3 dark:border-white/10 dark:bg-slate-900/55">
        <div className="min-w-0">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            Resume Preview
          </h2>
          <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
            {resumeUrl
              ? 'Live summary & MongoDB-managed download link'
              : 'No download URL set — update resumeUrl in Admin Panel'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-900/15 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / Save PDF
          </button>

          {resumeUrl ? (
            <a
              href={resumeUrl}
              download="Niket-Mishra-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-rose-500 to-pink-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:from-rose-600 hover:to-pink-700 hover:shadow-md"
            >
              <Download className="h-3.5 w-3.5" />
              Download Resume
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-lg bg-slate-400/50 px-4 py-2 text-xs font-semibold text-white/80 dark:bg-white/10 dark:text-slate-400"
            >
              <Download className="h-3.5 w-3.5" />
              Download Resume
            </button>
          )}
        </div>
      </div>

      {/* Printable Resume Summary Sheet */}
      <article
        id="resume-print-sheet"
        className="mx-auto w-full max-w-[680px] rounded-xl border border-slate-900/10 bg-white p-5 text-slate-900 shadow-sm sm:p-7 dark:border-white/15 dark:bg-slate-950/75 dark:text-slate-100 dark:shadow-none"
      >
        {/* Header */}
        <header className="border-b border-slate-900/10 pb-4 dark:border-white/10">
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
            {profile.name}
          </h1>
          <p className="mt-0.5 text-sm font-semibold text-sky-700 dark:text-sky-300">
            {profile.role}
          </p>

          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600 dark:text-slate-300">
            {profile.location && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 shrink-0" />
                {profile.location}
              </span>
            )}
            {profile.phone && (
              <a
                href={`tel:${profile.phone}`}
                className="inline-flex items-center gap-1 hover:text-sky-600 dark:hover:text-sky-300"
              >
                <Phone className="h-3 w-3 shrink-0" />
                {profile.phone}
              </a>
            )}
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1 break-all hover:text-sky-600 dark:hover:text-sky-300"
              >
                <Mail className="h-3 w-3 shrink-0" />
                {profile.email}
              </a>
            )}
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-sky-600 dark:hover:text-sky-300"
              >
                <Linkedin className="h-3 w-3 shrink-0" />
                LinkedIn
              </a>
            )}
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-sky-600 dark:hover:text-sky-300"
              >
                <Github className="h-3 w-3 shrink-0" />
                GitHub
              </a>
            )}
          </div>
        </header>

        {/* Summary */}
        {profile.summary && (
          <section className="mt-4">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Summary
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-[13px] dark:text-slate-200/90">
              {profile.summary}
            </p>
          </section>
        )}

        {/* Skills */}
        {(groupedSkills.technical.length > 0 ||
          groupedSkills.databases.length > 0 ||
          groupedSkills.soft.length > 0) && (
          <section className="mt-4 border-t border-slate-900/[0.07] pt-4 dark:border-white/[0.08]">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Skills
            </h3>
            <div className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200/90">
              {groupedSkills.technical.length > 0 && (
                <p>
                  <strong className="text-slate-900 dark:text-white">Technical Skills:</strong>{' '}
                  {groupedSkills.technical.map((s) => s.name).join(', ')}
                </p>
              )}
              {groupedSkills.databases.length > 0 && (
                <p>
                  <strong className="text-slate-900 dark:text-white">Databases:</strong>{' '}
                  {groupedSkills.databases.map((s) => s.name).join(', ')}
                </p>
              )}
              {groupedSkills.soft.length > 0 && (
                <p>
                  <strong className="text-slate-900 dark:text-white">Soft Skills:</strong>{' '}
                  {groupedSkills.soft.map((s) => s.name).join(', ')}
                </p>
              )}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section className="mt-4 border-t border-slate-900/[0.07] pt-4 dark:border-white/[0.08]">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Projects
            </h3>
            <div className="mt-2 space-y-2.5">
              {projects.map((project) => (
                <div key={project._id || project.title}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-xs font-bold text-slate-900 sm:text-[13px] dark:text-white">
                      {project.title}{' '}
                      {project.type && (
                        <span className="font-normal text-slate-500 dark:text-slate-400">
                          ({project.type})
                        </span>
                      )}
                    </p>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-medium text-sky-600 hover:underline dark:text-sky-300"
                      >
                        GitHub Repository
                      </a>
                    )}
                  </div>
                  {project.techStack?.length > 0 && (
                    <p className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {project.techStack.join(' • ')}
                    </p>
                  )}
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-200/90">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section className="mt-4 border-t border-slate-900/[0.07] pt-4 dark:border-white/[0.08]">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Education
            </h3>
            <div className="mt-2 space-y-2">
              {education.map((entry) => (
                <div
                  key={entry._id || entry.institution}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 text-xs"
                >
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {entry.institution}
                    </span>{' '}
                    &mdash;{' '}
                    <span className="text-slate-700 dark:text-slate-200">{entry.degree}</span>
                  </div>
                  {(entry.score || entry.period || entry.location) && (
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {[entry.score, entry.period, entry.location].filter(Boolean).join(' | ')}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
}
