import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Ловим ссылки вида /go/ССЫЛКА_В_BASE64
  if (pathname.startsWith('/go/')) {
    try {
      const rawB64 = pathname.replace('/go/', '').replace(/\/$/, '');
      const targetUrl = Buffer.from(rawB64, 'base64').toString('utf-8');

      if (targetUrl.startsWith('http')) {
        // Отдаем чистый 301 Moved Permanently
        return NextResponse.redirect(new URL(targetUrl), 301);
      }
    } catch (e) {
      // Ошибка декодирования
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/go/:path*',
};
