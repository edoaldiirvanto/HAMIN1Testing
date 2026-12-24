'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AppShell, Banner, Button, Card, StatCard } from '@/components/ui';

export default function HrdDashboardPage() {
  const [name, setName] = useState('HRD');
  const [stats, setStats] = useState({
    pendingHrd: 0,
    onLeaveToday: 0,
    approvedCount: 0,
    needsAttention: 0,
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
      role="hrd"
      title={`Selamat pagi, ${name}`}
      subtitle="Validasi final pengajuan cuti dan pemantauan kebijakan perusahaan"
      headerAction={
        <Link href="/hrd/validasi">
          <Button variant="primary">Validasi Cuti</Button>
        </Link>
      }
    >
      <Banner
        tone={stats.pendingHrd > 0 ? 'warning' : 'info'}
        title="Validasi Final HRD"
        description={
          stats.pendingHrd > 0
            ? `Ada ${stats.pendingHrd} pengajuan yang menunggu validasi final HRD.`
            : 'Semua pengajuan yang telah disetujui Atasan akan masuk ke antrean validasi HRD.'
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <StatCard label="Menunggu Validasi HRD" value={`${stats.pendingHrd}`} tone="purple" />
        <StatCard label="Karyawan Cuti Hari Ini" value={`${stats.onLeaveToday}`} tone="blue" />
        <StatCard label="Disetujui" value={`${stats.approvedCount}`} tone="success" />
        <StatCard label="Perlu Revisi" value={`${stats.needsAttention}`} tone="error" />
      </div>

      <Card>
        <h2 className="font-headline text-headline-md text-light-on-surface mb-gutter-sm">
          Antrean Validasi Cuti
        </h2>
        <p className="text-body-md text-light-on-surface-variant">
          Buka menu <Link href="/hrd/validasi" className="text-light-primary hover:underline">Validasi Cuti</Link> untuk memproses persetujuan final dan pemotongan saldo.
        </p>
      </Card>
    </AppShell>
  );
}
