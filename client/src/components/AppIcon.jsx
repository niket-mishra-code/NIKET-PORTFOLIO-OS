import React from 'react';
import {
  Cpu,
  FileText,
  FolderKanban,
  GraduationCap,
  Mail,
  ShieldCheck,
  User,
} from 'lucide-react';

const ICON_MAP = {
  user: User,
  folder: FolderKanban,
  cpu: Cpu,
  graduation: GraduationCap,
  file: FileText,
  mail: Mail,
  shield: ShieldCheck,
};

const SIZE_CLASSES = {
  xs: { box: 'w-4 h-4 rounded-[5px]', glyph: 'w-2.5 h-2.5', stroke: 2.2 },
  sm: { box: 'w-6 h-6 rounded-lg', glyph: 'w-3.5 h-3.5', stroke: 2.1 },
  md: { box: 'w-9 h-9 rounded-xl', glyph: 'w-5 h-5', stroke: 1.9 },
  lg: { box: 'w-12 h-12 rounded-2xl', glyph: 'w-6 h-6', stroke: 1.85 },
  xl: { box: 'w-14 h-14 rounded-2xl', glyph: 'w-7 h-7', stroke: 1.8 },
};

export function AppIcon({ app, size = 'md', className = '' }) {
  const Icon = ICON_MAP[app?.iconName] || FolderKanban;
  const preset = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center bg-gradient-to-br ${
        app?.gradient || 'from-sky-400 to-blue-600'
      } ${preset.box} shadow-[0_6px_16px_rgba(2,6,23,0.38)] ring-1 ring-inset ring-white/25 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Subtle top glass sheen */}
      <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent" />
      <Icon
        className={`relative text-white drop-shadow-[0_1px_2px_rgba(2,6,23,0.45)] ${preset.glyph}`}
        strokeWidth={preset.stroke}
      />
    </div>
  );
}

export function WindowsLogo({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2.5" width="9.2" height="9.2" rx="1.6" fill="url(#win-tl)" />
      <rect x="12.8" y="2.5" width="9.2" height="9.2" rx="1.6" fill="url(#win-tr)" />
      <rect x="2" y="13.3" width="9.2" height="9.2" rx="1.6" fill="url(#win-bl)" />
      <rect x="12.8" y="13.3" width="9.2" height="9.2" rx="1.6" fill="url(#win-br)" />
      <defs>
        <linearGradient id="win-tl" x1="2" y1="2.5" x2="11.2" y2="11.7" gradientUnits="userSpaceOnUse">
          <stop stopColor="#60a5fa" />
          <stop offset="1" stopColor="#38bdf8" />
        </linearGradient>
        <linearGradient id="win-tr" x1="12.8" y1="2.5" x2="22" y2="11.7" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38bdf8" />
          <stop offset="1" stopColor="#0ea5e9" />
        </linearGradient>
        <linearGradient id="win-bl" x1="2" y1="13.3" x2="11.2" y2="22.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563eb" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
        <linearGradient id="win-br" x1="12.8" y1="13.3" x2="22" y2="22.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0284c7" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
      </defs>
    </svg>
  );
}
