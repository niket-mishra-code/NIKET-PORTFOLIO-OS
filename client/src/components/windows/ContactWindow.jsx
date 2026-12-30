import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { WindowEmpty, WindowError, WindowLoading } from './DataState';

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

export function ContactWindow({ onOpenApp }) {
  const { profile, loading, isWakingUp, error, retryFetch } = usePortfolio();
  const [copiedKey, setCopiedKey] = useState(null);

  if (loading) {
    return (
      <WindowLoading variant="contact" label="Loading contact details..." isWakingUp={isWakingUp} />
    );
  }
  if (error && !profile) return <WindowError message={error} onRetry={retryFetch} />;
  if (!profile) {
    return (
      <div className="p-5 sm:p-6">
        <WindowEmpty
          title="No contact details found"
          description="Add your contact info from the Admin Panel."
          actionLabel="Open Admin Panel"
          onAction={() => onOpenApp?.('admin')}
        />
      </div>
    );
  }

  const handleCopy = async (key, value) => {
    try {
      await copyText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      // Fail quietly if clipboard access is denied.
    }
  };

  const directItems = [
    profile.phone && {
      key: 'phone',
      label: 'Phone',
      value: profile.phone,
      href: `tel:${profile.phone}`,
      icon: Phone,
      iconBg: 'from-emerald-400 to-teal-600',
    },
    profile.email && {
      key: 'email',
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
      iconBg: 'from-cyan-400 to-blue-600',
    },
  ].filter(Boolean);

  const socialItems = [
    profile.linkedin && {
      key: 'linkedin',
      label: 'LinkedIn',
      value: profile.linkedin,
      href: profile.linkedin,
      icon: Linkedin,
      iconBg: 'from-sky-500 to-blue-700',
    },
    profile.github && {
      key: 'github',
      label: 'GitHub',
      value: profile.github,
      href: profile.github,
      icon: Github,
      iconBg: 'from-slate-600 to-slate-900',
    },
  ].filter(Boolean);

  return (
    <div className="flex flex-col gap-5 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            Contact
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Direct contact details synced from MongoDB
          </p>
        </div>

        {profile.location && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-white/65 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200">
            <MapPin className="h-3 w-3 text-sky-600 dark:text-sky-400" />
            {profile.location}
          </span>
        )}
      </div>

      {/* Direct contact cards with one-click copy */}
      {directItems.length > 0 && (
        <div className="space-y-3">
          {directItems.map((item) => {
            const Icon = item.icon;
            const isCopied = copiedKey === item.key;

            return (
              <div
                key={item.key}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-900/10 bg-white/70 p-4 shadow-sm transition-colors hover:border-sky-500/35 dark:border-white/10 dark:bg-slate-900/55 dark:shadow-none dark:hover:border-sky-400/35"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.iconBg} text-white shadow-sm ring-1 ring-white/25`}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {item.label}
                    </div>
                    <a
                      href={item.href}
                      className="block break-all text-sm font-semibold text-slate-900 hover:text-sky-600 dark:text-white dark:hover:text-sky-300"
                    >
                      {item.value}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(item.key, item.value)}
                  aria-label={`Copy ${item.label}`}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                    isCopied
                      ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:border-emerald-400/40 dark:bg-emerald-500/20 dark:text-emerald-200'
                      : 'border-slate-900/10 bg-slate-900/[0.04] text-slate-700 hover:bg-slate-900/[0.08] dark:border-white/[0.12] dark:bg-white/[0.07] dark:text-slate-100 dark:hover:bg-white/15'
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Social Links */}
      {socialItems.length > 0 && (
        <div className="space-y-2.5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Profiles
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {socialItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.key}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-900/10 bg-white/70 p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-500/40 dark:border-white/10 dark:bg-slate-900/55 dark:shadow-none dark:hover:border-sky-400/40"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.iconBg} text-white shadow-sm ring-1 ring-white/25`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {item.label}
                      </div>
                      <div className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                        {item.value.replace(/^https?:\/\//, '')}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-sky-600 dark:group-hover:text-sky-300" />
                </a>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
