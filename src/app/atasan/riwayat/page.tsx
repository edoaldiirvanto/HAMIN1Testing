'use client';

import React, { useEffect, useState } from 'react';
import { AppShell, Badge, Table } from '@/components/ui';

interface TeamLeaveRow {
  id: string;
  requestNumber: string;
  workingDays: number;
  status: string;
  user: { name: string };
  leaveType: { name: string };
}

export default function AtasanRiwayatPage() {
  const [leaves, setLeaves] = useState<TeamLeaveRow[]>([]);

  useEffect(() => {
    fetch('/api/leaves?scope=team')
      .then((r) => r.json())
      .then((d) => setLeaves((d.leaves ?? []).filter((l: TeamLeaveRow) => l.status !== 'MENUNGGU_ATASAN')))
      .catch(() => {});
  }, []);

  return (
    <AppShell role="atasan" title="Riwayat Persetujuan" subtitle="Daftar pengajuan tim yang telah diproses">
      <Table
        columns={[
          { key: 'no', header: 'ID', render: (l) => <span className="font-mono text-mono-sm text-deep-blue">{l.requestNumber}</span> },
          { key: 'emp', header: 'Karyawan', render: (l) => l.user.name },
          { key: 'type', header: 'Jenis', render: (l) => l.leaveType.name },
          { key: 'days', header: 'Durasi', align: 'right', render: (l) => `${l.workingDays} hari kerja` },
          { key: 'status', header: 'Status', render: (l) => <Badge tone="blue">{l.status}</Badge> },
        ]}
        data={leaves}
        keyExtractor={(l) => l.id}
        paginationText={`Menampilkan ${leaves.length} riwayat`}
      />
    </AppShell>
  );
}
