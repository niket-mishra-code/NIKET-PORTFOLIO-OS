import React from 'react';
import { ExternalLink, FolderKanban, Github, Globe, Layers } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { WindowEmpty, WindowError, WindowLoading } from './DataState';

export function ProjectsWindow({ onOpenApp }) {
  const { projects, loading, isWakingUp, error, retryFetch } = usePortfolio();

  if (loading) {
    return <WindowLoading variant="projects" label="Loading projects..." isWakingUp={isWakingUp} />;
  }
  if (error && projects.length === 0) return <WindowError message={error} onRetry={retryFetch} />;

  return (
    <div className="flex flex-col gap-5 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            Projects
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Live portfolio projects synced from MongoDB
          </p>
        </div>
        <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:border-amber-400/25 dark:bg-amber-500/15 dark:text-amber-300">
          {projects.length} {projects.length === 1 ? 'Project' : 'Projects'}
        </span>
      </div>

      {projects.length === 0 ? (
        <WindowEmpty
          title="No projects yet"
          description="Add your first project directly from the Admin Panel."
          actionLabel="Open Admin Panel"
          onAction={() => onOpenApp?.('admin')}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {projects.map((project) => (
            <article
              key={project._id || project.title}
              className="flex flex-col gap-4 rounded-2xl border border-slate-900/10 bg-white/70 p-5 shadow-sm transition-colors duration-200 hover:border-amber-500/40 dark:border-white/10 dark:bg-slate-900/55 dark:shadow-none dark:hover:border-amber-400/35"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 via-amber-500 to-orange-600 text-white shadow-md ring-1 ring-white/25">
                    <FolderKanban className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    {project.type && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/25 bg-amber-500/10 px-2 py-0.5 text-[10.5px] font-semibold text-amber-700 dark:border-amber-400/25 dark:bg-amber-500/15 dark:text-amber-300">
                        {project.type}
                      </span>
                    )}
                    <h3 className="mt-1.5 text-base font-bold leading-snug text-slate-900 sm:text-lg dark:text-white">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200/90">
                {project.description}
              </p>

              {/* Tech stack badges */}
              {Array.isArray(project.techStack) && project.techStack.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <Layers className="h-3.5 w-3.5" />
                    Tech Stack
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={`${tech}-${idx}`}
                        className="rounded-lg border border-slate-900/10 bg-slate-900/[0.04] px-2.5 py-1 text-xs font-medium text-slate-800 dark:border-white/10 dark:bg-white/[0.07] dark:text-slate-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Repository & optional Live Demo links */}
              {(project.github || project.liveUrl) && (
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/10 pt-4 dark:border-white/10">
                  <span className="min-w-0 break-all font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {project.github || project.liveUrl}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                      >
                        <Globe className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                      >
                        <Github className="h-3.5 w-3.5" />
                        View on GitHub
                        <ExternalLink className="h-3 w-3 opacity-80" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
