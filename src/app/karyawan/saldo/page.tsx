'use client';

import React, { useEffect, useState } from 'react';
import { AppShell, Badge, StatCard, Table } from '@/components/ui';

interface LedgerRow {
  id: string;
  delta: number;
  reason: string;
  createdAt: string;
  leaveType: { code: string; name: string };
}

export default function SaldoCutiPage() {
  const [balance, setBalance] = useState(0);
  const [entries, setEntries] = useState<LedgerRow[]>([]);

  useEffect(() => {
    fetch('/api/leaves/balance')
      .then((r) => r.json())
      .then((d) => {
        setBalance(d.balance ?? 0);
        setEntries(d.entries ?? []);
      })
      .catch(() => {});
  }, []);

  return (
    <AppShell
      role="karyawan"
      title="Saldo Cuti"
      subtitle="Rincian saldo dan riwayat transaksi cuti Anda"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <StatCard label="Sisa Saldo Saat Ini" value={`${balance} hari`} tone="blue" />
        <StatCard label="Total Transaksi" value={`${entries.length}`} tone="teal" />
      </div>

      <Table
        columns={[
          {
            key: 'date',
            header: 'Tanggal',
            render: (e) => new Date(e.createdAt).toLocaleDateString('id-ID'),
          },
          { key: 'type', header: 'Jenis Cuti', render: (e) => e.leaveType.name },
          { key: 'reason', header: 'Keterangan', render: (e) => e.reason },
          {
            key: 'delta',
            header: 'Perubahan',
            align: 'right',
            render: (e) => (
              <Badge tone={e.delta >= 0 ? 'success' : 'error'}>
                {e.delta >= 0 ? `+${e.delta}` : e.delta} hari
              </Badge>
            ),
          },
        ]}
        data={entries}
        keyExtractor={(e) => e.id}
        paginationText={`Menampilkan ${entries.length} transaksi`}
      />
    </AppShell>
  );
}
