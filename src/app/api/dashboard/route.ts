import { NextResponse } from 'next/server';
import { LeaveStatus, Role } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { computeBalanceFromLedger } from '@/lib/leave-calc';
import { ensureAnnualLeaveAllocation } from '@/lib/leave-balance';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Tidak terautentikasi.' }, { status: 401 });
  }

  const year = new Date().getUTCFullYear();
  const todayStart = new Date();
  todayStart.setUTCHours(0, 0, 0, 0);
  const todayEnd = new Date();
  todayEnd.setUTCHours(23, 59, 59, 999);

  if (user.role === Role.ADMIN) {
    const [totalUsers, activeUsers, totalDepts, auditToday] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { isActive: true } }),
      prisma.department.count(),
      prisma.auditLog.count({ where: { createdAt: { gte: todayStart, lte: todayEnd } } }),
    ]);
    return NextResponse.json({
      role: user.role,
      name: user.name,
      stats: { totalUsers, activeUsers, totalDepts, auditToday },
    });
  }

  if (user.role === Role.HRD || user.role === Role.MANAJEMEN) {
    const [pendingHrd, onLeaveToday, approvedCount, needsAttention] = await Promise.all([
      prisma.leaveRequest.count({ where: { status: LeaveStatus.MENUNGGU_HRD } }),
      prisma.leaveRequest.count({
        where: {
          status: LeaveStatus.DISETUJUI,
          startDate: { lte: todayEnd },
          endDate: { gte: todayStart },
        },
      }),
      prisma.leaveRequest.count({ where: { status: LeaveStatus.DISETUJUI } }),
      prisma.leaveRequest.count({ where: { status: LeaveStatus.REVISI } }),
    ]);
    return NextResponse.json({
      role: user.role,
      name: user.name,
      stats: { pendingHrd, onLeaveToday, approvedCount, needsAttention },
    });
  }

  if (user.role === Role.ATASAN) {
    const [pendingManager, teamOnLeaveToday, approvedTeam, teamCount] = await Promise.all([
      prisma.leaveRequest.count({
        where: { managerId: user.id, status: LeaveStatus.MENUNGGU_ATASAN },
      }),
      prisma.leaveRequest.count({
        where: {
          managerId: user.id,
          status: LeaveStatus.DISETUJUI,
          startDate: { lte: todayEnd },
          endDate: { gte: todayStart },
        },
      }),
      prisma.leaveRequest.count({
        where: { managerId: user.id, status: LeaveStatus.DISETUJUI },
      }),
      prisma.user.count({ where: { managerId: user.id, isActive: true } }),
    ]);
    return NextResponse.json({
      role: user.role,
      name: user.name,
      stats: { pendingManager, teamOnLeaveToday, approvedTeam, teamCount },
    });
  }

  // KARYAWAN
  const annualTypeId = await ensureAnnualLeaveAllocation(user.id, year);
  const [ledgers, pendingOwn, approvedDaysAgg, recentLeaves] = await Promise.all([
    prisma.leaveBalanceLedger.findMany({ where: { userId: user.id, leaveTypeId: annualTypeId, year } }),
    prisma.leaveRequest.count({
      where: {
        userId: user.id,
        status: { in: [LeaveStatus.MENUNGGU_ATASAN, LeaveStatus.MENUNGGU_HRD] },
      },
    }),
    prisma.leaveRequest.aggregate({
      where: { userId: user.id, status: LeaveStatus.DISETUJUI },
      _sum: { workingDays: true },
    }),
    prisma.leaveRequest.findMany({
      where: { userId: user.id },
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: { leaveType: { select: { name: true } } },
    }),
  ]);

  return NextResponse.json({
    role: user.role,
    name: user.name,
    stats: {
      balance: computeBalanceFromLedger(ledgers),
      pendingOwn,
      approvedDays: approvedDaysAgg._sum.workingDays ?? 0,
    },
    recentLeaves,
  });
}
