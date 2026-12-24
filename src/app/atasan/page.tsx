'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AppShell, Banner, Button, Card, StatCard } from '@/components/ui';

export default function AtasanDashboardPage() {
  const [name, setName] = useState('Atasan');
  const [stats, setStats] = useState({
    pendingManager: 0,
    teamOnLeaveToday: 0,
    approvedTeam: 0,
    teamCount: 0,
  });

  useEffect(() => {
    fetch('/api/dashboard')
      .then((r) => r.json())
      .then((d) => {
        if (d.name) setName(d.name);
        if (d.stats) setStats(d.stats);
      })
      .catch(() => {});
  }, []);

  return (
    <AppShell
      role="atasan"
      title={`Selamat pagi, ${name}`}
      subtitle="Pantau persetujuan cuti dan ketersediaan tim Anda"
      headerAction={
        <Link href="/atasan/persetujuan">
          <Button variant="primary">Tinjau Persetujuan</Button>
        </Link>
      }
    >
      <Banner
        tone={stats.pendingManager > 0 ? 'warning' : 'info'}
        title="Antrean Persetujuan Atasan"
        description={
          stats.pendingManager > 0
            ? `Ada ${stats.pendingManager} pengajuan tim yang menunggu persetujuan Anda.`
            : 'Belum ada pengajuan tim yang menunggu persetujuan Anda.'
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <StatCard label="Menunggu Persetujuan" value={`${stats.pendingManager}`} tone="warning" />
        <StatCard label="Tim Cuti Hari Ini" value={`${stats.teamOnLeaveToday} orang`} tone="blue" />
        <StatCard label="Disetujui" value={`${stats.approvedTeam}`} tone="success" />
        <StatCard label="Total Anggota Tim" value={`${stats.teamCount}`} tone="teal" />
      </div>

      <Card>
        <h2 className="font-headline text-headline-md text-light-on-surface mb-gutter-sm">
          Daftar Persetujuan Menunggu
        </h2>
        <p className="text-body-md text-light-on-surface-variant">
          Buka menu <Link href="/atasan/persetujuan" className="text-light-primary hover:underline">Persetujuan Menunggu</Link> untuk memproses pengajuan anggota tim.
        </p>
      </Card>
    </AppShell>
  );
}
