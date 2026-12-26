import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { createSession, verifyPassword } from '@/lib/auth';
import { getDefaultPortalPath } from '@/lib/rbac';
import {
  LOGIN_MAX_ATTEMPTS,
  LOGIN_WINDOW_MS,
  consumeRateLimit,
  extractClientIp,
  hashRateLimitKey,
} from '@/lib/rate-limit';

const loginSchema = z.object({
  email: z.string().email('Format email tidak valid'),
  password: z.string().min(1, 'Kata sandi wajib diisi'),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? 'Input tidak valid' },
        { status: 400 },
      );
    }

    const email = parsed.data.email.trim().toLowerCase();
    const clientIp = extractClientIp(req.headers);
    const ipKey = hashRateLimitKey('login_ip', clientIp);
    const emailKey = hashRateLimitKey('login_email', email);

    const rl = await consumeRateLimit({
      action: 'AUTH_LOGIN_ATTEMPT',
      keys: [ipKey, emailKey],
      limit: LOGIN_MAX_ATTEMPTS,
      windowMs: LOGIN_WINDOW_MS,
      ipAddress: clientIp,
    });

    if (!rl.allowed) {
      return NextResponse.json(
        { error: 'Terlalu banyak percobaan login. Silakan coba lagi dalam beberapa menit.' },
        { status: 429, headers: { 'Retry-After': String(rl.retryAfterSeconds) } },
      );
    }

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || !user.isActive) {
      return NextResponse.json(
        { error: 'Email atau kata sandi salah, atau akun tidak aktif.' },
        { status: 401 },
      );
    }

    const valid = await verifyPassword(user.passwordHash, parsed.data.password);
    if (!valid) {
      return NextResponse.json(
        { error: 'Email atau kata sandi salah, atau akun tidak aktif.' },
        { status: 401 },
      );
    }

    await createSession(
      user.id,
      req.headers.get('user-agent') ?? undefined,
      req.headers.get('x-forwarded-for') ?? undefined,
    );

    await prisma.auditLog.create({
      data: {
        actorId: user.id,
        action: 'AUTH_LOGIN',
        targetType: 'User',
        targetId: user.id,
      },
    });

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      redirectTo: getDefaultPortalPath(user.role),
    });
  } catch (err) {
    console.error('Login error:', err);
    return NextResponse.json({ error: 'Terjadi kesalahan server.' }, { status: 500 });
  }
}
