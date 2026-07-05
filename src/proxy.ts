import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const locales = ["en", "pt-br", "es"];
const defaultLocale = "en";

const getLocale = (request: NextRequest): string => {
  const pathname = request.nextUrl.pathname;

  // 1. locale na URL
  const firstSegment = pathname.split('/')[1];
  if (firstSegment && locales.includes(firstSegment.toLowerCase())) return firstSegment; 

  // 2. Cookie de preferência
  const cookieLocale = request.cookies.get('locale')?.value;
  if (cookieLocale && locales.includes(cookieLocale)) return cookieLocale;

  // 3. Cabeçalho Accept-Language do navegador
  const acceptLanguage = request.headers.get('accept-language') || '';
  const browserLocale = acceptLanguage.split(',')[0]?.trim().toLowerCase();
  if (browserLocale && locales.includes(browserLocale)) return browserLocale;

  return defaultLocale;
}

export const proxy = (request: NextRequest) => {
  const pathname = request.nextUrl.pathname;
  const locale = getLocale(request).toLowerCase();
  const firstSegment = pathname.split('/')[1];
  
  if (firstSegment && locales.includes(firstSegment)) return NextResponse.next();

  const newUrl = new URL(`/${locale.toLowerCase()}${pathname}`, request.url);
  return NextResponse.redirect(newUrl);
}

export const config = {
  matcher: ['/((?!_next|api|favicon.ico).*)'],
};