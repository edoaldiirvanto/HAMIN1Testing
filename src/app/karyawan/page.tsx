import Link from 'next/link';
import { AppShell, Badge, Banner, Button, Card, StatCard } from '@/components/ui';

export default function KaryawanDashboardPage() {
  return (
    <AppShell
      role="karyawan"
      title="Selamat pagi, Karyawan"
      subtitle="Ringkasan saldo dan pengajuan cuti Anda"
      headerAction={
        <Link href="/karyawan/ajukan">
          <Button variant="primary">Ajukan Cuti</Button>
        </Link>
      }
    >
      <Banner
        tone="info"
        title="Shell Portal Karyawan Siap"
        description="Modul pengajuan dan saldo cuti terhubung ke database pada fase berikutnya."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <StatCard label="Sisa Cuti Tahunan" value="12 hari" tone="blue" />
        <StatCard label="Menunggu Persetujuan" value="0" tone="warning" />
        <StatCard label="Disetujui Tahun Ini" value="0 hari" tone="success" />
        <StatCard label="Status Akun" value="Aktif" tone="teal" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        <Card className="lg:col-span-8">
          <div className="flex items-center justify-between mb-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Pengajuan Terakhir
            </h2>
            <Badge status="Draft">Draft</Badge>
          </div>
          <p className="text-body-md text-light-on-surface-variant">
            Belum ada pengajuan cuti. Gunakan tombol &ldquo;Ajukan Cuti&rdquo; untuk membuat pengajuan baru.
          </p>
        </Card>

        <Card className="lg:col-span-4">
          <h2 className="font-headline text-headline-md text-light-on-surface mb-gutter-md">
            Informasi Kebijakan
          </h2>
          <p className="text-body-md text-light-on-surface-variant">
            Hari kerja berlaku Senin–Jumat (Asia/Jakarta). Saldo dipotong saat disetujui final oleh HRD.
          </p>
        </Card>
      </div>
    </AppShell>
  );
}
