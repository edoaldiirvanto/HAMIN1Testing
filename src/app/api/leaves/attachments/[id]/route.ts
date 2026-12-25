import { NextRequest, NextResponse } from 'next/server';
import { Role } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { getPrivateObject } from '@/lib/s3';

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

  try {
    const bytes = await getPrivateObject(attachment.storageKey);
    return new NextResponse(Buffer.from(bytes), {
      status: 200,
      headers: {
        'Content-Type': attachment.mimeType,
        'Content-Disposition': `attachment; filename="${encodeURIComponent(attachment.fileName)}"`,
        'Cache-Control': 'no-store',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Gagal mengunduh lampiran dari penyimpanan.' }, { status: 500 });
  }
}
