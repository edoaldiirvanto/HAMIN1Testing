import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { computeBalanceFromLedger } from '@/lib/leave-calc';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Tidak terautentikasi.' }, { status: 401 });
  }

  const year = new Date().getUTCFullYear();
  const entries = await prisma.leaveBalanceLedger.findMany({
    where: { userId: user.id, year },
    include: { leaveType: { select: { code: true, name: true } } },
    orderBy: { createdAt: 'desc' },
  });

  const balance = computeBalanceFromLedger(entries);
  return NextResponse.json({ year, balance, entries });
}
