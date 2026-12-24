'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AppShell, Badge, Banner, Button, Card, StatCard } from '@/components/ui';

interface RecentLeave {
  id: string;
  requestNumber: string;
  workingDays: number;
  status: string;
  leaveType: { name: string };
}

export default function KaryawanDashboardPage() {
  const [name, setName] = useState('Karyawan');
  const [stats, setStats] = useState({ balance: 0, pendingOwn: 0, approvedDays: 0 });
  const [recent, setRecent] = useState<RecentLeave[]>([]);

  useEffect(() => {
    fetch('/api/dashboard')
      .then((r) => r.json())
      .then((d) => {
        if (d.name) setName(d.name);
        if (d.stats) setStats(d.stats);
        if (d.recentLeaves) setRecent(d.recentLeaves);
      })
      .catch(() => {});
  }, []);

  return (
    <AppShell
      role="karyawan"
      title={`Selamat pagi, ${name}`}
      subtitle="Ringkasan saldo dan pengajuan cuti Anda"
      headerAction={
        <Link href="/karyawan/ajukan">
          <Button variant="primary">Ajukan Cuti</Button>
        </Link>
      }
    >
      <Banner
        tone="info"
        title="Portal Karyawan Aktif"
        description="Gunakan menu Ajukan Cuti untuk membuat pengajuan baru atau pantau status di Riwayat Cuti."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <StatCard label="Sisa Cuti Tahunan" value={`${stats.balance} hari`} tone="blue" />
        <StatCard label="Menunggu Persetujuan" value={`${stats.pendingOwn}`} tone="warning" />
        <StatCard label="Disetujui Tahun Ini" value={`${stats.approvedDays} hari`} tone="success" />
        <StatCard label="Status Akun" value="Aktif" tone="teal" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        <Card className="lg:col-span-8">
          <div className="flex items-center justify-between mb-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Pengajuan Terakhir
            </h2>
            <Link href="/karyawan/riwayat" className="text-label-md text-light-primary hover:underline">
              Lihat semua →
            </Link>
          </div>
          {recent.length === 0 ? (
            <p className="text-body-md text-light-on-surface-variant">
              Belum ada pengajuan cuti. Gunakan tombol &ldquo;Ajukan Cuti&rdquo; untuk membuat pengajuan baru.
            </p>
          ) : (
            <ul className="divide-y divide-light-outline-variant/40">
              {recent.map((l) => (
                <li key={l.id} className="py-2.5 flex items-center justify-between gap-gutter-sm">
                  <div>
                    <span className="font-mono text-mono-sm text-deep-blue">{l.requestNumber}</span>
                    <p className="text-body-md text-light-on-surface">
                      {l.leaveType.name} ({l.workingDays} hari kerja)
                    </p>
                  </div>
                  <Badge tone="blue">{l.status}</Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="lg:col-span-4">
          <h2 className="font-headline text-headline-md text-light-on-surface mb-gutter-md">
            Informasi Kebijakan
          </h2>
          <p className="text-body-md text-light-on-surface-variant">
            Hari kerja berlaku Senin–Jumat (Asia/Jakarta). Saldo dipotong saat disetujui final oleh HRD.
          </p>
        </Card>
      </div>
    </AppShell>
  );
}
