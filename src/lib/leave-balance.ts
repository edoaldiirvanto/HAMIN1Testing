import { prisma } from './prisma';

export async function ensureAnnualLeaveAllocation(userId: string, year: number): Promise<string> {
  const annual = await prisma.leaveType.upsert({
    where: { code: 'TAHUNAN' },
    update: { isActive: true },
    create: {
      code: 'TAHUNAN',
      name: 'Cuti Tahunan',
      defaultQuota: 12,
      requiresAttachment: false,
      isActive: true,
    },
  });

  const existing = await prisma.leaveBalanceLedger.findFirst({
    where: {
      userId,
      leaveTypeId: annual.id,
      year,
      reason: 'ALOKASI_AWAL',
    },
  });

  if (!existing) {
    await prisma.leaveBalanceLedger.create({
      data: {
        userId,
        leaveTypeId: annual.id,
        year,
        delta: annual.defaultQuota,
        reason: 'ALOKASI_AWAL',
      },
    });
  }

  return annual.id;
}
