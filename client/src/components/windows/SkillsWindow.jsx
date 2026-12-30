import React, { useState } from 'react';
import { Code2, Database, Sparkles } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { WindowEmpty, WindowError, WindowLoading } from './DataState';

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'technical', label: 'Technical Skills' },
  { id: 'databases', label: 'Databases' },
  { id: 'soft', label: 'Soft Skills' },
];

export function SkillsWindow({ onOpenApp }) {
  const { skills, groupedSkills, loading, isWakingUp, error, retryFetch } = usePortfolio();
  const [activeTab, setActiveTab] = useState('all');

  if (loading) {
    return <WindowLoading variant="skills" label="Loading skills..." isWakingUp={isWakingUp} />;
  }
  if (error && skills.length === 0) return <WindowError message={error} onRetry={retryFetch} />;

  const sections = [
    {
      id: 'technical',
      title: 'Technical Skills',
      icon: Code2,
      items: groupedSkills.technical,
      accentHeader: 'text-emerald-700 dark:text-emerald-300',
      chipClass:
        'border-emerald-500/25 bg-emerald-500/10 text-emerald-900 dark:border-emerald-400/25 dark:bg-emerald-500/15 dark:text-emerald-100',
    },
    {
      id: 'databases',
      title: 'Databases',
      icon: Database,
      items: groupedSkills.databases,
      accentHeader: 'text-sky-700 dark:text-sky-300',
      chipClass:
        'border-sky-500/25 bg-sky-500/10 text-sky-900 dark:border-sky-400/25 dark:bg-sky-500/15 dark:text-sky-100',
    },
    {
      id: 'soft',
      title: 'Soft Skills',
      icon: Sparkles,
      items: groupedSkills.soft,
      accentHeader: 'text-violet-700 dark:text-violet-300',
      chipClass:
        'border-violet-500/25 bg-violet-500/10 text-violet-900 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-100',
    },
  ];

  const visibleSections =
    activeTab === 'all' ? sections : sections.filter((s) => s.id === activeTab);

  return (
    <div className="flex flex-col gap-5 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            Skills
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Live technical stack, databases, and soft skills
          </p>
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Skill categories">
          {CATEGORIES.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(cat.id)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                    : 'border border-slate-900/10 bg-white/60 text-slate-700 hover:bg-white dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300 dark:hover:bg-white/10'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {skills.length === 0 ? (
        <WindowEmpty
          title="No skills added yet"
          description="Use the Admin Panel to add skills under Technical, Databases, or Soft Skills."
          actionLabel="Open Admin Panel"
          onAction={() => onOpenApp?.('admin')}
        />
      ) : (
        <div className="flex flex-col gap-4">
          {visibleSections.map((section) => {
            const Icon = section.icon;
            return (
              <section
                key={section.id}
                className="rounded-2xl border border-slate-900/10 bg-white/70 p-4 shadow-sm sm:p-5 dark:border-white/10 dark:bg-slate-900/55 dark:shadow-none"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div
                    className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${section.accentHeader}`}
                  >
                    <Icon className="h-4 w-4" />
                    {section.title}
                  </div>
                  <span className="rounded-md bg-slate-900/[0.06] px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-white/[0.07] dark:text-slate-300">
                    {section.items.length}
                  </span>
                </div>

                {section.items.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    No skills in this category yet.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {section.items.map((skill) => (
                      <span
                        key={skill._id || `${skill.category}-${skill.name}`}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-transform duration-150 hover:-translate-y-0.5 ${section.chipClass}`}
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
