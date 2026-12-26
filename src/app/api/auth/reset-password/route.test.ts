import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const mockFindUniqueToken = vi.fn();
const mockFindUniqueUser = vi.fn();
const mockTransaction = vi.fn(async (ops: unknown[]) => ops);
const mockConsumeRateLimit = vi.fn();

vi.mock('@/lib/prisma', () => ({
  prisma: {
    user: {
      findUnique: (...args: unknown[]) => mockFindUniqueUser(...args),
      update: vi.fn((args: unknown) => args),
    },
    passwordResetToken: {
      findUnique: (...args: unknown[]) => mockFindUniqueToken(...args),
      create: vi.fn(),
      update: vi.fn((args: unknown) => args),
    },
    session: {
      deleteMany: vi.fn((args: unknown) => args),
    },
    auditLog: {
      create: vi.fn((args: unknown) => args),
    },
    $transaction: (ops: unknown[]) => mockTransaction(ops),
  },
}));

vi.mock('@/lib/rate-limit', () => ({
  RESET_MAX_ATTEMPTS: 5,
  RESET_WINDOW_MS: 900000,
  extractClientIp: () => '203.0.113.10',
  hashRateLimitKey: (scope: string, id: string) => `${scope}:${id}`,
  consumeRateLimit: (...args: unknown[]) => mockConsumeRateLimit(...args),
}));

vi.mock('@/lib/auth', () => ({
  hashToken: (raw: string) => `hashed:${raw}`,
  hashPassword: async (pw: string) => `argon2:${pw}`,
}));

import { POST } from './route';

function makeReq(body: unknown) {
  return new NextRequest('http://localhost:3000/api/auth/reset-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

describe('POST /api/auth/reset-password', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockConsumeRateLimit.mockResolvedValue({ allowed: true, retryAfterSeconds: 0 });
  });

  it('returns generic message on request without leaking email existence', async () => {
    mockFindUniqueUser.mockResolvedValueOnce(null);
    const res = await POST(makeReq({ mode: 'request', email: 'unknown@hpi.co.id' }));
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.message).toContain('Jika email terdaftar');
  });

  it('rejects weak newPassword (< 8 chars)', async () => {
    const res = await POST(
      makeReq({ mode: 'confirm', token: 'valid-token-12345', newPassword: '123' }),
    );
    expect(res.status).toBe(400);
  });

  it('rejects invalid, expired, or already-used token', async () => {
    mockFindUniqueToken.mockResolvedValueOnce(null);
    const resInvalid = await POST(
      makeReq({ mode: 'confirm', token: 'wrong-token-12345', newPassword: 'NewPassword123!' }),
    );
    expect(resInvalid.status).toBe(400);

    mockFindUniqueToken.mockResolvedValueOnce({
      id: 't1',
      userId: 'u1',
      usedAt: null,
      expiresAt: new Date(Date.now() - 1000),
    });
    const resExpired = await POST(
      makeReq({ mode: 'confirm', token: 'expired-token-123', newPassword: 'NewPassword123!' }),
    );
    expect(resExpired.status).toBe(400);

    mockFindUniqueToken.mockResolvedValueOnce({
      id: 't2',
      userId: 'u1',
      usedAt: new Date(),
      expiresAt: new Date(Date.now() + 60000),
    });
    const resUsed = await POST(
      makeReq({ mode: 'confirm', token: 'used-token-123456', newPassword: 'NewPassword123!' }),
    );
    expect(resUsed.status).toBe(400);
  });

  it('updates password, marks token used, and invalidates old sessions on valid token', async () => {
    mockFindUniqueToken.mockResolvedValueOnce({
      id: 't3',
      userId: 'u1',
      usedAt: null,
      expiresAt: new Date(Date.now() + 60000),
    });

    const res = await POST(
      makeReq({ mode: 'confirm', token: 'valid-token-12345', newPassword: 'NewPassword123!' }),
    );
    expect(res.status).toBe(200);
    expect(mockTransaction).toHaveBeenCalledTimes(1);
  });

  it('enforces rate limiting on confirm', async () => {
    mockConsumeRateLimit.mockResolvedValueOnce({ allowed: false, retryAfterSeconds: 900 });
    const res = await POST(
      makeReq({ mode: 'confirm', token: 'valid-token-12345', newPassword: 'NewPassword123!' }),
    );
    expect(res.status).toBe(429);
  });

  it('returns demoToken only when DEMO_MODE=true and NODE_ENV is not production', async () => {
    const prevDemo = process.env.DEMO_MODE;
    const prevEnv = process.env.NODE_ENV;
    (process.env as Record<string, string | undefined>).DEMO_MODE = 'true';
    (process.env as Record<string, string | undefined>).NODE_ENV = 'development';
    mockFindUniqueUser.mockResolvedValueOnce({ id: 'u1', isActive: true });

    const resDev = await POST(makeReq({ mode: 'request', email: 'karyawan@hpi.co.id' }));
    const dataDev = await resDev.json();
    expect(dataDev.demoToken).toBeTruthy();

    (process.env as Record<string, string | undefined>).NODE_ENV = 'production';
    mockFindUniqueUser.mockResolvedValueOnce({ id: 'u1', isActive: true });
    const resProd = await POST(makeReq({ mode: 'request', email: 'karyawan@hpi.co.id' }));
    const dataProd = await resProd.json();
    expect(dataProd.demoToken).toBeUndefined();

    (process.env as Record<string, string | undefined>).DEMO_MODE = prevDemo;
    (process.env as Record<string, string | undefined>).NODE_ENV = prevEnv;
  });
});
