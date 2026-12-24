import { AppShell, Card } from '@/components/ui';

export default function HrdPengaturanPage() {
  return (
    <AppShell role="hrd" title="Pengaturan HRD" subtitle="Preferensi kebijakan cuti dan zona waktu">
      <Card>
        <h2 className="font-title text-title-lg text-light-on-surface mb-gutter-sm">Kebijakan Aktif</h2>
        <p className="text-body-md text-light-on-surface-variant">
          Kuota default cuti tahunan: 12 hari kerja (Senin–Jumat), tanpa carry over, zona waktu Asia/Jakarta. Perubahan parameter sistem dilakukan melalui Administrator.
        </p>
      </Card>
    </AppShell>
  );
}
