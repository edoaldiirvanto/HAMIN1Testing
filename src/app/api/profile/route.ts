import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export async function GET() {
  const sessionUser = await getCurrentUser();
  if (!sessionUser) {
    return NextResponse.json({ error: 'Tidak terautentikasi.' }, { status: 401 });
  }

  const profile = await prisma.user.findUnique({
    where: { id: sessionUser.id },
    select: {
      employeeId: true,
      name: true,
      email: true,
      role: true,
      gender: true,
      maritalStatus: true,
      department: { select: { name: true, code: true } },
      manager: { select: { name: true } },
    },
  });

  return NextResponse.json({ profile });
}
