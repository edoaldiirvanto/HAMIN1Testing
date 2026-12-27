import React from 'react';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { Role } from '@prisma/client';

export const dynamic = 'force-dynamic';

export default async function CutiMelahirkanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user || ![Role.KARYAWAN, Role.ATASAN, Role.HRD].includes(user.role)) {
    redirect('/karyawan');
  }

  const profile = await prisma.user.findUnique({
    where: { id: user.id },
    select: { gender: true, maritalStatus: true },
  });

  if (profile?.gender !== 'PEREMPUAN' || profile?.maritalStatus !== 'MENIKAH') {
    redirect('/karyawan');
  }

  return <>{children}</>;
}
