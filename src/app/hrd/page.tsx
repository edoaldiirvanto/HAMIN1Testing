import { AppShell, Banner, Card, StatCard } from '@/components/ui';

export default function HrdDashboardPage() {
  return (
    <AppShell
      role="hrd"
      title="Dashboard HRD"
      subtitle="Validasi final pengajuan cuti dan pemantauan kebijakan perusahaan"
    >
      <Banner
        tone="info"
        title="Validasi Final HRD"
        description="Pengajuan yang telah disetujui Atasan akan masuk ke antrean validasi HRD."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <StatCard label="Menunggu Validasi HRD" value="0" tone="purple" />
        <StatCard label="Karyawan Cuti Hari Ini" value="0" tone="blue" />
        <StatCard label="Disetujui Bulan Ini" value="0" tone="success" />
        <StatCard label="Perlu Perhatian" value="0" tone="error" />
      </div>

      <Card>
        <h2 className="font-headline text-headline-md text-light-on-surface mb-gutter-sm">
          Antrean Validasi Cuti
        </h2>
        <p className="text-body-md text-light-on-surface-variant">
          Ringkasan pengajuan lintas unit dan status validasi final akan tampil di sini.
        </p>
      </Card>
    </AppShell>
  );
}
