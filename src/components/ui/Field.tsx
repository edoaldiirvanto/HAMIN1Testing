import React from 'react';

export interface FieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function Field({
  id,
  label,
  error,
  hint,
  required,
  children,
  className = '',
}: FieldProps) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-label-md text-light-on-surface">
        {label}
        {required ? (
          <span className="text-light-error ml-0.5" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      {children}
      {hint && !error ? (
        <p className="text-label-sm text-light-on-surface-variant">{hint}</p>
      ) : null}
      {error ? (
        <p
          role="alert"
          className="rounded bg-light-error-container text-light-on-error-container px-2.5 py-1.5 text-label-sm"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const fieldInputClass =
  'w-full rounded border border-light-outline-variant bg-white px-3 py-2 text-body-md text-light-on-surface focus:border-deep-blue focus:ring-2 focus:ring-deep-blue/20';
