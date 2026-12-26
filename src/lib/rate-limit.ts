import crypto from 'crypto';
import { prisma } from './prisma';

export const LOGIN_MAX_ATTEMPTS = 5;
export const LOGIN_WINDOW_MS = 15 * 60 * 1000; // 15 menit

export const RESET_MAX_ATTEMPTS = 5;
export const RESET_WINDOW_MS = 15 * 60 * 1000; // 15 menit

const FALLBACK_DEV_SECRET = crypto.randomBytes(32).toString('hex');

function getRateLimitSecret(): string {
  return process.env.RATE_LIMIT_SECRET || process.env.SESSION_SECRET || FALLBACK_DEV_SECRET;
}

export function extractClientIp(headers: Headers): string {
  const isTrustedProxy =
    process.env.VERCEL === '1' || process.env.TRUSTED_PROXY === 'true';

  if (!isTrustedProxy) {
    return 'direct';
  }

  const realIp = headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;

  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }

  return 'unknown';
}

export function hashRateLimitKey(scope: string, identifier: string): string {
  return crypto
    .createHmac('sha256', getRateLimitSecret())
    .update(`${scope}:${identifier.trim().toLowerCase()}`)
    .digest('hex');
}

export async function consumeRateLimit(params: {
  action: string;
  keys: string[];
  limit: number;
  windowMs: number;
  ipAddress?: string;
}): Promise<{ allowed: boolean; retryAfterSeconds: number }> {
  const sortedKeys = [...params.keys].sort();
  const windowStart = new Date(Date.now() - params.windowMs);

  return prisma.$transaction(async (tx) => {
    for (const key of sortedKeys) {
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${`${params.action}:${key}`}))`;
    }

    const counts = await Promise.all(
      sortedKeys.map((key) =>
        tx.auditLog.count({
          where: {
            action: params.action,
            targetType: 'RateLimit',
            targetId: key,
            createdAt: { gte: windowStart },
          },
        }),
      ),
    );

    if (counts.some((c) => c >= params.limit)) {
      return {
        allowed: false,
        retryAfterSeconds: Math.ceil(params.windowMs / 1000),
      };
    }

    await tx.auditLog.createMany({
      data: sortedKeys.map((key) => ({
        action: params.action,
        targetType: 'RateLimit',
        targetId: key,
        ipAddress: params.ipAddress ?? null,
      })),
    });

    return { allowed: true, retryAfterSeconds: 0 };
  });
}
