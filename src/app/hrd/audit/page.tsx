'use client';

import React, { useEffect, useState } from 'react';
import { AppShell, Badge, Table } from '@/components/ui';

interface AuditRow {
  id: string;
  action: string;
  targetType: string;
  createdAt: string;
  actor: { name: string } | null;
}

export default function HrdAuditPage() {
  const [logs, setLogs] = useState<AuditRow[]>([]);

  useEffect(() => {
    fetch('/api/audit')
      .then((r) => r.json())
      .then((d) => setLogs(d.logs ?? []))
      .catch(() => {});
  }, []);

  return (
    <AppShell role="hrd" title="Audit Log" subtitle="Riwayat aktivitas validasi dan ekspor data">
      <Table
        columns={[
          { key: 'time', header: 'Waktu', render: (l) => new Date(l.createdAt).toLocaleString('id-ID') },
          { key: 'actor', header: 'Pelaku', render: (l) => l.actor?.name ?? 'Sistem' },
          { key: 'action', header: 'Aksi', render: (l) => <Badge tone="blue">{l.action}</Badge> },
          { key: 'target', header: 'Objek', render: (l) => l.targetType },
        ]}
        data={logs}
        keyExtractor={(l) => l.id}
        paginationText={`Menampilkan ${logs.length} entri terbaru`}
      />
    </AppShell>
  );
}
