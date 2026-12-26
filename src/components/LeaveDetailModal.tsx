'use client';

import React, { useEffect, useState } from 'react';
import { Badge, Modal, Stepper, type StepItem } from '@/components/ui';

interface LeaveDetailData {
  id: string;
  requestNumber: string;
  category: string;
  maternityMonths: number | null;
  startDate: string;
  endDate: string;
  workingDays: number;
  reason: string;
  status: string;
  user: { name: string; employeeId: string };
  leaveType: { name: string };
  histories: Array<{
    id: string;
    action: string;
    note: string | null;
    createdAt: string;
    actor: { name: string; role: string };
  }>;
  attachments: Array<{
    id: string;
    fileName: string;
    sizeBytes: number;
  }>;
}

function buildSteps(status: string): StepItem[] {
  const s1: StepItem = { label: 'Diajukan', status: status === 'DRAFT' ? 'current' : 'done' };
  const s2: StepItem = {
    label: 'Persetujuan Atasan',
    status:
      status === 'MENUNGGU_ATASAN' || status === 'REVISI'
        ? 'current'
        : status === 'DITOLAK_ATASAN'
          ? 'rejected'
          : status === 'DRAFT'
            ? 'pending'
            : 'done',
  };
  const s3: StepItem = {
    label: 'Validasi HRD',
    status:
      status === 'MENUNGGU_HRD'
        ? 'current'
        : status === 'DITOLAK_HRD'
          ? 'rejected'
          : status === 'DISETUJUI' || status === 'SELESAI'
            ? 'done'
            : 'pending',
  };
  const s4: StepItem = {
    label: status === 'DITOLAK_ATASAN' || status === 'DITOLAK_HRD' ? 'Ditolak' : 'Disetujui',
    status:
      status === 'DISETUJUI' || status === 'SELESAI'
        ? 'done'
        : status === 'DITOLAK_ATASAN' || status === 'DITOLAK_HRD'
          ? 'rejected'
          : 'pending',
  };
  return [s1, s2, s3, s4];
}

export function LeaveDetailModal({
  leaveId,
  onClose,
}: {
  leaveId: string | null;
  onClose: () => void;
}) {
  const [data, setData] = useState<LeaveDetailData | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!leaveId) {
      setData(null);
      return;
    }
    setError('');
    fetch(`/api/leaves/${leaveId}`)
      .then(async (r) => {
        const d = await r.json();
        if (!r.ok) throw new Error(d.error ?? 'Gagal memuat detail.');
        setData(d.leave);
      })
      .catch((e: Error) => setError(e.message));
  }, [leaveId]);

  return (
    <Modal
      open={Boolean(leaveId)}
      onClose={onClose}
      title={data ? `Detail ${data.requestNumber}` : 'Detail Pengajuan'}
    >
      {error ? (
        <p className="text-body-md text-light-error">{error}</p>
      ) : !data ? (
        <p className="text-body-md text-light-on-surface-variant">Memuat detail...</p>
      ) : (
        <div className="flex flex-col gap-gutter-md max-h-[70vh] overflow-y-auto pr-1">
          <div className="grid grid-cols-2 gap-gutter-sm text-body-md">
            <div>
              <p className="text-label-sm text-light-on-surface-variant">Karyawan</p>
              <p className="font-semibold">{data.user.name} ({data.user.employeeId})</p>
            </div>
            <div>
              <p className="text-label-sm text-light-on-surface-variant">Status</p>
              <Badge tone="blue">{data.status}</Badge>
            </div>
            <div>
              <p className="text-label-sm text-light-on-surface-variant">Kategori</p>
              <p>{data.category === 'IZIN_SAKIT' ? 'Izin Sakit' : data.category === 'MELAHIRKAN' ? `Cuti Melahirkan (${data.maternityMonths ?? 3} bln)` : data.leaveType.name}</p>
            </div>
            <div>
              <p className="text-label-sm text-light-on-surface-variant">Durasi</p>
              <p>{data.workingDays} hari kerja</p>
            </div>
            <div className="col-span-2">
              <p className="text-label-sm text-light-on-surface-variant">Tanggal</p>
              <p>
                {new Date(data.startDate).toLocaleDateString('id-ID')} –{' '}
                {new Date(data.endDate).toLocaleDateString('id-ID')}
              </p>
            </div>
            <div className="col-span-2">
              <p className="text-label-sm text-light-on-surface-variant">Alasan</p>
              <p>{data.reason}</p>
            </div>
          </div>

          <div className="pt-gutter-sm border-t border-light-outline-variant/60">
            <p className="text-label-md mb-gutter-sm">Alur Persetujuan</p>
            <Stepper steps={buildSteps(data.status)} />
          </div>

          <div className="pt-gutter-sm border-t border-light-outline-variant/60">
            <p className="text-label-md mb-gutter-sm">Lini Masa Keputusan</p>
            {data.histories.length === 0 ? (
              <p className="text-label-sm text-light-on-surface-variant">Belum ada riwayat keputusan.</p>
            ) : (
              <ul className="space-y-2">
                {data.histories.map((h) => (
                  <li key={h.id} className="text-label-sm border-l-2 border-deep-blue pl-2.5">
                    <p className="font-semibold text-light-on-surface">
                      {h.action} — {h.actor.name} ({h.actor.role})
                    </p>
                    <p className="text-light-on-surface-variant">
                      {new Date(h.createdAt).toLocaleString('id-ID')}
                    </p>
                    {h.note ? <p className="italic mt-0.5">Catatan: {h.note}</p> : null}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="pt-gutter-sm border-t border-light-outline-variant/60">
            <p className="text-label-md mb-gutter-sm">Dokumen Pendukung</p>
            {data.attachments.length === 0 ? (
              <p className="text-label-sm text-light-on-surface-variant">Tidak ada lampiran.</p>
            ) : (
              <ul className="space-y-1">
                {data.attachments.map((a) => (
                  <li key={a.id} className="flex items-center justify-between text-label-sm">
                    <span className="truncate">{a.fileName}</span>
                    <a
                      href={`/api/leaves/attachments/${a.id}`}
                      className="text-light-primary hover:underline shrink-0 ml-2"
                    >
                      Unduh
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
