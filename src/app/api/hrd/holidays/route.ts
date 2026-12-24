import { NextRequest, NextResponse } from 'next/server';
import { HolidayType, Role } from '@prisma/client';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { requireRole } from '@/lib/auth';

const holidaySchema = z.object({
  date: z.string().min(1),
  name: z.string().min(2),
  type: z.nativeEnum(HolidayType).default(HolidayType.NASIONAL),
});

export async function GET() {
  const actor = await requireRole([Role.HRD, Role.MANAJEMEN, Role.ADMIN]);
  if (!actor) {
    return NextResponse.json({ error: 'Tidak memiliki akses.' }, { status: 403 });
  }
  const holidays = await prisma.holiday.findMany({ orderBy: { date: 'asc' } });
  return NextResponse.json({ holidays });
}

export async function POST(req: NextRequest) {
  const actor = await requireRole([Role.HRD]);
  if (!actor) {
    return NextResponse.json({ error: 'Tidak memiliki akses.' }, { status: 403 });
  }

  const body = await req.json();
  const parsed = holidaySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Input tidak valid.' }, { status: 400 });
  }

  try {
    const created = await prisma.holiday.create({
      data: {
        date: new Date(`${parsed.data.date}T00:00:00.000Z`),
        name: parsed.data.name.trim(),
        type: parsed.data.type,
      },
    });
    return NextResponse.json({ holiday: created }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Tanggal libur sudah terdaftar.' }, { status: 400 });
  }
}
