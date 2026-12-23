import { NextRequest, NextResponse } from 'next/server';
import { Role } from '@prisma/client';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { requireRole } from '@/lib/auth';

const updateConfigSchema = z.object({
  key: z.string().min(1),
  value: z.string().min(1),
});

export async function GET() {
  const actor = await requireRole([Role.ADMIN]);
  if (!actor) {
    return NextResponse.json({ error: 'Tidak memiliki akses.' }, { status: 403 });
  }

  const configs = await prisma.systemConfig.findMany({ orderBy: { key: 'asc' } });
  return NextResponse.json({ configs });
}

export async function PATCH(req: NextRequest) {
  const actor = await requireRole([Role.ADMIN]);
  if (!actor) {
    return NextResponse.json({ error: 'Tidak memiliki akses.' }, { status: 403 });
  }

  const body = await req.json();
  const parsed = updateConfigSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Input tidak valid.' }, { status: 400 });
  }

  const updated = await prisma.systemConfig.upsert({
    where: { key: parsed.data.key },
    update: { value: parsed.data.value },
    create: { key: parsed.data.key, value: parsed.data.value },
  });

  await prisma.auditLog.create({
    data: {
      actorId: actor.id,
      action: 'SYSTEM_CONFIG_UPDATE',
      targetType: 'SystemConfig',
      targetId: updated.key,
      detail: { value: updated.value },
    },
  });

  return NextResponse.json({ config: updated });
}
