import React, { useEffect, useState } from 'react';
import { ExternalLink, FileText, Loader2, Save } from 'lucide-react';
import { profileApi } from '../../../api/api';
import { usePortfolio } from '../../../context/PortfolioContext';
import { cardCls, inputCls, labelCls, primaryBtnCls } from './formStyles';

const EMPTY_PROFILE = {
  name: '',
  role: '',
  location: '',
  phone: '',
  email: '',
  linkedin: '',
  github: '',
  summary: '',
  resumeUrl: '',
};

export function ProfileTab({ onNotify, onApiError }) {
  const { profile, setProfile } = usePortfolio();
  const [form, setForm] = useState(EMPTY_PROFILE);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(profile ? {
      name: profile.name || '',
      role: profile.role || '',
      location: profile.location || '',
      phone: profile.phone || '',
      email: profile.email || '',
      linkedin: profile.linkedin || '',
      github: profile.github || '',
      summary: profile.summary || '',
      resumeUrl: profile.resumeUrl || '',
    } : EMPTY_PROFILE);
  }, [profile]);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await profileApi.update(form);
      setProfile(updated);
      onNotify('success', 'Profile & Resume URL saved. Open windows updated live.');
    } catch (err) {
      onApiError(err, 'Failed to save profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Dedicated Resume URL highlight card */}
      <div className="rounded-2xl border border-rose-500/25 bg-rose-500/[0.06] p-4 dark:border-rose-400/25 dark:bg-rose-500/10">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-300">
            <FileText className="h-4 w-4" />
            Resume Download URL
          </div>
          {form.resumeUrl && (
            <a
              href={form.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-700 hover:underline dark:text-rose-300"
            >
              Test Link
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
        <input
          type="text"
          value={form.resumeUrl}
          onChange={handleChange('resumeUrl')}
          placeholder="https://... or /Niket-Mishra-Resume.pdf"
          className={inputCls}
        />
        <p className="mt-1.5 text-[11px] text-slate-600 dark:text-slate-300/80">
          Updates the &ldquo;Download Resume&rdquo; button in the Resume window immediately after saving.
        </p>
      </div>

      {/* Main Profile Fields */}
      <div className={cardCls}>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Full Name *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={handleChange('name')}
              placeholder="Niket Mishra"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Role / Title *</label>
            <input
              type="text"
              required
              value={form.role}
              onChange={handleChange('role')}
              placeholder="Full Stack Developer"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Location</label>
            <input
              type="text"
              value={form.location}
              onChange={handleChange('location')}
              placeholder="Banka, Bihar, 813102"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Phone</label>
            <input
              type="text"
              value={form.phone}
              onChange={handleChange('phone')}
              placeholder="7319722964"
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Email</label>
            <input
              type="email"
              value={form.email}
              onChange={handleChange('email')}
              placeholder="you@example.com"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>LinkedIn URL</label>
            <input
              type="url"
              value={form.linkedin}
              onChange={handleChange('linkedin')}
              placeholder="https://linkedin.com/in/..."
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>GitHub URL</label>
            <input
              type="url"
              value={form.github}
              onChange={handleChange('github')}
              placeholder="https://github.com/..."
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>About Summary</label>
            <textarea
              rows={4}
              value={form.summary}
              onChange={handleChange('summary')}
              placeholder="Brief professional summary..."
              className={inputCls}
            />
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <button type="submit" disabled={saving} className={primaryBtnCls}>
            {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
            {saving ? 'Saving...' : 'Save Profile & Resume'}
          </button>
        </div>
      </div>
    </form>
  );
}
