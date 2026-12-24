'use client';

import React, { useEffect, useState } from 'react';
import { AppShell, Badge, Table } from '@/components/ui';

interface EmpRow {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  role: string;
  department: string;
  balance: number;
}

export default function HrdKaryawanPage() {
  const [employees, setEmployees] = useState<EmpRow[]>([]);

  useEffect(() => {
    fetch('/api/hrd/employees')
      .then((r) => r.json())
      .then((d) => setEmployees(d.employees ?? []))
      .catch(() => {});
  }, []);

  return (
    <AppShell role="hrd" title="Data Karyawan" subtitle="Daftar karyawan aktif dan unit kerja">
      <Table
        columns={[
          { key: 'id', header: 'ID', render: (e) => <span className="font-mono text-mono-sm text-deep-blue">{e.employeeId}</span> },
          { key: 'name', header: 'Nama', render: (e) => e.name },
          { key: 'email', header: 'Email', render: (e) => e.email },
          { key: 'role', header: 'Peran', render: (e) => <Badge tone="blue">{e.role}</Badge> },
          { key: 'dept', header: 'Unit', render: (e) => e.department },
        ]}
        data={employees}
        keyExtractor={(e) => e.id}
        paginationText={`Menampilkan ${employees.length} karyawan`}
      />
    </AppShell>
  );
}
