import { AppShell, Badge, Table } from '@/components/ui';

const ROLES_DATA = [
  { role: 'KARYAWAN', desc: 'Mengajukan cuti, melihat saldo, riwayat, dan kalender perusahaan.' },
  { role: 'ATASAN', desc: 'Menyetujui, meminta revisi, atau menolak pengajuan cuti anggota tim.' },
  { role: 'HRD', desc: 'Validasi final pengajuan cuti, kelola kebijakan, hari libur, dan laporan.' },
  { role: 'ADMIN', desc: 'Mengelola pengguna, peran, struktur organisasi, dan konfigurasi sistem.' },
  { role: 'MANAJEMEN', desc: 'Akses baca-saja untuk dashboard ringkasan dan laporan.' },
];

export default function AdminRolePage() {
  return (
    <AppShell role="admin" title="Role dan Hak Akses" subtitle="Matriks peran RBAC pada HPI Leave Management System">
      <Table
        columns={[
          { key: 'role', header: 'Peran', render: (r) => <Badge tone="blue">{r.role}</Badge> },
          { key: 'desc', header: 'Hak Akses Utama', render: (r) => r.desc },
        ]}
        data={ROLES_DATA}
        keyExtractor={(r) => r.role}
      />
    </AppShell>
  );
}
