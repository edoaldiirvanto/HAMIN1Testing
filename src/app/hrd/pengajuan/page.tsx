'use client';

import React, { useEffect, useState } from 'react';
import { AppShell, Badge, Table } from '@/components/ui';

interface LeaveRow {
  id: string;
  requestNumber: string;
  workingDays: number;
  status: string;
  category: string;
  maternityMonths: number | null;
  user: { name: string };
  leaveType: { name: string };
}

export default function HrdSemuaPengajuanPage() {
  const [leaves, setLeaves] = useState<LeaveRow[]>([]);

  useEffect(() => {
    fetch('/api/leaves?scope=all')
      .then((r) => r.json())
      .then((d) => setLeaves(d.leaves ?? []))
      .catch(() => {});
  }, []);

  return (
    <AppShell role="hrd" title="Semua Pengajuan" subtitle="Seluruh pengajuan cuti lintas unit kerja">
      <Table
        columns={[
          { key: 'no', header: 'ID', render: (l) => <span className="font-mono text-mono-sm text-deep-blue">{l.requestNumber}</span> },
          { key: 'emp', header: 'Karyawan', render: (l) => l.user.name },
          { key: 'type', header: 'Jenis', render: (l) => l.category === 'MELAHIRKAN' ? 'Cuti Melahirkan' : l.category === 'IZIN_SAKIT' ? 'Izin Sakit' : l.leaveType.name },
          { key: 'days', header: 'Durasi', align: 'right', render: (l) => `${l.workingDays} hari kerja` },
          { key: 'status', header: 'Status', render: (l) => <Badge tone="blue">{l.status}</Badge> },
        ]}
        data={leaves}
        keyExtractor={(l) => l.id}
        paginationText={`Menampilkan ${leaves.length} pengajuan`}
      />
    </AppShell>
  );
}
