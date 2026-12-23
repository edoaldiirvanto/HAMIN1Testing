import { AppShell, Banner, Card, StatCard } from '@/components/ui';

export default function AtasanDashboardPage() {
  return (
    <AppShell
      role="atasan"
      title="Dashboard Atasan"
      subtitle="Pantau persetujuan cuti dan ketersediaan tim Anda"
    >
      <Banner
        tone="warning"
        title="Antrean Persetujuan Atasan"
        description="Belum ada pengajuan tim yang menunggu persetujuan Anda."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <StatCard label="Menunggu Persetujuan" value="0" tone="warning" />
        <StatCard label="Tim Cuti Hari Ini" value="0 orang" tone="blue" />
        <StatCard label="Disetujui Bulan Ini" value="0" tone="success" />
        <StatCard label="Total Anggota Tim" value="0" tone="teal" />
      </div>

      <Card>
        <h2 className="font-headline text-headline-md text-light-on-surface mb-gutter-sm">
          Daftar Persetujuan Menunggu
        </h2>
        <p className="text-body-md text-light-on-surface-variant">
          Semua pengajuan cuti anggota tim akan tampil di sini beserta simulasi dampak saldo dan ketersediaan tim.
        </p>
      </Card>
    </AppShell>
  );
}
