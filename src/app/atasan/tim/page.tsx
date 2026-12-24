'use client';

import React, { useEffect, useState } from 'react';
import { AppShell, Table } from '@/components/ui';

interface TeamMember {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  department: string;
  balance: number;
}

export default function AtasanTimPage() {
  const [members, setMembers] = useState<TeamMember[]>([]);

  useEffect(() => {
    fetch('/api/hrd/employees')
      .then((r) => r.json())
      .then((d) => setMembers(d.employees ?? []))
      .catch(() => {});
  }, []);

  return (
    <AppShell role="atasan" title="Data Tim" subtitle="Daftar anggota tim dan sisa saldo cuti">
      <Table
        columns={[
          { key: 'id', header: 'ID', render: (m) => <span className="font-mono text-mono-sm text-deep-blue">{m.employeeId}</span> },
          { key: 'name', header: 'Nama', render: (m) => m.name },
          { key: 'email', header: 'Email', render: (m) => m.email },
          { key: 'dept', header: 'Unit', render: (m) => m.department },
          { key: 'bal', header: 'Sisa Saldo', align: 'right', render: (m) => `${m.balance} hari` },
        ]}
        data={members}
        keyExtractor={(m) => m.id}
        paginationText={`Menampilkan ${members.length} anggota tim`}
      />
    </AppShell>
  );
}
