import React, { useState } from 'react';
import { Loader2, Trash2 } from 'lucide-react';

export function ConfirmDeleteButton({
  onConfirm,
  disabled = false,
  compact = false,
  label = 'Delete',
}) {
  const [confirming, setConfirming] = useState(false);

  if (confirming) {
    return (
      <div className="inline-flex items-center gap-1">
        <button
          type="button"
          disabled={disabled}
          onClick={async () => {
            await onConfirm();
            setConfirming(false);
          }}
          className="inline-flex items-center gap-1 rounded-md bg-rose-600 px-2 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-rose-700 disabled:opacity-50"
        >
          {disabled && <Loader2 className="h-3 w-3 animate-spin" />}
          Confirm
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={() => setConfirming(false)}
          className="rounded-md border border-slate-900/15 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/15"
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => setConfirming(true)}
      aria-label={label}
      title={label}
      className={
        compact
          ? 'rounded-md p-1 text-slate-500 transition-colors hover:bg-rose-500/15 hover:text-rose-600 disabled:opacity-50 dark:text-slate-400 dark:hover:text-rose-300'
          : 'inline-flex items-center gap-1 rounded-lg border border-rose-500/25 bg-rose-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-rose-700 transition-colors hover:bg-rose-500/20 disabled:opacity-50 dark:border-rose-400/25 dark:bg-rose-500/15 dark:text-rose-300 dark:hover:bg-rose-500/25'
      }
    >
      <Trash2 className={compact ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
      {!compact && <span>{label}</span>}
    </button>
  );
}
