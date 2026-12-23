import React from 'react';

export type BadgeTone =
  | 'neutral'
  | 'blue'
  | 'warning'
  | 'purple'
  | 'orange'
  | 'success'
  | 'error'
  | 'teal'
  | 'indigo';

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: 'bg-light-surface-container-high text-light-on-surface',
  blue: 'bg-blue-container text-on-blue-container',
  warning: 'bg-warning-container text-on-warning-container',
  purple: 'bg-purple-container text-on-purple-container',
  orange: 'bg-orange-container text-on-orange-container',
  success: 'bg-success-container text-on-success-container',
  error: 'bg-light-error-container text-light-on-error-container',
  teal: 'bg-teal-container text-on-teal-container',
  indigo: 'bg-indigo-container text-on-indigo-container',
};

const STATUS_TONE_MAP: Record<string, BadgeTone> = {
  Draft: 'neutral',
  Diajukan: 'blue',
  'Menunggu Atasan': 'warning',
  'Menunggu HRD': 'purple',
  Revisi: 'orange',
  Disetujui: 'success',
  Aktif: 'success',
  Ditolak: 'error',
  'Ditolak Atasan': 'error',
  'Ditolak HRD': 'error',
  Selesai: 'teal',
  Dibatalkan: 'neutral',
  Nonaktif: 'neutral',
};

export interface BadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  status?: string;
  className?: string;
}

export function Badge({ children, tone, status, className = '' }: BadgeProps) {
  const resolvedTone = tone ?? (status ? STATUS_TONE_MAP[status] ?? 'neutral' : 'neutral');
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-label-sm whitespace-nowrap ${TONE_CLASSES[resolvedTone]} ${className}`}
    >
      {children}
    </span>
  );
}
