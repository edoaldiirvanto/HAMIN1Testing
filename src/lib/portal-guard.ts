import { redirect } from 'next/navigation';
import { getCurrentUser, type SessionUser } from './auth';
import { canAccessPortal, getDefaultPortalPath } from './rbac';

export type PortalName = 'karyawan' | 'atasan' | 'hrd' | 'admin';

export async function requirePortalAccess(portal: PortalName): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/login');
  }
  if (!canAccessPortal(user.role, portal)) {
    redirect(getDefaultPortalPath(user.role));
  }
  return user;
}
