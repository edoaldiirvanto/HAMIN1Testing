import React from 'react';
import { requirePortalAccess } from '@/lib/portal-guard';

export const dynamic = 'force-dynamic';

export default async function KaryawanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requirePortalAccess('karyawan');
  return <>{children}</>;
}
