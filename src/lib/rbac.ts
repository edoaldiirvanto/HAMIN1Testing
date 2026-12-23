import type { Role } from '@prisma/client';

export type Permission =
  | 'leave:create'
  | 'leave:view_own'
  | 'leave:approve_manager'
  | 'leave:validate_hrd'
  | 'leave:view_all'
  | 'users:manage'
  | 'org:manage'
  | 'config:manage'
  | 'audit:view'
  | 'reports:view';

const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  KARYAWAN: ['leave:create', 'leave:view_own'],
  ATASAN: ['leave:create', 'leave:view_own', 'leave:approve_manager'],
  HRD: [
    'leave:create',
    'leave:view_own',
    'leave:validate_hrd',
    'leave:view_all',
    'audit:view',
    'reports:view',
  ],
  ADMIN: ['users:manage', 'org:manage', 'config:manage', 'audit:view'],
  MANAJEMEN: ['leave:view_all', 'reports:view'],
};

export function hasPermission(role: Role, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}

export function canAccessPortal(role: Role, portal: 'karyawan' | 'atasan' | 'hrd' | 'admin'): boolean {
  switch (portal) {
    case 'karyawan':
      return role === 'KARYAWAN' || role === 'ATASAN' || role === 'HRD';
    case 'atasan':
      return role === 'ATASAN';
    case 'hrd':
      return role === 'HRD' || role === 'MANAJEMEN';
    case 'admin':
      return role === 'ADMIN';
  }
}

export function getDefaultPortalPath(role: Role): string {
  switch (role) {
    case 'KARYAWAN':
      return '/karyawan';
    case 'ATASAN':
      return '/atasan';
    case 'HRD':
    case 'MANAJEMEN':
      return '/hrd';
    case 'ADMIN':
      return '/admin';
  }
}
