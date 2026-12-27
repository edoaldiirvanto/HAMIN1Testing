'use client';

import React, { useEffect, useState } from 'react';
import { AppShell, Badge, Button, Table } from '@/components/ui';
import { LeaveDetailModal } from '@/components/LeaveDetailModal';

interface HrdLeaveRow {
  id: string;
  requestNumber: string;
  workingDays: number;
  status: string;
  category: string;
  maternityMonths: number | null;
  user: { name: string; employeeId: string };
  leaveType: { name: string };
}

export default function HrdValidasiPage() {
  const [leaves, setLeaves] = useState<HrdLeaveRow[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  async function load() {
    const res = await fetch('/api/leaves?scope=all');
    if (res.ok) {
      const data = await res.json();
      setLeaves(data.leaves ?? []);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function act(id: string, action: 'approve_hrd' | 'reject_hrd') {
    await fetch(`/api/leaves/${id}/action`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action }),
    });
    await load();
  }

  const pending = leaves.filter((l) => l.status === 'MENUNGGU_HRD');

  return (
    <AppShell
      role="hrd"
      title="Validasi Cuti"
      subtitle="Keputusan final HRD dan pemotongan saldo cuti"
    >
      <Table
        columns={[
          {
            key: 'no',
            header: 'ID',
            render: (l) => <span className="font-mono text-mono-sm text-deep-blue">{l.requestNumber}</span>,
          },
          { key: 'emp', header: 'Karyawan', render: (l) => l.user.name },
          { key: 'type', header: 'Jenis', render: (l) => l.category === 'MELAHIRKAN' ? 'Cuti Melahirkan' : l.category === 'IZIN_SAKIT' ? 'Izin Sakit' : l.leaveType.name },
          {
            key: 'days',
            header: 'Durasi',
            align: 'right',
            render: (l) => `${l.workingDays} hari kerja`,
          },
          {
            key: 'status',
            header: 'Status',
            render: () => <Badge status="Menunggu HRD">Menunggu HRD</Badge>,
          },
          {
            key: 'actions',
            header: 'Keputusan Final',
            align: 'right',
            render: (l) => (
              <div className="flex justify-end gap-gutter-xs">
                <Button variant="row" onClick={() => setSelectedId(l.id)}>
                  Detail
                </Button>
                <Button variant="approve" className="px-3 py-1 text-label-sm" onClick={() => void act(l.id, 'approve_hrd')}>
                  Setuju &amp; Finalisasi
                </Button>
                <Button variant="reject" className="px-3 py-1 text-label-sm" onClick={() => void act(l.id, 'reject_hrd')}>
                  Tolak
                </Button>
              </div>
            ),
          },
        ]}
        data={pending}
        keyExtractor={(l) => l.id}
        paginationText={`Menampilkan ${pending.length} pengajuan menunggu HRD`}
      />
      <LeaveDetailModal leaveId={selectedId} onClose={() => setSelectedId(null)} />
    </AppShell>
  );
}
