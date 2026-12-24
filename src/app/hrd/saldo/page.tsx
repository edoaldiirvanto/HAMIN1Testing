'use client';

import React, { useEffect, useState } from 'react';
import { AppShell, Table } from '@/components/ui';

interface EmpRow {
  id: string;
  employeeId: string;
  name: string;
  department: string;
  balance: number;
}

export default function HrdSaldoPage() {
  const [employees, setEmployees] = useState<EmpRow[]>([]);

  useEffect(() => {
    fetch('/api/hrd/employees')
      .then((r) => r.json())
      .then((d) => setEmployees(d.employees ?? []))
      .catch(() => {});
  }, []);

  return (
    <AppShell role="hrd" title="Saldo dan Hak Cuti" subtitle="Rekapitulasi sisa saldo cuti karyawan tahun berjalan">
      <Table
        columns={[
          { key: 'id', header: 'ID', render: (e) => <span className="font-mono text-mono-sm text-deep-blue">{e.employeeId}</span> },
          { key: 'name', header: 'Nama', render: (e) => e.name },
          { key: 'dept', header: 'Unit', render: (e) => e.department },
          { key: 'bal', header: 'Sisa Saldo', align: 'right', render: (e) => `${e.balance} hari` },
        ]}
        data={employees}
        keyExtractor={(e) => e.id}
        paginationText={`Menampilkan ${employees.length} karyawan`}
      />
    </AppShell>
  );
}
