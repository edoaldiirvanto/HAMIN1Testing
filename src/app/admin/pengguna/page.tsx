'use client';

import React, { useEffect, useState } from 'react';
import { AppShell, Badge, Banner, Button, Card, Field, Modal, Table, fieldInputClass } from '@/components/ui';

interface UserRow {
  id: string;
  employeeId: string;
  email: string;
  name: string;
  role: 'KARYAWAN' | 'ATASAN' | 'HRD' | 'ADMIN' | 'MANAJEMEN';
  isActive: boolean;
  department: { id: string; code: string; name: string } | null;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [error, setError] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [employeeId, setEmployeeId] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRow['role']>('KARYAWAN');

  async function loadUsers() {
    const res = await fetch('/api/admin/users');
    if (res.ok) {
      const data = await res.json();
      setUsers(data.users ?? []);
    } else {
      setError('Gagal memuat data pengguna. Pastikan Anda login sebagai Admin.');
    }
  }

  useEffect(() => {
    void loadUsers();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const res = await fetch('/api/admin/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ employeeId, name, email, password, role }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? 'Gagal menambah pengguna.');
      return;
    }
    setOpenModal(false);
    setEmployeeId('');
    setName('');
    setEmail('');
    setPassword('');
    await loadUsers();
  }

  async function toggleStatus(u: UserRow) {
    await fetch(`/api/admin/users/${u.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive: !u.isActive }),
    });
    await loadUsers();
  }

  return (
    <AppShell
      role="admin"
      title="Manajemen Pengguna"
      subtitle="Kelola akun karyawan, atasan, HRD, dan administrator"
      headerAction={
        <Button variant="primary" onClick={() => setOpenModal(true)}>
          Tambah Pengguna
        </Button>
      }
    >
      {error ? <Banner tone="error" title="Perhatian" description={error} /> : null}

      <Table
        columns={[
          {
            key: 'employeeId',
            header: 'ID',
            render: (u) => <span className="font-mono text-mono-sm text-deep-blue">{u.employeeId}</span>,
          },
          { key: 'name', header: 'Nama', render: (u) => u.name },
          { key: 'email', header: 'Email', render: (u) => u.email },
          { key: 'role', header: 'Peran', render: (u) => <Badge tone="blue">{u.role}</Badge> },
          {
            key: 'dept',
            header: 'Unit',
            render: (u) => u.department?.name ?? '-',
          },
          {
            key: 'status',
            header: 'Status',
            render: (u) => (
              <Badge status={u.isActive ? 'Aktif' : 'Nonaktif'}>
                {u.isActive ? 'Aktif' : 'Nonaktif'}
              </Badge>
            ),
          },
          {
            key: 'actions',
            header: 'Aksi',
            align: 'right',
            render: (u) => (
              <Button variant="row" onClick={() => toggleStatus(u)}>
                {u.isActive ? 'Nonaktifkan' : 'Aktifkan'}
              </Button>
            ),
          },
        ]}
        data={users}
        keyExtractor={(u) => u.id}
        paginationText={`Menampilkan ${users.length} pengguna`}
      />

      <Modal open={openModal} onClose={() => setOpenModal(false)} title="Tambah Pengguna Baru">
        <form id="create-user-form" onSubmit={handleCreate} className="flex flex-col gap-gutter-md">
          <Field id="emp-id" label="ID Karyawan" required>
            <input
              id="emp-id"
              required
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              placeholder="HPI-0010"
              className={fieldInputClass}
            />
          </Field>
          <Field id="emp-name" label="Nama Lengkap" required>
            <input
              id="emp-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={fieldInputClass}
            />
          </Field>
          <Field id="emp-email" label="Email" required>
            <input
              id="emp-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={fieldInputClass}
            />
          </Field>
          <Field id="emp-pass" label="Kata Sandi Awal" required>
            <input
              id="emp-pass"
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={fieldInputClass}
            />
          </Field>
          <Field id="emp-role" label="Peran" required>
            <select
              id="emp-role"
              value={role}
              onChange={(e) => setRole(e.target.value as UserRow['role'])}
              className={fieldInputClass}
            >
              <option value="KARYAWAN">Karyawan</option>
              <option value="ATASAN">Atasan</option>
              <option value="HRD">HRD</option>
              <option value="ADMIN">Admin</option>
              <option value="MANAJEMEN">Manajemen</option>
            </select>
          </Field>
          <div className="flex justify-end gap-gutter-sm pt-gutter-sm">
            <Button variant="secondary" onClick={() => setOpenModal(false)}>
              Batal
            </Button>
            <Button type="submit" variant="primary">
              Simpan
            </Button>
          </div>
        </form>
      </Modal>

      <Card>
        <p className="text-body-md text-light-on-surface-variant">
          Semua perubahan status dan peran pengguna dicatat otomatis ke dalam Audit Log.
        </p>
      </Card>
    </AppShell>
  );
}
