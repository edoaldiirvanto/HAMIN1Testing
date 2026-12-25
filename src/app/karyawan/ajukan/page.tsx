'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppShell, Banner, Button, Card, Field, fieldInputClass } from '@/components/ui';

export default function AjukanCutiPage() {
  const router = useRouter();
  const [isSick, setIsSick] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submitForm(submitNow: boolean) {
    setError('');
    if (isSick && files.length === 0) {
      setError('Surat keterangan dokter wajib dilampirkan untuk Izin Sakit.');
      return;
    }

    setLoading(true);
    try {
      const form = new FormData();
      form.append('category', isSick ? 'IZIN_SAKIT' : 'TAHUNAN');
      form.append('startDate', startDate);
      form.append('endDate', endDate);
      form.append('reason', reason);
      form.append('submitNow', String(submitNow));
      for (const f of files) {
        form.append('files', f);
      }

      const res = await fetch('/api/leaves', {
        method: 'POST',
        body: form,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Gagal menyimpan pengajuan.');
        return;
      }
      router.push('/karyawan/riwayat');
    } catch {
      setError('Tidak dapat terhubung ke server.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell
      role="karyawan"
      title={isSick ? 'Ajukan Izin Sakit' : 'Ajukan Cuti Tahunan'}
      subtitle={
        isSick
          ? 'Izin Sakit tidak memotong saldo Cuti Tahunan dan wajib melampirkan surat dokter'
          : 'Pengajuan Cuti Tahunan (12 hari kerja per tahun)'
      }
      backHref="/karyawan"
      backLabel="Kembali ke Dashboard"
    >
      {error ? <Banner tone="error" title="Pengajuan Ditolak" description={error} /> : null}

      <Card className="max-w-2xl">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void submitForm(true);
          }}
          className="flex flex-col gap-gutter-md"
        >
          <label className="inline-flex items-center gap-gutter-sm cursor-pointer select-none">
            <input
              type="checkbox"
              checked={isSick}
              onChange={(e) => setIsSick(e.target.checked)}
              className="rounded-sm border-light-outline text-deep-blue focus:ring-deep-blue"
            />
            <span className="text-label-lg text-light-on-surface">
              Tidak masuk karena sakit (Izin Sakit)
            </span>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <Field id="start-date" label="Tanggal Mulai" required>
              <input
                id="start-date"
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className={fieldInputClass}
              />
            </Field>
            <Field id="end-date" label="Tanggal Selesai" required>
              <input
                id="end-date"
                type="date"
                required
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className={fieldInputClass}
              />
            </Field>
          </div>

          <Field id="reason" label="Alasan" required>
            <textarea
              id="reason"
              rows={3}
              required
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder={isSick ? 'Jelaskan kondisi sakit...' : 'Tuliskan alasan pengajuan cuti...'}
              className={fieldInputClass}
            />
          </Field>

          <Field
            id="supporting-docs"
            label="Dokumen Pendukung"
            required={isSick}
            hint="Format: PDF, JPG, atau PNG. Total maksimal 4 MB."
          >
            <div className="border-2 border-dashed border-light-outline-variant rounded-md p-gutter-md bg-light-surface-container-low/40">
              <input
                id="supporting-docs"
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
                className="block w-full text-body-md text-light-on-surface"
              />
              {files.length > 0 ? (
                <ul className="mt-gutter-sm space-y-1 text-label-sm text-light-on-surface-variant">
                  {files.map((f) => (
                    <li key={f.name}>
                      {f.name} ({(f.size / 1024).toFixed(0)} KB)
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </Field>

          <div className="flex flex-wrap justify-end gap-gutter-sm pt-gutter-sm">
            <Button
              variant="secondary"
              disabled={loading}
              onClick={() => void submitForm(false)}
            >
              Simpan Draft
            </Button>
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? 'Mengirim...' : 'Kirim Pengajuan'}
            </Button>
          </div>
        </form>
      </Card>
    </AppShell>
  );
}
