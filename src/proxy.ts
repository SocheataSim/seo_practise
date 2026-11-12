
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {

  console.log("=====> Proxy Rendering <=========");

  const token = request.cookies.get('auth_session')?.value; //iloveyou

  const { pathname } = request.nextUrl;

  // Optimistic Auth Guard: Redirect unauthenticated requests
  if (!token && pathname.startsWith('/dashboard') || pathname.startsWith('/about')) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('from', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Header enrichment / Request forwarding
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-forwarded-host', request.headers.get('host') || '');

  return NextResponse.next({
    request: { headers: requestHeaders }
  });
}

// Route Matcher Configuration
export const config = {
  matcher: [
    '/dashboard/:path*',
    '/about'
  ],
};