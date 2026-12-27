import { NextRequest, NextResponse } from 'next/server';
import { Role } from '@prisma/client';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { hashPassword, requireRole } from '@/lib/auth';

const createUserSchema = z.object({
  employeeId: z.string().min(3, 'ID karyawan minimal 3 karakter'),
  email: z.string().email('Format email tidak valid'),
  name: z.string().min(2, 'Nama minimal 2 karakter'),
  password: z.string().min(8, 'Kata sandi minimal 8 karakter'),
  role: z.nativeEnum(Role),
  gender: z.enum(['LAKI_LAKI', 'PEREMPUAN']).nullable().optional(),
  maritalStatus: z.enum(['BELUM_MENIKAH', 'MENIKAH']).nullable().optional(),
  departmentId: z.string().optional().nullable(),
  managerId: z.string().optional().nullable(),
});

export async function GET() {
  const actor = await requireRole([Role.ADMIN]);
  if (!actor) {
    return NextResponse.json({ error: 'Tidak memiliki akses.' }, { status: 403 });
  }

  const users = await prisma.user.findMany({
    orderBy: { employeeId: 'asc' },
    select: {
      id: true,
      employeeId: true,
      email: true,
      name: true,
      role: true,
      isActive: true,
      gender: true,
      maritalStatus: true,
      department: { select: { id: true, code: true, name: true } },
      manager: { select: { id: true, name: true } },
      createdAt: true,
    },
  });

  return NextResponse.json({ users });
}

export async function POST(req: NextRequest) {
  const actor = await requireRole([Role.ADMIN]);
  if (!actor) {
    return NextResponse.json({ error: 'Tidak memiliki akses.' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const parsed = createUserSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Input tidak valid' },
        { status: 400 },
      );
    }

    const passwordHash = await hashPassword(parsed.data.password);
    const created = await prisma.user.create({
      data: {
        employeeId: parsed.data.employeeId.trim(),
        email: parsed.data.email.trim().toLowerCase(),
        name: parsed.data.name.trim(),
        passwordHash,
        role: parsed.data.role,
        gender: parsed.data.gender ?? null,
        maritalStatus: parsed.data.maritalStatus ?? null,
        departmentId: parsed.data.departmentId || null,
        managerId: parsed.data.managerId || null,
      },
      select: {
        id: true,
        employeeId: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
      },
    });

    await prisma.auditLog.create({
      data: {
        actorId: actor.id,
        action: 'USER_CREATE',
        targetType: 'User',
        targetId: created.id,
        detail: { role: created.role, employeeId: created.employeeId },
      },
    });

    return NextResponse.json({ user: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Gagal membuat pengguna. Pastikan email dan ID karyawan unik.' },
      { status: 400 },
    );
  }
}
