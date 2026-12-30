import React, { useState } from 'react';
import { Loader2, Pencil, Plus, X } from 'lucide-react';
import { educationApi } from '../../../api/api';
import { usePortfolio } from '../../../context/PortfolioContext';
import { ConfirmDeleteButton } from './ConfirmDeleteButton';
import { cardCls, inputCls, labelCls, primaryBtnCls, secondaryBtnCls } from './formStyles';

const EMPTY_EDU = {
  institution: '',
  degree: '',
  score: '',
  period: '',
  location: '',
  order: 0,
};

export function EducationTab({ onNotify, onApiError }) {
  const { education, upsertEducation, removeEducation } = usePortfolio();
  const [form, setForm] = useState(EMPTY_EDU);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const resetForm = () => {
    setForm(EMPTY_EDU);
    setEditingId(null);
  };

  const startEdit = (entry) => {
    setEditingId(entry._id);
    setForm({
      institution: entry.institution || '',
      degree: entry.degree || '',
      score: entry.score || '',
      period: entry.period || '',
      location: entry.location || '',
      order: Number(entry.order) || 0,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      institution: form.institution.trim(),
      degree: form.degree.trim(),
      score: form.score.trim(),
      period: form.period.trim(),
      location: form.location.trim(),
      order: Number(form.order) || 0,
    };

    try {
      if (editingId) {
        const updated = await educationApi.update(editingId, payload);
        upsertEducation(updated);
        onNotify('success', `Updated "${updated.institution}".`);
      } else {
        const created = await educationApi.create(payload);
        upsertEducation(created);
        onNotify('success', `Added "${created.institution}".`);
      }
      resetForm();
    } catch (err) {
      onApiError(err, 'Failed to save education entry.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (entry) => {
    setDeletingId(entry._id);
    try {
      await educationApi.remove(entry._id);
      removeEducation(entry._id);
      if (editingId === entry._id) resetForm();
      onNotify('success', `Deleted "${entry.institution}".`);
    } catch (err) {
      onApiError(err, 'Failed to delete education entry.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className={cardCls}>
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            {editingId ? 'Edit Education Entry' : 'Add Education Entry'}
          </h3>
          {editingId && (
            <button type="button" onClick={resetForm} className={secondaryBtnCls}>
              <X className="h-3.5 w-3.5" />
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelCls}>Institution *</label>
            <input
              type="text"
              required
              value={form.institution}
              onChange={(e) => setForm((p) => ({ ...p, institution: e.target.value }))}
              placeholder="VGU (Vivekananda Global University)"
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Degree / Program *</label>
            <input
              type="text"
              required
              value={form.degree}
              onChange={(e) => setForm((p) => ({ ...p, degree: e.target.value }))}
              placeholder="BCA - UX Design"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Score / CGPA</label>
            <input
              type="text"
              value={form.score}
              onChange={(e) => setForm((p) => ({ ...p, score: e.target.value }))}
              placeholder="CGPA: 7.62"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Period / Graduation</label>
            <input
              type="text"
              value={form.period}
              onChange={(e) => setForm((p) => ({ ...p, period: e.target.value }))}
              placeholder="Jul 2026"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Location</label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
              placeholder="Jaipur"
              className={inputCls}
            />
          </div>
          <div>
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
            {saving ? 'Saving...' : editingId ? 'Update Entry' : 'Add Entry'}
          </button>
        </div>
      </form>

      {/* Saved Education Entries */}
      <div className="space-y-2.5">
        <div className="px-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Saved Education ({education.length})
        </div>
        {education.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-900/15 p-5 text-center text-xs text-slate-500 dark:border-white/15 dark:text-slate-400">
            No education entries in MongoDB yet.
          </div>
        ) : (
          education.map((entry) => (
            <div
              key={entry._id}
              className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-slate-900/10 bg-white/70 p-4 dark:border-white/10 dark:bg-slate-900/50"
            >
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {entry.institution}
                </p>
                <p className="mt-0.5 text-xs font-medium text-violet-700 dark:text-violet-300">
                  {entry.degree}
                </p>
                {(entry.score || entry.period || entry.location) && (
                  <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                    {[entry.score, entry.period, entry.location].filter(Boolean).join(' • ')}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => startEdit(entry)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-900/15 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:bg-white/[0.07] dark:text-slate-200 dark:hover:bg-white/15"
                >
                  <Pencil className="h-3 w-3" />
                  Edit
                </button>
                <ConfirmDeleteButton
                  disabled={deletingId === entry._id}
                  onConfirm={() => handleDelete(entry)}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
