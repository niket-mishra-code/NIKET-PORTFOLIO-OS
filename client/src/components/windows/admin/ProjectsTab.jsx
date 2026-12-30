import React, { useState } from 'react';
import { Loader2, Pencil, Plus, X } from 'lucide-react';
import { projectsApi } from '../../../api/api';
import { usePortfolio } from '../../../context/PortfolioContext';
import { ConfirmDeleteButton } from './ConfirmDeleteButton';
import { cardCls, inputCls, labelCls, primaryBtnCls, secondaryBtnCls } from './formStyles';

const EMPTY_PROJECT = {
  title: '',
  type: 'Full-Stack Project',
  techStackText: '',
  description: '',
  github: '',
  liveUrl: '',
  order: 0,
};

export function ProjectsTab({ onNotify, onApiError }) {
  const { projects, upsertProject, removeProject } = usePortfolio();
  const [form, setForm] = useState(EMPTY_PROJECT);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const resetForm = () => {
    setForm(EMPTY_PROJECT);
    setEditingId(null);
  };

  const startEdit = (project) => {
    setEditingId(project._id);
    setForm({
      title: project.title || '',
      type: project.type || '',
      techStackText: Array.isArray(project.techStack) ? project.techStack.join(', ') : '',
      description: project.description || '',
      github: project.github || '',
      liveUrl: project.liveUrl || '',
      order: Number(project.order) || 0,
    });
  };

  const parsedTech = form.techStackText
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      title: form.title.trim(),
      type: form.type.trim(),
      techStack: parsedTech,
      description: form.description.trim(),
      github: form.github.trim(),
      liveUrl: form.liveUrl.trim(),
      order: Number(form.order) || 0,
    };

    try {
      if (editingId) {
        const updated = await projectsApi.update(editingId, payload);
        upsertProject(updated);
        onNotify('success', `Updated "${updated.title}".`);
      } else {
        const created = await projectsApi.create(payload);
        upsertProject(created);
        onNotify('success', `Added "${created.title}".`);
      }
      resetForm();
    } catch (err) {
      onApiError(err, 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (project) => {
    setDeletingId(project._id);
    try {
      await projectsApi.remove(project._id);
      removeProject(project._id);
      if (editingId === project._id) resetForm();
      onNotify('success', `Deleted "${project.title}".`);
    } catch (err) {
      onApiError(err, 'Failed to delete project.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className={cardCls}>
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            {editingId ? 'Edit Project' : 'Add New Project'}
          </h3>
          {editingId && (
            <button type="button" onClick={resetForm} className={secondaryBtnCls}>
              <X className="h-3.5 w-3.5" />
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Project Title *</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="e.g. Task Manager App"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Project Type</label>
            <input
              type="text"
              value={form.type}
              onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
              placeholder="Full-Stack Project"
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Tech Stack (comma-separated)</label>
            <input
              type="text"
              value={form.techStackText}
              onChange={(e) => setForm((p) => ({ ...p, techStackText: e.target.value }))}
              placeholder="React, Node.js, Express.js, MongoDB"
              className={inputCls}
            />
            {parsedTech.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {parsedTech.map((tech, idx) => (
                  <span
                    key={`${tech}-${idx}`}
                    className="rounded-md border border-amber-500/25 bg-amber-500/10 px-2 py-0.5 text-[10.5px] font-medium text-amber-800 dark:border-amber-400/25 dark:bg-amber-500/15 dark:text-amber-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Description *</label>
            <textarea
              rows={3}
              required
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="Describe what you built and the key tech used..."
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>GitHub URL</label>
            <input
              type="url"
              value={form.github}
              onChange={(e) => setForm((p) => ({ ...p, github: e.target.value }))}
              placeholder="https://github.com/..."
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Live Demo URL (optional)</label>
            <input
              type="url"
              value={form.liveUrl}
              onChange={(e) => setForm((p) => ({ ...p, liveUrl: e.target.value }))}
              placeholder="https://..."
              className={inputCls}
            />
          </div>
          <div className="sm:w-32">
            <label className={labelCls}>Sort Order</label>
            <input
              type="number"
              value={form.order}
              onChange={(e) => setForm((p) => ({ ...p, order: e.target.value }))}
              className={inputCls}
            />
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <button type="submit" disabled={saving} className={primaryBtnCls}>
            {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Plus className="h-3.5 w-3.5" />}
            {saving ? 'Saving...' : editingId ? 'Update Project' : 'Add Project'}
          </button>
        </div>
      </form>

      {/* Existing Projects List */}
      <div className="space-y-2.5">
        <div className="px-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Saved Projects ({projects.length})
        </div>
        {projects.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-900/15 p-5 text-center text-xs text-slate-500 dark:border-white/15 dark:text-slate-400">
            No projects in MongoDB yet.
          </div>
        ) : (
          projects.map((project) => (
            <div
              key={project._id}
              className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-slate-900/10 bg-white/70 p-4 dark:border-white/10 dark:bg-slate-900/50"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </span>
                  {project.type && (
                    <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:text-amber-300">
                      {project.type}
                    </span>
                  )}
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>
                {project.techStack?.length > 0 && (
                  <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {project.techStack.join(' • ')}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => startEdit(project)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-900/15 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:bg-white/[0.07] dark:text-slate-200 dark:hover:bg-white/15"
                >
                  <Pencil className="h-3 w-3" />
                  Edit
                </button>
                <ConfirmDeleteButton
                  disabled={deletingId === project._id}
                  onConfirm={() => handleDelete(project)}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
