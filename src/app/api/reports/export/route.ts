import { NextResponse } from 'next/server';
import { Role } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { requireRole } from '@/lib/auth';

export async function GET() {
  const actor = await requireRole([Role.HRD, Role.MANAJEMEN]);
  if (!actor) {
    return NextResponse.json({ error: 'Tidak memiliki akses.' }, { status: 403 });
  }

  const leaves = await prisma.leaveRequest.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      user: { select: { employeeId: true, name: true } },
      leaveType: { select: { name: true } },
    },
  });

  await prisma.auditLog.create({
    data: {
      actorId: actor.id,
      action: 'REPORT_EXPORT_CSV',
      targetType: 'LeaveRequest',
      detail: { count: leaves.length },
    },
  });

  const header = 'ID Pengajuan,ID Karyawan,Nama,Jenis Cuti,Mulai,Selesai,Hari Kerja,Status\n';
  const rows = leaves
    .map((l) =>
      [
        l.requestNumber,
        l.user.employeeId,
        `"${l.user.name.replace(/"/g, '""')}"`,
        `"${l.leaveType.name}"`,
        l.startDate.toISOString().slice(0, 10),
        l.endDate.toISOString().slice(0, 10),
        l.workingDays,
        l.status,
      ].join(','),
    )
    .join('\n');

  return new NextResponse(header + rows, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="laporan-cuti-hpi.csv"',
      'Cache-Control': 'no-store',
    },
  });
}
