'use client';

import React, { useEffect, useState } from 'react';
import { AppShell, Badge, Banner, Button, Card, Field, Modal, Table, fieldInputClass } from '@/components/ui';

type UserRole = 'KARYAWAN' | 'ATASAN' | 'HRD' | 'ADMIN' | 'MANAJEMEN';
type Gender = 'LAKI_LAKI' | 'PEREMPUAN';
type MaritalStatus = 'BELUM_MENIKAH' | 'MENIKAH';

interface UserRow {
  id: string;
  employeeId: string;
  email: string;
  name: string;
  role: UserRole;
  isActive: boolean;
  gender: Gender | null;
  maritalStatus: MaritalStatus | null;
  department: { id: string; code: string; name: string } | null;
}

const emptyForm = {
  employeeId: '', name: '', email: '', password: '', role: 'KARYAWAN' as UserRole,
  gender: '' as '' | Gender, maritalStatus: '' as '' | MaritalStatus,
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [error, setError] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [editing, setEditing] = useState<UserRow | null>(null);
  const [form, setForm] = useState(emptyForm);

  async function loadUsers() {
    const res = await fetch('/api/admin/users');
    if (res.ok) {
      const data = await res.json();
      setUsers(data.users ?? []);
    } else setError('Gagal memuat data pengguna. Pastikan Anda login sebagai Admin.');
  }

  useEffect(() => { void loadUsers(); }, []);

  function closeModal() {
    setOpenModal(false);
    setEditing(null);
    setForm(emptyForm);
  }

  function openCreate() {
    setEditing(null);
    setForm(emptyForm);
    setOpenModal(true);
  }

  function openEdit(user: UserRow) {
    setEditing(user);
    setForm({
      employeeId: user.employeeId,
      name: user.name,
      email: user.email,
      password: '',
      role: user.role,
      gender: user.gender ?? '',
      maritalStatus: user.maritalStatus ?? '',
    });
    setOpenModal(true);
  }

  function setField<K extends keyof typeof emptyForm>(key: K, value: (typeof emptyForm)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const payload = {
      name: form.name,
      role: form.role,
      gender: form.gender || null,
      maritalStatus: form.maritalStatus || null,
    };
    const res = editing
      ? await fetch(`/api/admin/users/${editing.id}`, {
          method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
        })
      : await fetch('/api/admin/users', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            employeeId: form.employeeId, name: form.name, email: form.email,
            password: form.password, role: form.role,
            gender: form.gender || null, maritalStatus: form.maritalStatus || null,
          }),
        });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? 'Gagal menyimpan pengguna.');
      return;
    }
    closeModal();
    await loadUsers();
  }

  async function toggleStatus(user: UserRow) {
    const res = await fetch(`/api/admin/users/${user.id}`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive: !user.isActive }),
    });
    if (!res.ok) setError('Gagal memperbarui status pengguna.');
    await loadUsers();
  }

  return (
    <AppShell
      role="admin"
      title="Manajemen Pengguna"
      subtitle="Kelola akun, data pribadi, dan kelayakan cuti karyawan"
      headerAction={<Button variant="primary" onClick={openCreate}>Tambah Pengguna</Button>}
    >
      {error ? <Banner tone="error" title="Perhatian" description={error} /> : null}
      <Card>
        <p className="text-body-md text-light-on-surface-variant">
          Cuti Melahirkan hanya tersedia bagi karyawan perempuan dengan status pernikahan Menikah.
          Lengkapi data gender dan status pernikahan pada profil setiap karyawan.
        </p>
      </Card>
      <Table
        columns={[
          { key: 'employeeId', header: 'ID', render: (u) => <span className="font-mono text-mono-sm text-deep-blue">{u.employeeId}</span> },
          { key: 'name', header: 'Nama', render: (u) => u.name },
          { key: 'email', header: 'Email', render: (u) => u.email },
          { key: 'role', header: 'Peran', render: (u) => <Badge tone="blue">{u.role}</Badge> },
          { key: 'gender', header: 'Jenis Kelamin', render: (u) => u.gender === 'PEREMPUAN' ? 'Perempuan' : u.gender === 'LAKI_LAKI' ? 'Laki-laki' : 'Belum diisi' },
          { key: 'marital', header: 'Status Pernikahan', render: (u) => u.maritalStatus === 'MENIKAH' ? 'Menikah' : u.maritalStatus === 'BELUM_MENIKAH' ? 'Belum menikah' : 'Belum diisi' },
          { key: 'dept', header: 'Unit', render: (u) => u.department?.name ?? '-' },
          { key: 'status', header: 'Status', render: (u) => <Badge status={u.isActive ? 'Aktif' : 'Nonaktif'}>{u.isActive ? 'Aktif' : 'Nonaktif'}</Badge> },
          { key: 'actions', header: 'Aksi', align: 'right', render: (u) => (
            <div className="flex flex-wrap justify-end gap-2">
              <Button variant="row" onClick={() => openEdit(u)}>Edit</Button>
              <Button variant="row" onClick={() => void toggleStatus(u)}>{u.isActive ? 'Nonaktifkan' : 'Aktifkan'}</Button>
            </div>
          ) },
        ]}
        data={users}
        keyExtractor={(u) => u.id}
        paginationText={`Menampilkan ${users.length} pengguna`}
      />

      <Modal open={openModal} onClose={closeModal} title={editing ? 'Edit Data Pengguna' : 'Tambah Pengguna Baru'}>
        <form onSubmit={handleSave} className="flex flex-col gap-gutter-md">
          {!editing ? <>
            <Field id="emp-id" label="ID Karyawan" required>
              <input id="emp-id" required value={form.employeeId} onChange={(e) => setField('employeeId', e.target.value)} placeholder="HPI-0010" className={fieldInputClass} />
            </Field>
            <Field id="emp-email" label="Email" required>
              <input id="emp-email" type="email" required value={form.email} onChange={(e) => setField('email', e.target.value)} className={fieldInputClass} />
            </Field>
            <Field id="emp-pass" label="Kata Sandi Awal" required>
              <input id="emp-pass" type="password" required minLength={8} value={form.password} onChange={(e) => setField('password', e.target.value)} className={fieldInputClass} />
            </Field>
          </> : <p className="text-body-sm text-light-on-surface-variant">{editing.employeeId} · {editing.email}</p>}
          <Field id="emp-name" label="Nama Lengkap" required>
            <input id="emp-name" required value={form.name} onChange={(e) => setField('name', e.target.value)} className={fieldInputClass} />
          </Field>
          <Field id="emp-role" label="Peran" required>
            <select id="emp-role" value={form.role} onChange={(e) => setField('role', e.target.value as UserRole)} className={fieldInputClass}>
              <option value="KARYAWAN">Karyawan</option><option value="ATASAN">Atasan</option>
              <option value="HRD">HRD</option><option value="ADMIN">Admin</option><option value="MANAJEMEN">Manajemen</option>
            </select>
          </Field>
          <Field id="emp-gender" label="Jenis Kelamin" required={form.role === 'KARYAWAN'}>
            <select id="emp-gender" required={form.role === 'KARYAWAN'} value={form.gender} onChange={(e) => setField('gender', e.target.value as '' | Gender)} className={fieldInputClass}>
              <option value="">Pilih jenis kelamin</option><option value="LAKI_LAKI">Laki-laki</option><option value="PEREMPUAN">Perempuan</option>
            </select>
          </Field>
          <Field id="emp-marital" label="Status Pernikahan" required={form.role === 'KARYAWAN'}>
            <select id="emp-marital" required={form.role === 'KARYAWAN'} value={form.maritalStatus} onChange={(e) => setField('maritalStatus', e.target.value as '' | MaritalStatus)} className={fieldInputClass}>
              <option value="">Pilih status pernikahan</option><option value="BELUM_MENIKAH">Belum Menikah</option><option value="MENIKAH">Menikah</option>
            </select>
          </Field>
          <div className="flex justify-end gap-gutter-sm pt-gutter-sm">
            <Button variant="secondary" onClick={closeModal}>Batal</Button>
            <Button type="submit" variant="primary">Simpan</Button>
          </div>
        </form>
      </Modal>
    </AppShell>
  );
}
