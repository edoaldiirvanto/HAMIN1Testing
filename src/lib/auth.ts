import crypto from 'crypto';
import { cookies } from 'next/headers';
import { hash, verify } from '@node-rs/argon2';
import { prisma } from './prisma';
import type { Role } from '@prisma/client';

export const SESSION_COOKIE_NAME = 'hpi_session';
const DEFAULT_SESSION_HOURS = 12;

export function hashToken(rawToken: string): string {
  return crypto.createHash('sha256').update(rawToken).digest('hex');
}

export async function hashPassword(password: string): Promise<string> {
  return hash(password, { algorithm: 2 }); // 2 = Argon2id
}

export async function verifyPassword(storedHash: string, password: string): Promise<boolean> {
  return verify(storedHash, password);
}

export async function createSession(userId: string, userAgent?: string, ipAddress?: string) {
  const rawToken = crypto.randomBytes(32).toString('hex');
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + DEFAULT_SESSION_HOURS * 60 * 60 * 1000);

  await prisma.session.create({
    data: {
      tokenHash,
      userId,
      expiresAt,
      userAgent: userAgent ?? null,
      ipAddress: ipAddress ?? null,
    },
  });

  const cookieStore = cookies();
  cookieStore.set(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    expires: expiresAt,
  });

  return { expiresAt };
}

export async function destroyCurrentSession() {
  const cookieStore = cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (rawToken) {
    await prisma.session.deleteMany({
      where: { tokenHash: hashToken(rawToken) },
    });
  }
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export interface SessionUser {
  id: string;
  employeeId: string;
  email: string;
  name: string;
  role: Role;
  departmentId: string | null;
  managerId: string | null;
  mustChangePassword: boolean;
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  const cookieStore = cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken) return null;

  const session = await prisma.session.findUnique({
    where: { tokenHash: hashToken(rawToken) },
    include: {
      user: {
        select: {
          id: true,
          employeeId: true,
          email: true,
          name: true,
          role: true,
          isActive: true,
          departmentId: true,
          managerId: true,
          mustChangePassword: true,
        },
      },
    },
  });

  if (!session || session.expiresAt < new Date() || !session.user.isActive) {
    return null;
  }

  const { isActive: _, ...user } = session.user;
  return user;
}

export async function requireRole(allowedRoles: Role[]): Promise<SessionUser | null> {
  const user = await getCurrentUser();
  if (!user || !allowedRoles.includes(user.role)) {
    return null;
  }
  return user;
}
