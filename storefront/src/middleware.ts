import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const SUPPORTED_LOCALES = ['kn', 'ml'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip static files, api routes, next internal assets, favicons
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/images') ||
    pathname.startsWith('/favicon') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Check if pathname starts with /kn or /ml
  const pathSegments = pathname.split('/').filter(Boolean);
  const firstSegment = pathSegments[0];

  if (firstSegment && SUPPORTED_LOCALES.includes(firstSegment)) {
    const locale = firstSegment;
    // Strip locale from path e.g. /kn/shop -> /shop
    const remainingPath = '/' + pathSegments.slice(1).join('/');
    const url = request.nextUrl.clone();
    url.pathname = remainingPath === '/' ? '/' : remainingPath;

    const response = NextResponse.rewrite(url);
    response.cookies.set('beadsbliss_language', locale, { path: '/', maxAge: 31536000 });
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|images).*)'],
};
