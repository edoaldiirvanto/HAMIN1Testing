import { beforeEach, describe, expect, it, vi } from 'vitest';

let simulatedCount = 0;
let lockQueue = Promise.resolve();

const mockTx = {
  $executeRaw: vi.fn(async () => 0),
  auditLog: {
    count: vi.fn(async () => simulatedCount),
    createMany: vi.fn(async () => {
      simulatedCount += 1;
      return { count: 2 };
    }),
  },
};

vi.mock('./prisma', () => ({
  prisma: {
    $transaction: vi.fn(async (cb: (tx: typeof mockTx) => Promise<unknown>) => {
      const next = lockQueue.then(() => cb(mockTx));
      lockQueue = next.then(
        () => undefined,
        () => undefined,
      );
      return next;
    }),
  },
}));

import {
  LOGIN_MAX_ATTEMPTS,
  LOGIN_WINDOW_MS,
  consumeRateLimit,
  extractClientIp,
  hashRateLimitKey,
} from './rate-limit';

describe('rate-limit', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    simulatedCount = 0;
    lockQueue = Promise.resolve();
    delete process.env.VERCEL;
    delete process.env.TRUSTED_PROXY;
  });

  it('ignores spoofable proxy headers when not behind a trusted proxy', () => {
    const h = new Headers({ 'x-forwarded-for': '203.0.113.10', 'x-real-ip': '198.51.100.5' });
    expect(extractClientIp(h)).toBe('direct');
  });

  it('extracts client IP when behind a trusted proxy (VERCEL=1)', () => {
    process.env.VERCEL = '1';
    const h1 = new Headers({ 'x-forwarded-for': '203.0.113.10, 10.0.0.1' });
    expect(extractClientIp(h1)).toBe('203.0.113.10');

    const h2 = new Headers({ 'x-real-ip': '198.51.100.5' });
    expect(extractClientIp(h2)).toBe('198.51.100.5');
  });

  it('hashes rate limit keys with HMAC-SHA256 without exposing raw identifiers', () => {
    const k1 = hashRateLimitKey('login_email', 'User@HPI.co.id');
    const k2 = hashRateLimitKey('login_email', 'user@hpi.co.id');
    expect(k1).toBe(k2);
    expect(k1).not.toContain('user@hpi.co.id');
    expect(k1).toHaveLength(64);
  });

  it('enforces 5-attempt limit atomically across 10 concurrent requests', async () => {
    const results = await Promise.all(
      Array.from({ length: 10 }, () =>
        consumeRateLimit({
          action: 'AUTH_LOGIN_ATTEMPT',
          keys: ['ipKey', 'emailKey'],
          limit: LOGIN_MAX_ATTEMPTS,
          windowMs: LOGIN_WINDOW_MS,
          ipAddress: '203.0.113.10',
        }),
      ),
    );

    const allowedCount = results.filter((r) => r.allowed).length;
    const blockedCount = results.filter((r) => !r.allowed).length;

    expect(allowedCount).toBe(5);
    expect(blockedCount).toBe(5);
    expect(mockTx.$executeRaw).toHaveBeenCalled();
  });
});
