import { AppShell, Banner, Card } from '@/components/ui';

export default function AdminNotifikasiPage() {
  return (
    <AppShell role="admin" title="Pengaturan Notifikasi" subtitle="Konfigurasi kanal notifikasi sistem">
      <Banner
        tone="info"
        title="Notifikasi Dalam Aplikasi Aktif"
        description="Sesuai konfigurasi saat ini, notifikasi dikirim melalui pusat notifikasi dalam aplikasi."
      />
      <Card>
        <p className="text-body-md text-light-on-surface-variant">
          Semua perubahan status pengajuan cuti otomatis membuat notifikasi untuk pihak terkait.
        </p>
      </Card>
    </AppShell>
  );
}
