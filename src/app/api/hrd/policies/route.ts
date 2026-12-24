import { NextRequest, NextResponse } from 'next/server';
import { Role } from '@prisma/client';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { requireRole } from '@/lib/auth';

const policySchema = z.object({
  code: z.string().min(2).max(20),
  name: z.string().min(2),
  defaultQuota: z.number().int().min(0).max(365),
  requiresAttachment: z.boolean().default(false),
});

export async function GET() {
  const actor = await requireRole([Role.HRD, Role.MANAJEMEN]);
  if (!actor) {
    return NextResponse.json({ error: 'Tidak memiliki akses.' }, { status: 403 });
  }
  const types = await prisma.leaveType.findMany({ orderBy: { code: 'asc' } });
  return NextResponse.json({ types });
}

export async function POST(req: NextRequest) {
  const actor = await requireRole([Role.HRD]);
  if (!actor) {
    return NextResponse.json({ error: 'Tidak memiliki akses.' }, { status: 403 });
  }

  const body = await req.json();
  const parsed = policySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Input tidak valid.' }, { status: 400 });
  }

  try {
    const created = await prisma.leaveType.create({
      data: {
        code: parsed.data.code.trim().toUpperCase(),
        name: parsed.data.name.trim(),
        defaultQuota: parsed.data.defaultQuota,
        requiresAttachment: parsed.data.requiresAttachment,
      },
    });
    return NextResponse.json({ type: created }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Kode jenis cuti sudah ada.' }, { status: 400 });
  }
}
