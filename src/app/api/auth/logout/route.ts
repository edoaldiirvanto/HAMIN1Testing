import { NextResponse } from 'next/server';
import { destroyCurrentSession, getCurrentUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST() {
  const user = await getCurrentUser();
  if (user) {
    await prisma.auditLog.create({
      data: {
        actorId: user.id,
        action: 'AUTH_LOGOUT',
        targetType: 'User',
        targetId: user.id,
      },
    });
  }
  await destroyCurrentSession();
  return NextResponse.json({ ok: true });
}
