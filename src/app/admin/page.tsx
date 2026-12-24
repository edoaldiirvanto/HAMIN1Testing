'use client';

import React, { useEffect, useState } from 'react';
import { AppShell, Banner, Card, StatCard } from '@/components/ui';

export default function AdminDashboardPage() {
  const [name, setName] = useState('Admin');
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    totalDepts: 0,
    auditToday: 0,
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
      role="admin"
      title={`Selamat pagi, ${name}`}
      subtitle="Pengelolaan pengguna, hak akses, struktur organisasi, dan konfigurasi sistem"
    >
      <Banner
        tone="info"
        title="Portal Administrator"
        description="Administrator mengelola akun, peran, dan konfigurasi sistem. Persetujuan cuti tetap berada pada Atasan dan HRD."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <StatCard label="Total Pengguna" value={`${stats.totalUsers}`} tone="blue" />
        <StatCard label="Pengguna Aktif" value={`${stats.activeUsers}`} tone="success" />
        <StatCard label="Unit Organisasi" value={`${stats.totalDepts}`} tone="teal" />
        <StatCard label="Log Audit Hari Ini" value={`${stats.auditToday}`} tone="purple" />
      </div>

      <Card>
        <h2 className="font-headline text-headline-md text-light-on-surface mb-gutter-sm">
          Status Konfigurasi Sistem
        </h2>
        <p className="text-body-md text-light-on-surface-variant">
          Pengaturan keamanan sesi dan backup pemeliharaan tersedia pada menu Konfigurasi Sistem.
        </p>
      </Card>
    </AppShell>
  );
}
