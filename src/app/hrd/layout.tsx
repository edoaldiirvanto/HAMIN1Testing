import React from 'react';
import { requirePortalAccess } from '@/lib/portal-guard';

export const dynamic = 'force-dynamic';

export default async function HrdLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requirePortalAccess('hrd');
  return <>{children}</>;
}
