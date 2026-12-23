'use client';

import React, { useEffect, useId } from 'react';
import { Button } from './Button';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function Modal({ open, onClose, title, children, footer }: ModalProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-on-surface/50"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="w-full max-w-md bg-white rounded-lg p-gutter-lg shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-gutter-md mb-gutter-md">
          <h2 id={titleId} className="font-title text-title-lg text-light-on-surface">
            {title}
          </h2>
          <Button variant="icon" aria-label="Tutup dialog" onClick={onClose}>
            <span aria-hidden="true">×</span>
          </Button>
        </div>
        <div className="text-body-md text-light-on-surface">{children}</div>
        {footer ? (
          <div className="mt-gutter-lg flex flex-wrap justify-end gap-gutter-sm">{footer}</div>
        ) : null}
      </div>
    </div>
  );
}
