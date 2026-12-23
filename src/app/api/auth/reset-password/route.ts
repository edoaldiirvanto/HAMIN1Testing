import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { hashPassword, hashToken } from '@/lib/auth';

const requestSchema = z.object({
  mode: z.literal('request'),
  email: z.string().email('Format email tidak valid'),
});

const confirmSchema = z.object({
  mode: z.literal('confirm'),
  token: z.string().min(10, 'Token tidak valid'),
  newPassword: z.string().min(8, 'Kata sandi minimal 8 karakter'),
});

const payloadSchema = z.discriminatedUnion('mode', [requestSchema, confirmSchema]);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = payloadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Input tidak valid' },
        { status: 400 },
      );
    }

    if (parsed.data.mode === 'request') {
      const user = await prisma.user.findUnique({
        where: { email: parsed.data.email.trim().toLowerCase() },
      });

      if (user && user.isActive) {
        const rawToken = crypto.randomBytes(24).toString('hex');
        await prisma.passwordResetToken.create({
          data: {
            tokenHash: hashToken(rawToken),
            userId: user.id,
            expiresAt: new Date(Date.now() + 60 * 60 * 1000),
          },
        });
        await prisma.auditLog.create({
          data: {
            actorId: user.id,
            action: 'AUTH_RESET_REQUEST',
            targetType: 'User',
            targetId: user.id,
          },
        });
      }

      return NextResponse.json({
        message: 'Jika email terdaftar, instruksi reset sandi telah dibuat.',
      });
    }

    const tokenHash = hashToken(parsed.data.token);
    const resetToken = await prisma.passwordResetToken.findUnique({
      where: { tokenHash },
    });

    if (!resetToken || resetToken.usedAt || resetToken.expiresAt < new Date()) {
      return NextResponse.json(
        { error: 'Token reset sandi tidak valid atau sudah kedaluwarsa.' },
        { status: 400 },
      );
    }

    const newHash = await hashPassword(parsed.data.newPassword);
    await prisma.$transaction([
      prisma.user.update({
        where: { id: resetToken.userId },
        data: { passwordHash: newHash, mustChangePassword: false },
      }),
      prisma.passwordResetToken.update({
        where: { id: resetToken.id },
        data: { usedAt: new Date() },
      }),
      prisma.session.deleteMany({ where: { userId: resetToken.userId } }),
      prisma.auditLog.create({
        data: {
          actorId: resetToken.userId,
          action: 'AUTH_RESET_CONFIRM',
          targetType: 'User',
          targetId: resetToken.userId,
        },
      }),
    ]);

    return NextResponse.json({ message: 'Kata sandi berhasil diperbarui.' });
  } catch {
    return NextResponse.json({ error: 'Terjadi kesalahan server.' }, { status: 500 });
  }
}
