'use client';

import React, { useEffect, useState } from 'react';
import { AppShell, Badge, Button, Card, Field, Table, fieldInputClass } from '@/components/ui';

interface PolicyRow {
  id: string;
  code: string;
  name: string;
  defaultQuota: number;
  requiresAttachment: boolean;
}

export default function HrdKebijakanPage() {
  const [types, setTypes] = useState<PolicyRow[]>([]);
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [quota, setQuota] = useState('12');

  async function load() {
    const res = await fetch('/api/hrd/policies');
    if (res.ok) {
      const d = await res.json();
      setTypes(d.types ?? []);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    await fetch('/api/hrd/policies', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, name, defaultQuota: Number(quota) }),
    });
    setCode('');
    setName('');
    await load();
  }

  return (
    <AppShell role="hrd" title="Jenis dan Kebijakan Cuti" subtitle="Kelola jenis cuti dan kuota default tahunan">
      <Card>
        <form onSubmit={handleCreate} className="grid grid-cols-1 sm:grid-cols-4 gap-gutter-md items-end">
          <Field id="pol-code" label="Kode" required>
            <input id="pol-code" required value={code} onChange={(e) => setCode(e.target.value)} placeholder="MELAHIRKAN" className={fieldInputClass} />
          </Field>
          <Field id="pol-name" label="Nama Jenis Cuti" required>
            <input id="pol-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Cuti Melahirkan" className={fieldInputClass} />
          </Field>
          <Field id="pol-quota" label="Kuota (Hari)" required>
            <input id="pol-quota" type="number" required value={quota} onChange={(e) => setQuota(e.target.value)} className={fieldInputClass} />
          </Field>
          <Button type="submit" variant="primary">Tambah Jenis</Button>
        </form>
      </Card>

      <Table
        columns={[
          { key: 'code', header: 'Kode', render: (t) => <span className="font-mono text-mono-sm text-deep-blue">{t.code}</span> },
          { key: 'name', header: 'Nama', render: (t) => t.name },
          { key: 'quota', header: 'Kuota Default', align: 'right', render: (t) => `${t.defaultQuota} hari` },
          { key: 'att', header: 'Lampiran', render: (t) => <Badge tone={t.requiresAttachment ? 'warning' : 'neutral'}>{t.requiresAttachment ? 'Wajib' : 'Opsional'}</Badge> },
        ]}
        data={types}
        keyExtractor={(t) => t.id}
        paginationText={`Menampilkan ${types.length} jenis cuti`}
      />
    </AppShell>
  );
}
