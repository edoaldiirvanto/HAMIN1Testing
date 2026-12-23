import React from 'react';

export interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <section
      className={`bg-white rounded-lg border border-light-outline-variant/60 shadow-sm p-gutter-md sm:p-gutter-lg ${className}`}
    >
      {children}
    </section>
  );
}

export type StatTone = 'blue' | 'success' | 'warning' | 'purple' | 'teal' | 'error';

const STAT_TONE_CLASSES: Record<StatTone, string> = {
  blue: 'bg-blue-container text-on-blue-container',
  success: 'bg-success-container text-on-success-container',
  warning: 'bg-warning-container text-on-warning-container',
  purple: 'bg-purple-container text-on-purple-container',
  teal: 'bg-teal-container text-on-teal-container',
  error: 'bg-light-error-container text-light-on-error-container',
};

export interface StatCardProps {
  label: string;
  value: string;
  hint?: string;
  icon?: React.ReactNode;
  tone?: StatTone;
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  tone = 'blue',
}: StatCardProps) {
  return (
    <Card className="flex items-start justify-between gap-gutter-md">
      <div className="min-w-0">
        <p className="text-label-md text-light-on-surface-variant">{label}</p>
        <p className="mt-1 font-headline text-headline-md text-light-on-surface tabular-nums">
          {value}
        </p>
        {hint ? (
          <p className="mt-1 text-label-sm text-light-on-surface-variant">{hint}</p>
        ) : null}
      </div>
      {icon ? (
        <div
          aria-hidden="true"
          className={`w-11 h-11 shrink-0 rounded-md flex items-center justify-center ${STAT_TONE_CLASSES[tone]}`}
        >
          {icon}
        </div>
      ) : null}
    </Card>
  );
}
