import React from 'react';

export type BannerTone = 'warning' | 'error' | 'info' | 'success';

const BANNER_CLASSES: Record<BannerTone, string> = {
  warning: 'bg-warning-container/60 border-warning/40 text-on-warning-container',
  error: 'bg-light-error-container/70 border-light-error/40 text-light-on-error-container',
  info: 'bg-blue-container/70 border-deep-blue/30 text-on-blue-container',
  success: 'bg-success-container/70 border-success/40 text-on-success-container',
};

export interface BannerProps {
  tone?: BannerTone;
  title: string;
  description?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

export function Banner({
  tone = 'info',
  title,
  description,
  action,
  icon,
  className = '',
}: BannerProps) {
  return (
    <div
      role="status"
      className={`rounded-lg border p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md ${BANNER_CLASSES[tone]} ${className}`}
    >
      <div className="flex items-start gap-gutter-sm min-w-0">
        {icon ? (
          <span aria-hidden="true" className="mt-0.5 shrink-0">
            {icon}
          </span>
        ) : null}
        <div className="min-w-0">
          <p className="text-label-lg">{title}</p>
          {description ? <p className="mt-0.5 text-body-md">{description}</p> : null}
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
