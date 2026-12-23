import { describe, expect, it } from 'vitest';
import { ROLE_LABELS, ROLE_MENUS } from './navigation';

describe('navigation', () => {
  it('defines all four roles', () => {
    expect(Object.keys(ROLE_LABELS)).toEqual(['karyawan', 'atasan', 'hrd', 'admin']);
  });

  it('includes PRD 9.4 menu items for admin', () => {
    const labels = ROLE_MENUS.admin.map((m) => m.label);
    expect(labels).toContain('Dashboard Sistem');
    expect(labels).toContain('Manajemen Pengguna');
    expect(labels).toContain('Role dan Hak Akses');
    expect(labels).toContain('Struktur Organisasi');
    expect(labels).toContain('Konfigurasi Sistem');
    expect(labels).toContain('Pengaturan Notifikasi');
    expect(labels).toContain('Audit Log');
  });
});
