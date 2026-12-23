import { NextResponse } from 'next/server';
import { LeaveStatus } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Tidak terautentikasi.' }, { status: 401 });
  }

  const holidays = await prisma.holiday.findMany({ orderBy: { date: 'asc' } });
  const approvedLeaves = await prisma.leaveRequest.findMany({
    where: { status: LeaveStatus.DISETUJUI },
    select: {
      id: true,
      startDate: true,
      endDate: true,
      user: { select: { name: true } },
    },
  });

  return NextResponse.json({ holidays, approvedLeaves });
}
