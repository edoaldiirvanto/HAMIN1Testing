import { NextResponse } from 'next/server';
import { Role } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { computeBalanceFromLedger } from '@/lib/leave-calc';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Tidak terautentikasi.' }, { status: 401 });
  }

  const year = new Date().getUTCFullYear();

  if (user.role === Role.ATASAN) {
    const team = await prisma.user.findMany({
      where: { managerId: user.id, isActive: true },
      orderBy: { employeeId: 'asc' },
      select: {
        id: true,
        employeeId: true,
        name: true,
        email: true,
        department: { select: { name: true } },
        leaveLedgers: { where: { year }, select: { delta: true } },
      },
    });
    return NextResponse.json({
      employees: team.map((t) => ({
        id: t.id,
        employeeId: t.employeeId,
        name: t.name,
        email: t.email,
        department: t.department?.name ?? '-',
        balance: computeBalanceFromLedger(t.leaveLedgers),
      })),
    });
  }

  if (user.role === Role.HRD || user.role === Role.MANAJEMEN) {
    const employees = await prisma.user.findMany({
      where: { isActive: true },
      orderBy: { employeeId: 'asc' },
      select: {
        id: true,
        employeeId: true,
        name: true,
        email: true,
        role: true,
        department: { select: { name: true } },
        leaveLedgers: { where: { year }, select: { delta: true } },
      },
    });
    return NextResponse.json({
      employees: employees.map((e) => ({
        id: e.id,
        employeeId: e.employeeId,
        name: e.name,
        email: e.email,
        role: e.role,
        department: e.department?.name ?? '-',
        balance: computeBalanceFromLedger(e.leaveLedgers),
      })),
    });
  }

  return NextResponse.json({ error: 'Tidak memiliki akses.' }, { status: 403 });
}
