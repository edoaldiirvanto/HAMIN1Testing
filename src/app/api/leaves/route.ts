import { NextRequest, NextResponse } from 'next/server';
import { LeaveStatus, Role } from '@prisma/client';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { calculateWorkingDays, computeBalanceFromLedger } from '@/lib/leave-calc';

const createLeaveSchema = z.object({
  leaveTypeId: z.string().min(1),
  startDate: z.string().min(1),
  endDate: z.string().min(1),
  reason: z.string().min(3, 'Alasan cuti minimal 3 karakter'),
  submitNow: z.boolean().default(true),
});

export async function GET(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Tidak terautentikasi.' }, { status: 401 });
  }

  const scope = req.nextUrl.searchParams.get('scope') ?? 'own';

  if (scope === 'team' && user.role === Role.ATASAN) {
    const leaves = await prisma.leaveRequest.findMany({
      where: { managerId: user.id },
      include: {
        user: { select: { name: true, employeeId: true } },
        leaveType: { select: { name: true, code: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ leaves });
  }

  if (scope === 'all' && (user.role === Role.HRD || user.role === Role.MANAJEMEN)) {
    const leaves = await prisma.leaveRequest.findMany({
      include: {
        user: { select: { name: true, employeeId: true } },
        leaveType: { select: { name: true, code: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ leaves });
  }

  const leaves = await prisma.leaveRequest.findMany({
    where: { userId: user.id },
    include: {
      leaveType: { select: { name: true, code: true } },
      histories: { orderBy: { createdAt: 'asc' } },
    },
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json({ leaves });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Tidak terautentikasi.' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = createLeaveSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Input tidak valid' },
        { status: 400 },
      );
    }

    const startDate = new Date(parsed.data.startDate);
    const endDate = new Date(parsed.data.endDate);
    if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime()) || endDate < startDate) {
      return NextResponse.json({ error: 'Rentang tanggal tidak valid.' }, { status: 400 });
    }

    const holidays = await prisma.holiday.findMany({
      where: { date: { gte: startDate, lte: endDate } },
    });
    const workingDays = calculateWorkingDays(
      startDate,
      endDate,
      holidays.map((h) => h.date),
    );

    if (workingDays <= 0) {
      return NextResponse.json(
        { error: 'Rentang tanggal tidak memiliki hari kerja.' },
        { status: 400 },
      );
    }

    // Check overlapping active/pending requests
    const overlap = await prisma.leaveRequest.findFirst({
      where: {
        userId: user.id,
        status: {
          in: [
            LeaveStatus.MENUNGGU_ATASAN,
            LeaveStatus.MENUNGGU_HRD,
            LeaveStatus.DISETUJUI,
            LeaveStatus.REVISI,
          ],
        },
        startDate: { lte: endDate },
        endDate: { gte: startDate },
      },
    });

    if (overlap) {
      return NextResponse.json(
        { error: `Tanggal bertabrakan dengan pengajuan ${overlap.requestNumber}.` },
        { status: 400 },
      );
    }

    // Check balance
    const year = startDate.getUTCFullYear();
    const ledgers = await prisma.leaveBalanceLedger.findMany({
      where: { userId: user.id, leaveTypeId: parsed.data.leaveTypeId, year },
    });
    const balance = computeBalanceFromLedger(ledgers);
    if (parsed.data.submitNow && balance < workingDays) {
      return NextResponse.json(
        { error: `Saldo cuti tidak mencukupi (tersedia ${balance} hari, butuh ${workingDays} hari).` },
        { status: 400 },
      );
    }

    const status = parsed.data.submitNow ? LeaveStatus.MENUNGGU_ATASAN : LeaveStatus.DRAFT;
    const requestNumber = `CUTI-${year}-${String(Math.floor(1000 + Math.random() * 9000))}`;

    const created = await prisma.$transaction(async (tx) => {
      const leave = await tx.leaveRequest.create({
        data: {
          requestNumber,
          userId: user.id,
          leaveTypeId: parsed.data.leaveTypeId,
          startDate,
          endDate,
          workingDays,
          reason: parsed.data.reason.trim(),
          status,
          managerId: user.managerId,
        },
      });

      if (parsed.data.submitNow) {
        await tx.leaveApprovalHistory.create({
          data: {
            leaveRequestId: leave.id,
            actorId: user.id,
            action: 'DIAJUKAN',
          },
        });
      }

      await tx.auditLog.create({
        data: {
          actorId: user.id,
          action: parsed.data.submitNow ? 'LEAVE_SUBMIT' : 'LEAVE_DRAFT',
          targetType: 'LeaveRequest',
          targetId: leave.id,
          detail: { requestNumber, workingDays },
        },
      });

      return leave;
    });

    return NextResponse.json({ leave: created }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Gagal membuat pengajuan cuti.' }, { status: 500 });
  }
}
