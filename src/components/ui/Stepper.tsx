import React from 'react';

export type StepStatus = 'done' | 'current' | 'pending' | 'rejected';

export interface StepItem {
  label: string;
  status: StepStatus;
  detail?: string;
}

export interface StepperProps {
  steps: StepItem[];
}

const STEP_STYLE: Record<StepStatus, { dot: string; text: string; symbol: string }> = {
  done: {
    dot: 'bg-success text-on-success',
    text: 'text-light-on-surface',
    symbol: '✓',
  },
  current: {
    dot: 'bg-deep-blue text-white',
    text: 'text-deep-blue font-semibold',
    symbol: '•',
  },
  pending: {
    dot: 'bg-light-surface-container-high text-light-on-surface-variant',
    text: 'text-light-on-surface-variant',
    symbol: '○',
  },
  rejected: {
    dot: 'bg-light-error text-white',
    text: 'text-light-error font-semibold',
    symbol: '✕',
  },
};

export function Stepper({ steps }: StepperProps) {
  return (
    <ol className="flex flex-col sm:flex-row sm:items-center gap-gutter-sm sm:gap-gutter-md">
      {steps.map((step, idx) => {
        const style = STEP_STYLE[step.status];
        return (
          <li key={step.label} className="flex items-center gap-gutter-sm">
            <span
              aria-hidden="true"
              className={`w-7 h-7 rounded-full flex items-center justify-center text-label-sm shrink-0 ${style.dot}`}
            >
              {style.symbol}
            </span>
            <div className="min-w-0">
              <p className={`text-label-md ${style.text}`}>
                {step.label}
                {step.status === 'current' ? ' (Tahap Saat Ini)' : ''}
              </p>
              {step.detail ? (
                <p className="text-label-sm text-light-on-surface-variant">{step.detail}</p>
              ) : null}
            </div>
            {idx < steps.length - 1 ? (
              <span
                aria-hidden="true"
                className="hidden sm:inline-block w-6 h-px bg-light-outline-variant mx-1"
              />
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
