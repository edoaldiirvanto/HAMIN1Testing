import { NextRequest, NextResponse } from 'next/server';
import { Role } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } },
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Tidak terautentikasi.' }, { status: 401 });
  }

  const leave = await prisma.leaveRequest.findUnique({
    where: { id: params.id },
    include: {
      user: { select: { name: true, employeeId: true } },
      leaveType: { select: { name: true, code: true } },
      histories: {
        orderBy: { createdAt: 'asc' },
        include: { actor: { select: { name: true, role: true } } },
      },
      attachments: {
        select: { id: true, fileName: true, mimeType: true, sizeBytes: true },
      },
    },
  });

  if (!leave) {
    return NextResponse.json({ error: 'Pengajuan tidak ditemukan.' }, { status: 404 });
  }

  const isOwner = leave.userId === user.id;
  const isManager = user.role === Role.ATASAN && leave.managerId === user.id;
  const isHrdOrMgmt = user.role === Role.HRD || user.role === Role.MANAJEMEN;

  if (!isOwner && !isManager && !isHrdOrMgmt) {
    return NextResponse.json({ error: 'Tidak memiliki akses.' }, { status: 403 });
  }

  return NextResponse.json({ leave });
}
