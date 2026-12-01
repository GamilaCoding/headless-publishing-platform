import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const supportedLocales = ['en', 'ar', 'it'];
const defaultLocale = 'en';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Ignore static assets, internal paths, and API endpoints
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.') ||
    pathname.startsWith('/favicon.ico')
  ) {
    return NextResponse.next();
  }

  // Check if pathname starts with a supported locale
  const pathnameHasLocale = supportedLocales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) {
    return NextResponse.next();
  }

  // Check for preferred locale in cookie or accept-language
  const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value;
  let targetLocale = defaultLocale;

  if (cookieLocale && supportedLocales.includes(cookieLocale)) {
    targetLocale = cookieLocale;
  } else {
    const acceptLanguage = request.headers.get('accept-language') || '';
    if (acceptLanguage.includes('ar')) {
      targetLocale = 'ar';
    } else if (acceptLanguage.includes('it')) {
      targetLocale = 'it';
    }
  }

  // Redirect to localized URL
  const targetUrl = new URL(`/${targetLocale}${pathname === '/' ? '' : pathname}`, request.url);
  return NextResponse.redirect(targetUrl);
}

// Export default middleware for backward compatibility
export default proxy;
export { proxy as middleware };

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
