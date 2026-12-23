import { NextRequest, NextResponse } from 'next/server';
import { Role } from '@prisma/client';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { requireRole } from '@/lib/auth';

const deptSchema = z.object({
  code: z.string().min(2, 'Kode unit minimal 2 karakter').max(16),
  name: z.string().min(2, 'Nama unit minimal 2 karakter'),
});

export async function GET() {
  const actor = await requireRole([Role.ADMIN, Role.HRD]);
  if (!actor) {
    return NextResponse.json({ error: 'Tidak memiliki akses.' }, { status: 403 });
  }

  const departments = await prisma.department.findMany({
    orderBy: { code: 'asc' },
    include: { _count: { select: { users: true } } },
  });

  return NextResponse.json({ departments });
}

export async function POST(req: NextRequest) {
  const actor = await requireRole([Role.ADMIN]);
  if (!actor) {
    return NextResponse.json({ error: 'Tidak memiliki akses.' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const parsed = deptSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Input tidak valid' },
        { status: 400 },
      );
    }

    const created = await prisma.department.create({
      data: {
        code: parsed.data.code.trim().toUpperCase(),
        name: parsed.data.name.trim(),
      },
    });

    await prisma.auditLog.create({
      data: {
        actorId: actor.id,
        action: 'DEPARTMENT_CREATE',
        targetType: 'Department',
        targetId: created.id,
        detail: { code: created.code, name: created.name },
      },
    });

    return NextResponse.json({ department: created }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Kode unit sudah terdaftar.' }, { status: 400 });
  }
}
