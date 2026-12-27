'use client';

import React, { useEffect, useState } from 'react';
import { AppShell, Badge, Button, Table } from '@/components/ui';
import { LeaveDetailModal } from '@/components/LeaveDetailModal';

interface TeamLeaveRow {
  id: string;
  requestNumber: string;
  startDate: string;
  endDate: string;
  workingDays: number;
  status: string;
  category: string;
  maternityMonths: number | null;
  user: { name: string; employeeId: string };
  leaveType: { name: string };
}

export default function AtasanPersetujuanPage() {
  const [leaves, setLeaves] = useState<TeamLeaveRow[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  async function load() {
    const res = await fetch('/api/leaves?scope=team');
    if (res.ok) {
      const data = await res.json();
      setLeaves(data.leaves ?? []);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function act(id: string, action: 'approve_manager' | 'revise_manager' | 'reject_manager') {
    await fetch(`/api/leaves/${id}/action`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action }),
    });
    await load();
  }

  const pending = leaves.filter((l) => l.status === 'MENUNGGU_ATASAN');

  return (
    <AppShell
      role="atasan"
      title="Persetujuan Menunggu"
      subtitle="Tinjau pengajuan cuti anggota tim Anda"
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
            render: () => <Badge status="Menunggu Atasan">Menunggu Atasan</Badge>,
          },
          {
            key: 'actions',
            header: 'Keputusan',
            align: 'right',
            render: (l) => (
              <div className="flex justify-end gap-gutter-xs">
                <Button variant="row" onClick={() => setSelectedId(l.id)}>
                  Detail
                </Button>
                <Button variant="approve" className="px-3 py-1 text-label-sm" onClick={() => void act(l.id, 'approve_manager')}>
                  Setuju
                </Button>
                <Button variant="revision" className="px-3 py-1 text-label-sm" onClick={() => void act(l.id, 'revise_manager')}>
                  Revisi
                </Button>
                <Button variant="reject" className="px-3 py-1 text-label-sm" onClick={() => void act(l.id, 'reject_manager')}>
                  Tolak
                </Button>
              </div>
            ),
          },
        ]}
        data={pending}
        keyExtractor={(l) => l.id}
        paginationText={`Menampilkan ${pending.length} pengajuan menunggu`}
      />
      <LeaveDetailModal leaveId={selectedId} onClose={() => setSelectedId(null)} />
    </AppShell>
  );
}
