export type UserRole = 'karyawan' | 'atasan' | 'hrd' | 'admin';

export interface NavItem {
  label: string;
  href: string;
  badge?: number;
}

export const ROLE_LABELS: Record<UserRole, string> = {
  karyawan: 'Karyawan',
  atasan: 'Atasan',
  hrd: 'HRD',
  admin: 'Admin',
};

export function getRoleMenus(role: UserRole, maternityEligible = false): NavItem[] {
  const items = ROLE_MENUS[role] ?? [];
  return role === 'karyawan' && !maternityEligible
    ? items.filter((item) => item.href !== '/karyawan/melahirkan')
    : items;
}

export const ROLE_MENUS: Record<UserRole, NavItem[]> = {
  karyawan: [
    { label: 'Dashboard', href: '/karyawan' },
    { label: 'Ajukan Cuti', href: '/karyawan/ajukan' },
    { label: 'Cuti Melahirkan', href: '/karyawan/melahirkan' },
    { label: 'Saldo Cuti', href: '/karyawan/saldo' },
    { label: 'Riwayat Cuti', href: '/karyawan/riwayat' },
    { label: 'Kalender Perusahaan', href: '/karyawan/kalender' },
    { label: 'Notifikasi', href: '/karyawan/notifikasi' },
    { label: 'Profil Saya', href: '/karyawan/profil' },
    { label: 'Bantuan', href: '/karyawan/bantuan' },
  ],
  atasan: [
    { label: 'Dashboard Atasan', href: '/atasan' },
    { label: 'Persetujuan Menunggu', href: '/atasan/persetujuan' },
    { label: 'Riwayat Persetujuan', href: '/atasan/riwayat' },
    { label: 'Kalender Tim', href: '/atasan/kalender' },
    { label: 'Data Tim', href: '/atasan/tim' },
    { label: 'Notifikasi', href: '/atasan/notifikasi' },
    { label: 'Profil', href: '/atasan/profil' },
  ],
  hrd: [
    { label: 'Dashboard HRD', href: '/hrd' },
    { label: 'Validasi Cuti', href: '/hrd/validasi' },
    { label: 'Semua Pengajuan', href: '/hrd/pengajuan' },
    { label: 'Data Karyawan', href: '/hrd/karyawan' },
    { label: 'Saldo dan Hak Cuti', href: '/hrd/saldo' },
    { label: 'Kalender Perusahaan', href: '/hrd/kalender' },
    { label: 'Laporan', href: '/hrd/laporan' },
    { label: 'Audit Log', href: '/hrd/audit' },
    { label: 'Pengaturan', href: '/hrd/pengaturan' },
  ],
  admin: [
    { label: 'Dashboard Sistem', href: '/admin' },
    { label: 'Manajemen Pengguna', href: '/admin/pengguna' },
    { label: 'Role dan Hak Akses', href: '/admin/role' },
    { label: 'Struktur Organisasi', href: '/admin/organisasi' },
    { label: 'Konfigurasi Sistem', href: '/admin/konfigurasi' },
    { label: 'Pengaturan Notifikasi', href: '/admin/notifikasi' },
    { label: 'Audit Log', href: '/admin/audit' },
  ],
};
