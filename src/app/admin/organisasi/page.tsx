'use client';

import React, { useEffect, useState } from 'react';
import { AppShell, Banner, Button, Card, Field, Table, fieldInputClass } from '@/components/ui';

interface DeptRow {
  id: string;
  code: string;
  name: string;
  _count: { users: number };
}

export default function AdminOrganisasiPage() {
  const [departments, setDepartments] = useState<DeptRow[]>([]);
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  async function loadDepts() {
    const res = await fetch('/api/admin/departments');
    if (res.ok) {
      const data = await res.json();
      setDepartments(data.departments ?? []);
    } else {
      setError('Gagal memuat struktur organisasi.');
    }
  }

  useEffect(() => {
    void loadDepts();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const res = await fetch('/api/admin/departments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, name }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? 'Gagal menambah unit.');
      return;
    }
    setCode('');
    setName('');
    await loadDepts();
  }

  return (
    <AppShell
      role="admin"
      title="Struktur Organisasi"
      subtitle="Kelola unit kerja dan departemen perusahaan"
    >
      {error ? <Banner tone="error" title="Perhatian" description={error} /> : null}

      <Card>
        <h2 className="font-title text-title-lg text-light-on-surface mb-gutter-md">
          Tambah Unit Kerja
        </h2>
        <form onSubmit={handleCreate} className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md items-end">
          <Field id="dept-code" label="Kode Unit" required>
            <input
              id="dept-code"
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="FIN"
              className={fieldInputClass}
            />
          </Field>
          <Field id="dept-name" label="Nama Unit" required>
            <input
              id="dept-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Keuangan & Akuntansi"
              className={fieldInputClass}
            />
          </Field>
          <Button type="submit" variant="primary">
            Tambah Unit
          </Button>
        </form>
      </Card>

      <Table
        columns={[
          {
            key: 'code',
            header: 'Kode',
            render: (d) => <span className="font-mono text-mono-sm text-deep-blue">{d.code}</span>,
          },
          { key: 'name', header: 'Nama Unit', render: (d) => d.name },
          {
            key: 'count',
            header: 'Jumlah Anggota',
            align: 'right',
            render: (d) => `${d._count.users} orang`,
          },
        ]}
        data={departments}
        keyExtractor={(d) => d.id}
        paginationText={`Menampilkan ${departments.length} unit kerja`}
      />
    </AppShell>
  );
}
