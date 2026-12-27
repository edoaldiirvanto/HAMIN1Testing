'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ROLE_LABELS, ROLE_MENUS, type UserRole } from '@/lib/navigation';

export interface AppShellProps {
  role: UserRole;
  title: string;
  subtitle?: string;
  backHref?: string;
  backLabel?: string;
  headerAction?: React.ReactNode;
  children: React.ReactNode;
}

export function AppShell({
  role,
  title,
  subtitle,
  backHref,
  backLabel,
  headerAction,
  children,
}: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [maternityEligible, setMaternityEligible] = useState(false);
  const menuItems = role === 'karyawan' && !maternityEligible
    ? ROLE_MENUS[role].filter((item) => item.href !== '/karyawan/melahirkan')
    : ROLE_MENUS[role];

  useEffect(() => {
    if (role !== 'karyawan') return;
    fetch('/api/profile')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setMaternityEligible(
        data?.profile?.role === 'KARYAWAN' && data?.profile?.gender === 'PEREMPUAN' && data?.profile?.maritalStatus === 'MENIKAH'
      ))
      .catch(() => setMaternityEligible(false));
  }, [role]);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const navContent = (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center gap-gutter-sm mb-gutter-xl">
          <div className="w-10 h-10 rounded-md bg-white/15 flex items-center justify-center font-headline text-title-lg text-white shrink-0">
            H
          </div>
          <div className="min-w-0">
            <p className="font-headline text-title-md text-white leading-tight">HPI Leave</p>
            <p className="text-label-sm text-soft-blue">Portal {ROLE_LABELS[role]}</p>
          </div>
        </div>

        <nav aria-label={`Navigasi ${ROLE_LABELS[role]}`} className="flex flex-col gap-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center justify-between rounded px-3 py-2.5 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  isActive
                    ? 'bg-white/15 text-white text-label-lg'
                    : 'text-soft-blue text-label-md hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="truncate">{item.label}</span>
                {typeof item.badge === 'number' && item.badge > 0 ? (
                  <span className="ml-2 rounded-full bg-white/20 px-2 py-0.5 text-label-sm text-white tabular-nums">
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-gutter-md border-t border-white/15">
        <button
          type="button"
          onClick={async () => {
            await fetch('/api/auth/logout', { method: 'POST' });
            router.push('/login');
            router.refresh();
          }}
          className="w-full text-left flex items-center rounded px-3 py-2.5 text-label-md text-soft-blue hover:bg-white/10 hover:text-white transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Keluar
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Header mobile (<1024px) */}
      <header className="lg:hidden sticky top-0 z-30 bg-deep-blue text-white px-gutter-md py-3 flex items-center justify-between">
        <div className="flex items-center gap-gutter-sm">
          <div className="w-9 h-9 rounded-md bg-white/15 flex items-center justify-center font-headline text-title-md text-white">
            H
          </div>
          <div>
            <p className="font-headline text-title-md leading-tight">HPI Leave</p>
            <p className="text-label-sm text-soft-blue">Portal {ROLE_LABELS[role]}</p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Buka menu navigasi"
          aria-expanded={drawerOpen}
          onClick={() => setDrawerOpen(true)}
          className="rounded px-3 py-2 text-label-md bg-white/15 text-white hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Menu
        </button>
      </header>

      {/* Drawer mobile (<1024px) */}
      {drawerOpen ? (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-light-on-surface/50"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-50 w-72 max-w-[85vw] bg-deep-blue text-white p-gutter-lg overflow-y-auto">
            <div className="flex justify-end mb-gutter-sm">
              <button
                type="button"
                aria-label="Tutup menu navigasi"
                onClick={() => setDrawerOpen(false)}
                className="rounded px-2.5 py-1 text-label-md text-soft-blue hover:text-white"
              >
                Tutup ×
              </button>
            </div>
            {navContent}
          </aside>
        </div>
      ) : null}

      {/* Sidebar tetap (>=1024px) */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 flex-col bg-deep-blue text-white p-gutter-lg">
        {navContent}
      </aside>

      {/* Konten utama */}
      <main className="flex-1 min-w-0 p-gutter-md sm:p-gutter-lg lg:p-gutter-xl">
        <div className="max-w-content mx-auto flex flex-col gap-gutter-lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div className="min-w-0">
              {backHref && backLabel ? (
                <Link
                  href={backHref}
                  className="inline-block mb-1 text-label-md text-light-primary hover:underline"
                >
                  ← {backLabel}
                </Link>
              ) : null}
              <h1 className="font-headline text-headline-lg text-light-on-surface">{title}</h1>
              {subtitle ? (
                <p className="mt-1 text-body-md text-light-on-surface-variant">{subtitle}</p>
              ) : null}
            </div>
            {headerAction ? <div className="shrink-0">{headerAction}</div> : null}
          </div>

          {children}
        </div>
      </main>
    </div>
  );
}
