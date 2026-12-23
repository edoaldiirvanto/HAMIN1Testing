import { AppShell, Banner, Card, StatCard } from '@/components/ui';

export default function AdminDashboardPage() {
  return (
    <AppShell
      role="admin"
      title="Dashboard Sistem"
      subtitle="Pengelolaan pengguna, hak akses, struktur organisasi, dan konfigurasi sistem"
    >
      <Banner
        tone="info"
        title="Portal Administrator"
        description="Administrator mengelola akun, peran, dan konfigurasi sistem. Persetujuan cuti tetap berada pada Atasan dan HRD."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <StatCard label="Total Pengguna" value="0" tone="blue" />
        <StatCard label="Pengguna Aktif" value="0" tone="success" />
        <StatCard label="Unit Organisasi" value="0" tone="teal" />
        <StatCard label="Log Audit Hari Ini" value="0" tone="purple" />
      </div>

      <Card>
        <h2 className="font-headline text-headline-md text-light-on-surface mb-gutter-sm">
          Status Konfigurasi Sistem
        </h2>
        <p className="text-body-md text-light-on-surface-variant">
          Pengaturan keamanan sesi dan backup pemeliharaan tersedia pada menu Konfigurasi Sistem.
        </p>
      </Card>
    </AppShell>
  );
}
