'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppShell, Banner, Button, Card, Field, fieldInputClass } from '@/components/ui';

export default function CutiMelahirkanPage() {
  const router = useRouter();
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [months, setMonths] = useState('3');
  const [reason, setReason] = useState('Cuti Melahirkan');
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [eligible, setEligible] = useState<boolean | null>(null);

  React.useEffect(() => {
    fetch('/api/profile')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setEligible(
        data?.profile?.gender === 'PEREMPUAN' && data?.profile?.maritalStatus === 'MENIKAH'
      ))
      .catch(() => setEligible(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (files.length === 0) {
      setError('Surat keterangan dokter wajib dilampirkan.');
      return;
    }

    setLoading(true);
    try {
      const form = new FormData();
      form.append('category', 'MELAHIRKAN');
      form.append('maternityMonths', months);
      form.append('startDate', startDate);
      form.append('endDate', endDate);
      form.append('reason', reason);
      form.append('submitNow', 'true');
      for (const f of files) {
        form.append('files', f);
      }

      const res = await fetch('/api/leaves', {
        method: 'POST',
        body: form,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Gagal mengirim pengajuan Cuti Melahirkan.');
        return;
      }
      router.push('/karyawan/riwayat');
    } catch {
      setError('Tidak dapat terhubung ke server.');
    } finally {
      setLoading(false);
    }
  }

  if (eligible === null) return <div className="p-6">Memeriksa kelayakan...</div>;
  if (!eligible) {
    router.replace('/karyawan');
    return <div className="p-6">Anda tidak memiliki akses ke halaman ini.</div>;
  }

  return (
    <AppShell
      role="karyawan"
      title="Cuti Melahirkan"
      subtitle="Durasi awal 3 bulan (dapat diperpanjang sampai 6 bulan untuk kondisi khusus dengan surat dokter). Tidak memotong saldo Cuti Tahunan."
      backHref="/karyawan"
      backLabel="Kembali ke Dashboard"
    >
      {error ? <Banner tone="error" title="Pengajuan Ditolak" description={error} /> : null}

      <Card className="max-w-2xl">
        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <Field id="mat-months" label="Durasi Cuti Melahirkan" required>
            <select
              id="mat-months"
              value={months}
              onChange={(e) => setMonths(e.target.value)}
              className={fieldInputClass}
            >
              <option value="3">3 Bulan (Standar)</option>
              <option value="4">4 Bulan (Perpanjangan Kondisi Khusus)</option>
              <option value="5">5 Bulan (Perpanjangan Kondisi Khusus)</option>
              <option value="6">6 Bulan (Perpanjangan Maksimal Kondisi Khusus)</option>
            </select>
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <Field id="mat-start" label="Tanggal Mulai" required>
              <input
                id="mat-start"
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className={fieldInputClass}
              />
            </Field>
            <Field id="mat-end" label="Tanggal Selesai" required>
              <input
                id="mat-end"
                type="date"
                required
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className={fieldInputClass}
              />
            </Field>
          </div>

          <Field id="mat-reason" label="Keterangan" required>
            <textarea
              id="mat-reason"
              rows={3}
              required
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className={fieldInputClass}
            />
          </Field>

          <Field
            id="mat-docs"
            label="Surat Keterangan Dokter (Wajib)"
            required
            hint="Format: PDF, JPG, atau PNG. Total maksimal 4 MB."
          >
            <div className="border-2 border-dashed border-light-outline-variant rounded-md p-gutter-md bg-light-surface-container-low/40">
              <input
                id="mat-docs"
                type="file"
                multiple
                required
                accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
                className="block w-full text-body-md text-light-on-surface"
              />
            </div>
          </Field>

          <div className="flex justify-end pt-gutter-sm">
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? 'Mengirim...' : 'Kirim Pengajuan'}
            </Button>
          </div>
        </form>
      </Card>
    </AppShell>
  );
}
