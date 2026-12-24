import { NextRequest, NextResponse } from 'next/server';

const PROTECTED_PREFIXES = ['/karyawan', '/atasan', '/hrd', '/admin'];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isProtected = PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );

  if (isProtected) {
    const sessionCookie = req.cookies.get('hpi_session')?.value;
    if (!sessionCookie) {
      return NextResponse.redirect(new URL('/login', req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/karyawan/:path*', '/atasan/:path*', '/hrd/:path*', '/admin/:path*'],
};
