'use client';

import React, { useEffect, useState } from 'react';
import { AppShell, Badge, Button, Table } from '@/components/ui';
import { LeaveDetailModal } from '@/components/LeaveDetailModal';

interface LeaveRow {
  id: string;
  requestNumber: string;
  startDate: string;
  endDate: string;
  workingDays: number;
  status: string;
  category: string;
  maternityMonths: number | null;
  leaveType: { name: string };
}

const STATUS_LABEL: Record<string, string> = {
  DRAFT: 'Draft',
  MENUNGGU_ATASAN: 'Menunggu Atasan',
  MENUNGGU_HRD: 'Menunggu HRD',
  REVISI: 'Revisi',
  DISETUJUI: 'Disetujui',
  DITOLAK_ATASAN: 'Ditolak Atasan',
  DITOLAK_HRD: 'Ditolak HRD',
  DIBATALKAN: 'Dibatalkan',
  SELESAI: 'Selesai',
};

export default function RiwayatCutiPage() {
  const [leaves, setLeaves] = useState<LeaveRow[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  async function load() {
    const res = await fetch('/api/leaves?scope=own');
    if (res.ok) {
      const data = await res.json();
      setLeaves(data.leaves ?? []);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function handleAction(id: string, action: 'submit' | 'cancel') {
    await fetch(`/api/leaves/${id}/action`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action }),
    });
    await load();
  }

  return (
    <AppShell
      role="karyawan"
      title="Riwayat Cuti"
      subtitle="Daftar seluruh pengajuan cuti Anda"
    >
      <Table
        columns={[
          {
            key: 'no',
            header: 'ID Pengajuan',
            render: (l) => <span className="font-mono text-mono-sm text-deep-blue">{l.requestNumber}</span>,
          },
          { key: 'type', header: 'Jenis', render: (l) => l.category === 'MELAHIRKAN' ? 'Cuti Melahirkan' : l.category === 'IZIN_SAKIT' ? 'Izin Sakit' : l.leaveType.name },
          {
            key: 'dates',
            header: 'Tanggal',
            render: (l) =>
              `${new Date(l.startDate).toLocaleDateString('id-ID')} – ${new Date(l.endDate).toLocaleDateString('id-ID')}`,
          },
          {
            key: 'days',
            header: 'Durasi',
            align: 'right',
            render: (l) => `${l.workingDays} hari kerja`,
          },
          {
            key: 'status',
            header: 'Status',
            render: (l) => {
              const label = STATUS_LABEL[l.status] ?? l.status;
              return <Badge status={label}>{label}</Badge>;
            },
          },
          {
            key: 'actions',
            header: 'Aksi',
            align: 'right',
            render: (l) => (
              <div className="flex justify-end gap-gutter-xs">
                <Button variant="row" onClick={() => setSelectedId(l.id)}>
                  Detail
                </Button>
                {l.status === 'DRAFT' || l.status === 'REVISI' ? (
                  <Button variant="row" onClick={() => void handleAction(l.id, 'submit')}>
                    Ajukan
                  </Button>
                ) : null}
                {l.status !== 'DIBATALKAN' &&
                l.status !== 'DITOLAK_ATASAN' &&
                l.status !== 'DITOLAK_HRD' ? (
                  <Button variant="row" onClick={() => void handleAction(l.id, 'cancel')}>
                    Batalkan
                  </Button>
                ) : null}
              </div>
            ),
          },
        ]}
        data={leaves}
        keyExtractor={(l) => l.id}
        paginationText={`Menampilkan ${leaves.length} pengajuan`}
      />
      <LeaveDetailModal leaveId={selectedId} onClose={() => setSelectedId(null)} />
    </AppShell>
  );
}
