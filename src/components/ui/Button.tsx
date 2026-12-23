import React from 'react';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'approve'
  | 'revision'
  | 'reject'
  | 'row'
  | 'icon';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-deep-blue text-white text-label-lg px-gutter-lg py-3 hover:bg-light-primary',
  secondary:
    'bg-white border border-light-outline text-light-on-surface text-label-lg px-gutter-lg py-3 hover:bg-light-surface-container-low',
  approve:
    'bg-success text-on-success text-label-lg px-5 py-2.5 hover:opacity-90',
  revision:
    'border border-warning bg-warning-container/30 text-on-warning-container text-label-lg px-5 py-2.5 hover:bg-warning-container/50',
  reject:
    'border border-light-error text-light-error text-label-lg px-5 py-2.5 hover:bg-light-error-container/40',
  row:
    'px-2.5 py-1 border border-light-outline-variant bg-white text-light-on-surface text-label-sm hover:bg-light-surface-container-low',
  icon:
    'w-9 h-9 border border-light-outline-variant bg-white text-light-on-surface hover:bg-light-surface-container-low',
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  className = '',
  disabled,
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-gutter-xs rounded font-label transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-blue ${VARIANT_CLASSES[variant]} ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
