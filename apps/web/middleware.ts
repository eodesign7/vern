import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

type Lang = 'en' | 'sk' | 'de' | 'es';
type Currency = 'EUR' | 'USD';
type Unit = 'kg' | 'lb';

function detect(req: NextRequest): { lang: Lang; currency: Currency; unit: Unit } {
  const al = req.headers.get('accept-language') || '';
  let lang: Lang = 'en';
  if (al.startsWith('sk')) lang = 'sk';
  else if (al.startsWith('de')) lang = 'de';
  else if (al.startsWith('es')) lang = 'es';
  
  const currency: Currency = lang === 'en' ? 'USD' : 'EUR';
  const unit: Unit = lang === 'en' ? 'lb' : 'kg';
  return { lang, currency, unit };
}

export function middleware(req: NextRequest) {
  // detect a nastav cookie-y bez redirectu
  const { lang, currency, unit } = detect(req);
  const res = NextResponse.next();
  res.cookies.set('vern_lang', lang, { path: '/', maxAge: 60*60*24*365 });
  res.cookies.set('vern_currency', currency, { path: '/', maxAge: 60*60*24*365 });
  res.cookies.set('vern_unit', unit, { path: '/', maxAge: 60*60*24*365 });
  return res;
}

export const config = {
  matcher: '/:path*',
}

