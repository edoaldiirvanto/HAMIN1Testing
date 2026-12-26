'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { AppShell, Badge, Button, Card, Field, Table, fieldInputClass } from '@/components/ui';

interface ReportRow {
  id: string;
  requestNumber: string;
  startDate: string;
  endDate: string;
  workingDays: number;
  status: string;
  user: { name: string; employeeId: string };
  leaveType: { name: string };
}

export default function HrdLaporanPage() {
  const [leaves, setLeaves] = useState<ReportRow[]>([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetch('/api/leaves?scope=all')
      .then((r) => r.json())
      .then((d) => setLeaves(d.leaves ?? []))
      .catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leaves.filter((l) => {
      if (statusFilter && l.status !== statusFilter) return false;
      if (startDate && l.startDate.slice(0, 10) < startDate) return false;
      if (endDate && l.endDate.slice(0, 10) > endDate) return false;
      if (
        q &&
        !l.user.name.toLowerCase().includes(q) &&
        !l.user.employeeId.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [leaves, statusFilter, startDate, endDate, query]);

  const exportUrl = useMemo(() => {
    const params = new URLSearchParams();
    if (statusFilter) params.set('status', statusFilter);
    if (startDate) params.set('startDate', startDate);
    if (endDate) params.set('endDate', endDate);
    if (query.trim()) params.set('q', query.trim());
    const qs = params.toString();
    return qs ? `/api/reports/export?${qs}` : '/api/reports/export';
  }, [statusFilter, startDate, endDate, query]);

  return (
    <AppShell
      role="hrd"
      title="Laporan Cuti"
      subtitle="Rekapitulasi pengajuan cuti dan ekspor data"
      headerAction={
        <div className="flex flex-wrap gap-gutter-sm">
          <a href={exportUrl}>
            <Button variant="primary">Ekspor CSV</Button>
          </a>
          <Button variant="secondary" onClick={() => window.print()}>
            Cetak / PDF
          </Button>
        </div>
      }
    >
      <Card>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-end">
          <Field id="rep-q" label="Cari Nama / ID">
            <input
              id="rep-q"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Nama atau HPI-0001"
              className={fieldInputClass}
            />
          </Field>
          <Field id="rep-status" label="Status">
            <select
              id="rep-status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className={fieldInputClass}
            >
              <option value="">Semua Status</option>
              <option value="MENUNGGU_ATASAN">Menunggu Atasan</option>
              <option value="MENUNGGU_HRD">Menunggu HRD</option>
              <option value="REVISI">Revisi</option>
              <option value="DISETUJUI">Disetujui</option>
              <option value="DITOLAK_ATASAN">Ditolak Atasan</option>
              <option value="DITOLAK_HRD">Ditolak HRD</option>
              <option value="DIBATALKAN">Dibatalkan</option>
            </select>
          </Field>
          <Field id="rep-start" label="Tanggal Mulai">
            <input
              id="rep-start"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className={fieldInputClass}
            />
          </Field>
          <Field id="rep-end" label="Tanggal Selesai">
            <input
              id="rep-end"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className={fieldInputClass}
            />
          </Field>
          <Button
            variant="secondary"
            onClick={() => {
              setStatusFilter('');
              setStartDate('');
              setEndDate('');
              setQuery('');
            }}
          >
            Reset Filter
          </Button>
        </div>
      </Card>

      <Table
        columns={[
          {
            key: 'no',
            header: 'ID',
            render: (l) => <span className="font-mono text-mono-sm text-deep-blue">{l.requestNumber}</span>,
          },
          { key: 'emp', header: 'Karyawan', render: (l) => `${l.user.name} (${l.user.employeeId})` },
          { key: 'type', header: 'Jenis', render: (l) => l.leaveType.name },
          {
            key: 'dates',
            header: 'Tanggal',
            render: (l) =>
              `${new Date(l.startDate).toLocaleDateString('id-ID')} – ${new Date(l.endDate).toLocaleDateString('id-ID')}`,
          },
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
        data={filtered}
        keyExtractor={(l) => l.id}
        paginationText={`Menampilkan ${filtered.length} dari ${leaves.length} data`}
      />
    </AppShell>
  );
}
