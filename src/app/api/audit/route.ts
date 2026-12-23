import { NextResponse } from 'next/server';
import { Role } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { requireRole } from '@/lib/auth';

export async function GET() {
  const actor = await requireRole([Role.ADMIN, Role.HRD]);
  if (!actor) {
    return NextResponse.json({ error: 'Tidak memiliki akses.' }, { status: 403 });
  }

  const logs = await prisma.auditLog.findMany({
    take: 50,
    orderBy: { createdAt: 'desc' },
    include: { actor: { select: { name: true, email: true, role: true } } },
  });

  return NextResponse.json({ logs });
}
