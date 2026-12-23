'use client';

import React, { useEffect, useState } from 'react';
import { AppShell, Badge, Button, Card, Table } from '@/components/ui';

interface ReportRow {
  id: string;
  requestNumber: string;
  workingDays: number;
  status: string;
  user: { name: string; employeeId: string };
  leaveType: { name: string };
}

export default function HrdLaporanPage() {
  const [leaves, setLeaves] = useState<ReportRow[]>([]);

  useEffect(() => {
    fetch('/api/leaves?scope=all')
      .then((r) => r.json())
      .then((d) => setLeaves(d.leaves ?? []))
      .catch(() => {});
  }, []);

  return (
    <AppShell
      role="hrd"
      title="Laporan Cuti"
      subtitle="Rekapitulasi pengajuan cuti dan ekspor data"
      headerAction={
        <div className="flex flex-wrap gap-gutter-sm">
          <a href="/api/reports/export">
            <Button variant="primary">Ekspor CSV</Button>
          </a>
          <Button variant="secondary" onClick={() => window.print()}>
            Cetak / PDF
          </Button>
        </div>
      }
    >
      <Card>
        <p className="text-body-md text-light-on-surface-variant">
          Setiap aktivitas ekspor laporan dicatat otomatis ke dalam Audit Log.
        </p>
      </Card>

      <Table
        columns={[
          {
            key: 'no',
            header: 'ID',
            render: (l) => <span className="font-mono text-mono-sm text-deep-blue">{l.requestNumber}</span>,
          },
          { key: 'emp', header: 'Karyawan', render: (l) => l.user.name },
          { key: 'type', header: 'Jenis', render: (l) => l.leaveType.name },
          {
            key: 'days',
            header: 'Hari Kerja',
            align: 'right',
            render: (l) => `${l.workingDays} hari`,
          },
          {
            key: 'status',
            header: 'Status',
            render: (l) => <Badge tone="blue">{l.status}</Badge>,
          },
        ]}
        data={leaves}
        keyExtractor={(l) => l.id}
        paginationText={`Menampilkan ${leaves.length} data`}
      />
    </AppShell>
  );
}
