import { AppShell, Card } from '@/components/ui';

export default function BantuanPage() {
  return (
    <AppShell
      role="karyawan"
      title="Bantuan & Panduan"
      subtitle="Panduan singkat penggunaan HPI Leave Management System"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        <Card>
          <h2 className="font-title text-title-lg text-light-on-surface mb-gutter-sm">
            Alur Pengajuan Cuti
          </h2>
          <p className="text-body-md text-light-on-surface-variant">
            1. Karyawan mengajukan cuti atau menyimpan draft. 2. Atasan meninjau dan menyetujui/revisi/tolak. 3. HRD melakukan validasi final dan memotong saldo cuti.
          </p>
        </Card>
        <Card>
          <h2 className="font-title text-title-lg text-light-on-surface mb-gutter-sm">
            Perhitungan Hari Kerja
          </h2>
          <p className="text-body-md text-light-on-surface-variant">
            Hari kerja dihitung Senin–Jumat, tidak termasuk hari libur nasional dan libur perusahaan. Zona waktu sistem: Asia/Jakarta (WIB).
          </p>
        </Card>
      </div>
    </AppShell>
  );
}
