import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Role } from '@prisma/client';

const mockRedirect = vi.fn((url: string) => {
  throw new Error(`REDIRECT:${url}`);
});

const mockGetCurrentUser = vi.fn();

vi.mock('next/navigation', () => ({
  redirect: (url: string) => mockRedirect(url),
}));

vi.mock('./auth', () => ({
  getCurrentUser: () => mockGetCurrentUser(),
}));

import { requirePortalAccess, type PortalName } from './portal-guard';

function makeUser(role: Role) {
  return {
    id: `user-${role.toLowerCase()}`,
    employeeId: 'HPI-0001',
    email: `${role.toLowerCase()}@hpi.co.id`,
    name: role,
    role,
    departmentId: null,
    managerId: null,
    mustChangePassword: false,
  };
}

describe('requirePortalAccess', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it.each<PortalName>(['karyawan', 'atasan', 'hrd', 'admin'])(
    'redirects unauthenticated user on %s portal to /login',
    async (portal) => {
      mockGetCurrentUser.mockResolvedValue(null);
      await expect(requirePortalAccess(portal)).rejects.toThrow('REDIRECT:/login');
    },
  );

  it.each<PortalName>(['atasan', 'hrd', 'admin'])(
    'redirects KARYAWAN away from %s portal to /karyawan',
    async (portal) => {
      mockGetCurrentUser.mockResolvedValue(makeUser('KARYAWAN'));
      await expect(requirePortalAccess(portal)).rejects.toThrow('REDIRECT:/karyawan');
    },
  );

  it.each<PortalName>(['hrd', 'admin'])(
    'redirects ATASAN away from %s portal to /atasan',
    async (portal) => {
      mockGetCurrentUser.mockResolvedValue(makeUser('ATASAN'));
      await expect(requirePortalAccess(portal)).rejects.toThrow('REDIRECT:/atasan');
    },
  );

  it('redirects HRD away from admin portal to /hrd', async () => {
    mockGetCurrentUser.mockResolvedValue(makeUser('HRD'));
    await expect(requirePortalAccess('admin')).rejects.toThrow('REDIRECT:/hrd');
  });

  it('allows ADMIN on admin portal and redirects away from others', async () => {
    const admin = makeUser('ADMIN');
    mockGetCurrentUser.mockResolvedValue(admin);
    await expect(requirePortalAccess('admin')).resolves.toEqual(admin);
    await expect(requirePortalAccess('karyawan')).rejects.toThrow('REDIRECT:/admin');
    await expect(requirePortalAccess('atasan')).rejects.toThrow('REDIRECT:/admin');
    await expect(requirePortalAccess('hrd')).rejects.toThrow('REDIRECT:/admin');
  });
});
