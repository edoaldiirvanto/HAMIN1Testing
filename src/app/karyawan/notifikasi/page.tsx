import { AppShell, Banner, Card } from '@/components/ui';

export default function NotifikasiPage() {
  return (
    <AppShell
      role="karyawan"
      title="Notifikasi"
      subtitle="Pembaruan status pengajuan dan persetujuan cuti"
    >
      <Banner
        tone="info"
        title="Notifikasi Dalam Aplikasi"
        description="Semua pembaruan status pengajuan cuti Anda akan muncul di halaman ini."
      />
      <Card>
        <p className="text-body-md text-light-on-surface-variant">
          Belum ada notifikasi baru saat ini.
        </p>
      </Card>
    </AppShell>
  );
}
