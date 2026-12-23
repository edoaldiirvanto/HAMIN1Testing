import { describe, expect, it } from 'vitest';
import { canAccessPortal, getDefaultPortalPath, hasPermission } from './rbac';

describe('RBAC permissions', () => {
  it('denies leave approval to ADMIN', () => {
    expect(hasPermission('ADMIN', 'leave:approve_manager')).toBe(false);
    expect(hasPermission('ADMIN', 'leave:validate_hrd')).toBe(false);
    expect(hasPermission('ADMIN', 'users:manage')).toBe(true);
  });

  it('grants manager approval only to ATASAN and final validation only to HRD', () => {
    expect(hasPermission('ATASAN', 'leave:approve_manager')).toBe(true);
    expect(hasPermission('ATASAN', 'leave:validate_hrd')).toBe(false);
    expect(hasPermission('HRD', 'leave:validate_hrd')).toBe(true);
    expect(hasPermission('HRD', 'leave:approve_manager')).toBe(false);
  });

  it('restricts MANAJEMEN to read-only reports and view_all', () => {
    expect(hasPermission('MANAJEMEN', 'reports:view')).toBe(true);
    expect(hasPermission('MANAJEMEN', 'leave:view_all')).toBe(true);
    expect(hasPermission('MANAJEMEN', 'leave:validate_hrd')).toBe(false);
    expect(hasPermission('MANAJEMEN', 'users:manage')).toBe(false);
  });

  it('maps portals and default paths accurately', () => {
    expect(canAccessPortal('ADMIN', 'admin')).toBe(true);
    expect(canAccessPortal('ADMIN', 'hrd')).toBe(false);
    expect(canAccessPortal('KARYAWAN', 'atasan')).toBe(false);
    expect(getDefaultPortalPath('KARYAWAN')).toBe('/karyawan');
    expect(getDefaultPortalPath('ATASAN')).toBe('/atasan');
    expect(getDefaultPortalPath('HRD')).toBe('/hrd');
    expect(getDefaultPortalPath('ADMIN')).toBe('/admin');
  });
});
