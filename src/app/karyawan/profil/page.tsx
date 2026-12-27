'use client';

import React, { useEffect, useState } from 'react';
import { AppShell, Badge, Card } from '@/components/ui';

interface ProfileData {
  employeeId: string;
  name: string;
  email: string;
  role: string;
  gender: 'LAKI_LAKI' | 'PEREMPUAN' | null;
  maritalStatus: 'BELUM_MENIKAH' | 'MENIKAH' | null;
  department: { name: string; code: string } | null;
  manager: { name: string } | null;
}

export default function ProfilPage() {
  const [profile, setProfile] = useState<ProfileData | null>(null);

  useEffect(() => {
    fetch('/api/profile')
      .then((r) => r.json())
      .then((d) => setProfile(d.profile ?? null))
      .catch(() => {});
  }, []);

  return (
    <AppShell role="karyawan" title="Profil Saya" subtitle="Informasi akun dan penempatan unit kerja">
      <Card className="max-w-xl">
        {profile ? (
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div>
              <dt className="text-label-sm text-light-on-surface-variant">ID Karyawan</dt>
              <dd className="font-mono text-mono-sm text-deep-blue mt-0.5">{profile.employeeId}</dd>
            </div>
            <div>
              <dt className="text-label-sm text-light-on-surface-variant">Peran</dt>
              <dd className="mt-0.5"><Badge tone="blue">{profile.role}</Badge></dd>
            </div>
            <div>
              <dt className="text-label-sm text-light-on-surface-variant">Nama Lengkap</dt>
              <dd className="text-body-md mt-0.5">{profile.name}</dd>
            </div>
            <div>
              <dt className="text-label-sm text-light-on-surface-variant">Email</dt>
              <dd className="text-body-md mt-0.5">{profile.email}</dd>
            </div>
            <div>
              <dt className="text-label-sm text-light-on-surface-variant">Jenis Kelamin</dt>
              <dd className="text-body-md mt-0.5">{profile.gender === 'PEREMPUAN' ? 'Perempuan' : profile.gender === 'LAKI_LAKI' ? 'Laki-laki' : 'Belum diisi'}</dd>
            </div>
            <div>
              <dt className="text-label-sm text-light-on-surface-variant">Status Pernikahan</dt>
              <dd className="text-body-md mt-0.5">{profile.maritalStatus === 'MENIKAH' ? 'Menikah' : profile.maritalStatus === 'BELUM_MENIKAH' ? 'Belum menikah' : 'Belum diisi'}</dd>
            </div>
            <div>
              <dt className="text-label-sm text-light-on-surface-variant">Unit Kerja</dt>
              <dd className="text-body-md mt-0.5">{profile.department?.name ?? '-'}</dd>
            </div>
            <div>
              <dt className="text-label-sm text-light-on-surface-variant">Atasan Langsung</dt>
              <dd className="text-body-md mt-0.5">{profile.manager?.name ?? '-'}</dd>
            </div>
          </dl>
        ) : (
          <p className="text-body-md text-light-on-surface-variant">Memuat profil...</p>
        )}
      </Card>
    </AppShell>
  );
}
