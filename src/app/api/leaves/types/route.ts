import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Tidak terautentikasi.' }, { status: 401 });
  }

  const types = await prisma.leaveType.findMany({
    where: { isActive: true },
    orderBy: { code: 'asc' },
  });

  return NextResponse.json({ types });
}
