import React, { useState } from 'react';
import { Loader2, Pencil, Plus, X } from 'lucide-react';
import { skillsApi } from '../../../api/api';
import { usePortfolio } from '../../../context/PortfolioContext';
import { ConfirmDeleteButton } from './ConfirmDeleteButton';
import { cardCls, inputCls, labelCls, primaryBtnCls, secondaryBtnCls } from './formStyles';

const CATEGORY_META = [
  { id: 'technical', label: 'Technical Skills' },
  { id: 'databases', label: 'Databases' },
  { id: 'soft', label: 'Soft Skills' },
];

const EMPTY_SKILL = {
  name: '',
  category: 'technical',
  order: 0,
};

export function SkillsTab({ onNotify, onApiError }) {
  const { groupedSkills, upsertSkill, removeSkill } = usePortfolio();
  const [form, setForm] = useState(EMPTY_SKILL);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const resetForm = () => {
    setForm(EMPTY_SKILL);
    setEditingId(null);
  };

  const startEdit = (skill) => {
    setEditingId(skill._id);
    setForm({
      name: skill.name || '',
      category: skill.category || 'technical',
      order: Number(skill.order) || 0,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      name: form.name.trim(),
      category: form.category,
      order: Number(form.order) || 0,
    };

    try {
      if (editingId) {
        const updated = await skillsApi.update(editingId, payload);
        upsertSkill(updated);
        onNotify('success', `Updated skill "${updated.name}".`);
      } else {
        const created = await skillsApi.create(payload);
        upsertSkill(created);
        onNotify('success', `Added skill "${created.name}".`);
      }
      resetForm();
    } catch (err) {
      onApiError(err, 'Failed to save skill.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (skill) => {
    setDeletingId(skill._id);
    try {
      await skillsApi.remove(skill._id);
      removeSkill(skill._id);
      if (editingId === skill._id) resetForm();
      onNotify('success', `Deleted skill "${skill.name}".`);
    } catch (err) {
      onApiError(err, 'Failed to delete skill.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className={cardCls}>
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            {editingId ? 'Edit Skill' : 'Add New Skill'}
          </h3>
          {editingId && (
            <button type="button" onClick={resetForm} className={secondaryBtnCls}>
              <X className="h-3.5 w-3.5" />
              Cancel
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_170px_90px]">
          <div>
            <label className={labelCls}>Skill Name *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="e.g. TypeScript"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
              className={inputCls}
            >
              {CATEGORY_META.map((cat) => (
                <option key={cat.id} value={cat.id} className="bg-white text-slate-900 dark:bg-slate-900 dark:text-white">
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls}>Order</label>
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
            {saving ? 'Saving...' : editingId ? 'Update Skill' : 'Add Skill'}
          </button>
        </div>
      </form>

      {/* Grouped skill chips with inline Edit & Delete */}
      <div className="space-y-3">
        {CATEGORY_META.map((meta) => {
          const items = groupedSkills[meta.id] || [];
          return (
            <section key={meta.id} className={cardCls}>
              <div className="mb-2.5 flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                  {meta.label}
                </h4>
                <span className="rounded bg-slate-900/[0.06] px-2 py-0.5 text-[10.5px] font-medium text-slate-600 dark:bg-white/[0.07] dark:text-slate-300">
                  {items.length}
                </span>
              </div>

              {items.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400">No skills in this group.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <div
                      key={skill._id}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-900/10 bg-white/80 py-1 pl-2.5 pr-1 text-xs font-medium text-slate-800 dark:border-white/10 dark:bg-slate-950/60 dark:text-slate-100"
                    >
                      <span>{skill.name}</span>
                      <button
                        type="button"
                        onClick={() => startEdit(skill)}
                        aria-label={`Edit ${skill.name}`}
                        title={`Edit ${skill.name}`}
                        className="rounded-md p-1 text-slate-500 transition-colors hover:bg-sky-500/15 hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-300"
                      >
                        <Pencil className="h-3 w-3" />
                      </button>
                      <ConfirmDeleteButton
                        compact
                        label={`Delete ${skill.name}`}
                        disabled={deletingId === skill._id}
                        onConfirm={() => handleDelete(skill)}
                      />
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
