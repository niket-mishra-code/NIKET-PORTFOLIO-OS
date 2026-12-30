import React from 'react';
import { AlertCircle, Loader2, RefreshCw, WifiOff } from 'lucide-react';

function SkeletonBar({ className = '' }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-slate-900/[0.08] dark:bg-white/[0.09] ${className}`}
    />
  );
}

function SkeletonCard({ children, className = '' }) {
  return (
    <div
      className={`rounded-2xl border border-slate-900/[0.08] bg-white/60 p-5 dark:border-white/10 dark:bg-slate-900/45 ${className}`}
    >
      {children}
    </div>
  );
}

export function WindowLoading({
  variant = 'default',
  label = 'Loading live data from server...',
  isWakingUp = false,
}) {
  const statusPill = (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-wrap items-center gap-2 rounded-xl border border-sky-500/20 bg-sky-500/[0.07] px-3 py-2 text-xs text-sky-800 dark:border-sky-400/20 dark:bg-sky-500/10 dark:text-sky-200"
    >
      <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" />
      <span className="font-medium">
        {isWakingUp
          ? 'Server is waking up — first load may take a few seconds...'
          : label}
      </span>
    </div>
  );

  if (variant === 'profile') {
    return (
      <div className="flex flex-col gap-5 p-4 sm:p-6">
        {statusPill}
        <SkeletonCard className="p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <SkeletonBar className="h-16 w-16 shrink-0 rounded-2xl" />
            <div className="flex-1 space-y-2.5">
              <SkeletonBar className="h-6 w-48 max-w-[75%]" />
              <div className="flex flex-wrap gap-2">
                <SkeletonBar className="h-4 w-32" />
                <SkeletonBar className="h-4 w-28" />
              </div>
            </div>
          </div>
          <div className="mt-5 space-y-2.5">
            <SkeletonBar className="h-3.5 w-full" />
            <SkeletonBar className="h-3.5 w-11/12" />
            <SkeletonBar className="h-3.5 w-3/4" />
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <SkeletonBar className="h-8 w-28" />
            <SkeletonBar className="h-8 w-24" />
            <SkeletonBar className="h-8 w-24" />
          </div>
        </SkeletonCard>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <SkeletonCard className="p-4">
            <SkeletonBar className="h-3 w-16" />
            <SkeletonBar className="mt-2.5 h-4 w-36" />
            <SkeletonBar className="mt-2 h-3 w-28" />
          </SkeletonCard>
          <SkeletonCard className="p-4">
            <SkeletonBar className="h-3 w-20" />
            <SkeletonBar className="mt-2.5 h-4 w-32" />
            <SkeletonBar className="mt-2 h-3 w-40" />
          </SkeletonCard>
        </div>
      </div>
    );
  }

  if (variant === 'projects') {
    return (
      <div className="flex flex-col gap-5 p-4 sm:p-6">
        {statusPill}
        <div className="flex items-center justify-between gap-2">
          <div className="space-y-2">
            <SkeletonBar className="h-5 w-28" />
            <SkeletonBar className="h-3 w-48 max-w-[65vw]" />
          </div>
          <SkeletonBar className="h-6 w-20 rounded-full" />
        </div>
        <SkeletonCard>
          <div className="flex items-start gap-3.5">
            <SkeletonBar className="h-11 w-11 shrink-0 rounded-xl" />
            <div className="flex-1 space-y-2">
              <SkeletonBar className="h-4 w-28 rounded-full" />
              <SkeletonBar className="h-5 w-3/4" />
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <SkeletonBar className="h-3.5 w-full" />
            <SkeletonBar className="h-3.5 w-5/6" />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <SkeletonBar className="h-6 w-20" />
            <SkeletonBar className="h-6 w-24" />
            <SkeletonBar className="h-6 w-20" />
            <SkeletonBar className="h-6 w-16" />
          </div>
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-900/[0.06] pt-4 dark:border-white/[0.08]">
            <SkeletonBar className="h-3 w-48 max-w-[50%]" />
            <SkeletonBar className="h-8 w-32" />
          </div>
        </SkeletonCard>
      </div>
    );
  }

  if (variant === 'skills') {
    return (
      <div className="flex flex-col gap-5 p-4 sm:p-6">
        {statusPill}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-2">
            <SkeletonBar className="h-5 w-20" />
            <SkeletonBar className="h-3 w-48" />
          </div>
          <div className="flex flex-wrap gap-1.5">
            <SkeletonBar className="h-7 w-12 rounded-full" />
            <SkeletonBar className="h-7 w-24 rounded-full" />
            <SkeletonBar className="h-7 w-20 rounded-full" />
          </div>
        </div>
        {[8, 2, 3].map((count, groupIdx) => (
          <SkeletonCard key={groupIdx} className="p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <SkeletonBar className="h-3.5 w-32" />
              <SkeletonBar className="h-5 w-7" />
            </div>
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: count }).map((_, chipIdx) => (
                <SkeletonBar
                  key={chipIdx}
                  className={`h-7 ${chipIdx % 3 === 0 ? 'w-24' : chipIdx % 2 === 0 ? 'w-20' : 'w-16'}`}
                />
              ))}
            </div>
          </SkeletonCard>
        ))}
      </div>
    );
  }

  if (variant === 'education') {
    return (
      <div className="flex flex-col gap-5 p-4 sm:p-6">
        {statusPill}
        <div className="space-y-2">
          <SkeletonBar className="h-5 w-28" />
          <SkeletonBar className="h-3 w-52 max-w-[70vw]" />
        </div>
        {[0, 1].map((idx) => (
          <SkeletonCard key={idx}>
            <div className="flex items-start gap-3.5">
              <SkeletonBar className="h-10 w-10 shrink-0 rounded-xl" />
              <div className="flex-1 space-y-2.5">
                <SkeletonBar className="h-4 w-3/4" />
                <SkeletonBar className="h-3.5 w-1/2" />
                <div className="flex flex-wrap gap-2 pt-1">
                  <SkeletonBar className="h-6 w-24 rounded-full" />
                  <SkeletonBar className="h-6 w-20 rounded-full" />
                </div>
              </div>
            </div>
          </SkeletonCard>
        ))}
      </div>
    );
  }

  if (variant === 'resume') {
    return (
      <div className="flex flex-col gap-4 p-4 sm:p-6">
        {statusPill}
        <SkeletonCard className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="space-y-1.5">
            <SkeletonBar className="h-4 w-32" />
            <SkeletonBar className="h-3 w-48 max-w-[60vw]" />
          </div>
          <div className="flex gap-2">
            <SkeletonBar className="h-8 w-28" />
            <SkeletonBar className="h-8 w-32" />
          </div>
        </SkeletonCard>
        <SkeletonCard className="mx-auto w-full max-w-[680px] space-y-4 p-5 sm:p-7">
          <div className="space-y-2 border-b border-slate-900/[0.06] pb-4 dark:border-white/[0.08]">
            <SkeletonBar className="h-6 w-44" />
            <SkeletonBar className="h-4 w-32" />
            <div className="flex flex-wrap gap-3 pt-2">
              <SkeletonBar className="h-3 w-28" />
              <SkeletonBar className="h-3 w-24" />
              <SkeletonBar className="h-3 w-44" />
            </div>
          </div>
          <div className="space-y-2">
            <SkeletonBar className="h-3 w-20" />
            <SkeletonBar className="h-3.5 w-full" />
            <SkeletonBar className="h-3.5 w-10/12" />
          </div>
          <div className="space-y-2 pt-2">
            <SkeletonBar className="h-3 w-16" />
            <SkeletonBar className="h-3.5 w-full" />
            <SkeletonBar className="h-3.5 w-3/4" />
          </div>
        </SkeletonCard>
      </div>
    );
  }

  if (variant === 'contact') {
    return (
      <div className="flex flex-col gap-5 p-4 sm:p-6">
        {statusPill}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-2">
            <SkeletonBar className="h-5 w-24" />
            <SkeletonBar className="h-3 w-44" />
          </div>
          <SkeletonBar className="h-6 w-32 rounded-full" />
        </div>
        {[0, 1].map((idx) => (
          <SkeletonCard key={idx} className="flex items-center justify-between gap-3 p-4">
            <div className="flex items-center gap-3.5">
              <SkeletonBar className="h-10 w-10 shrink-0 rounded-xl" />
              <div className="space-y-1.5">
                <SkeletonBar className="h-3 w-14" />
                <SkeletonBar className="h-4 w-44 max-w-[45vw]" />
              </div>
            </div>
            <SkeletonBar className="h-7 w-16" />
          </SkeletonCard>
        ))}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <SkeletonCard className="p-4">
            <div className="flex items-center gap-3">
              <SkeletonBar className="h-10 w-10 shrink-0 rounded-xl" />
              <div className="space-y-1.5">
                <SkeletonBar className="h-4 w-20" />
                <SkeletonBar className="h-3 w-32" />
              </div>
            </div>
          </SkeletonCard>
          <SkeletonCard className="p-4">
            <div className="flex items-center gap-3">
              <SkeletonBar className="h-10 w-10 shrink-0 rounded-xl" />
              <div className="space-y-1.5">
                <SkeletonBar className="h-4 w-16" />
                <SkeletonBar className="h-3 w-36" />
              </div>
            </div>
          </SkeletonCard>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-[220px] flex-col items-center justify-center gap-3 p-6 text-center">
      <Loader2 className="h-6 w-6 animate-spin text-sky-600 dark:text-sky-400" />
      <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
        {isWakingUp
          ? 'Server is waking up — first load may take a few seconds...'
          : label}
      </p>
    </div>
  );
}

export function WindowError({ message, onRetry }) {
  const isNetworkLike = /waking up|unreachable|cannot reach|timed out|network/i.test(
    message || ''
  );
  const Icon = isNetworkLike ? WifiOff : AlertCircle;

  return (
    <div className="flex h-full min-h-[240px] flex-col items-center justify-center gap-3 p-6 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-500/25 bg-rose-500/10 text-rose-600 dark:border-rose-400/25 dark:bg-rose-500/15 dark:text-rose-300">
        <Icon className="h-5 w-5" />
      </div>
      <div className="max-w-sm space-y-1.5">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
          {isNetworkLike ? 'Server is waking up or unreachable' : 'Unable to load data'}
        </h3>
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {message || 'Please wait a moment and try again.'}
        </p>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-1 inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Retry
        </button>
      )}
    </div>
  );
}

export function WindowEmpty({ title, description, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-900/15 bg-white/45 px-5 py-10 text-center dark:border-white/15 dark:bg-slate-900/35">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{title}</h3>
      {description && (
        <p className="max-w-sm text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {description}
        </p>
      )}
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-slate-900/15 bg-white/85 px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
