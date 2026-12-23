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

  const attachment = await prisma.leaveAttachment.findUnique({
    where: { id: params.id },
    include: { leaveRequest: { select: { userId: true, managerId: true } } },
  });

  if (!attachment) {
    return NextResponse.json({ error: 'Lampiran tidak ditemukan.' }, { status: 404 });
  }

  const isOwner = attachment.leaveRequest.userId === user.id;
  const isManager = attachment.leaveRequest.managerId === user.id;
  const isHrd = user.role === Role.HRD;

  if (!isOwner && !isManager && !isHrd) {
    return NextResponse.json({ error: 'Tidak memiliki akses ke lampiran ini.' }, { status: 403 });
  }

  return NextResponse.json({
    attachment: {
      id: attachment.id,
      fileName: attachment.fileName,
      mimeType: attachment.mimeType,
      sizeBytes: attachment.sizeBytes,
    },
  });
}
