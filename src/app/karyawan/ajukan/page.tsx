'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppShell, Banner, Button, Card, Field, fieldInputClass } from '@/components/ui';

interface LeaveTypeItem {
  id: string;
  code: string;
  name: string;
  defaultQuota: number;
  requiresAttachment: boolean;
}

export default function AjukanCutiPage() {
  const router = useRouter();
  const [types, setTypes] = useState<LeaveTypeItem[]>([]);
  const [leaveTypeId, setLeaveTypeId] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/leaves/types')
      .then((r) => r.json())
      .then((d) => {
        const list = d.types ?? [];
        setTypes(list);
        if (list[0]) setLeaveTypeId(list[0].id);
      })
      .catch(() => {});
  }, []);

  async function submitForm(submitNow: boolean) {
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/leaves', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leaveTypeId, startDate, endDate, reason, submitNow }),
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
      title="Ajukan Cuti"
      subtitle="Isi formulir pengajuan cuti sesuai kebijakan perusahaan"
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
          <Field id="leave-type" label="Jenis Cuti" required>
            <select
              id="leave-type"
              value={leaveTypeId}
              onChange={(e) => setLeaveTypeId(e.target.value)}
              className={fieldInputClass}
            >
              {types.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} (Kuota {t.defaultQuota} hari)
                </option>
              ))}
            </select>
          </Field>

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

          <Field id="reason" label="Alasan Cuti" required>
            <textarea
              id="reason"
              rows={3}
              required
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Tuliskan alasan pengajuan cuti..."
              className={fieldInputClass}
            />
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
