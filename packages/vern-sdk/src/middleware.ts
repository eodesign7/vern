import { NextRequest } from 'next/server';
import { Lang, Currency, Unit } from './types';

export type DetectResult = { lang: Lang; currency: Currency; unit: Unit };

export function detect(req: NextRequest): DetectResult {
  // jednoduchá detekcia podľa accept-language; IP geo môžeš doplniť server-side
  const al = req.headers.get('accept-language') || '';
  let lang: Lang = 'en';
  if (al.startsWith('sk')) lang = 'sk';
  else if (al.startsWith('de')) lang = 'de';
  else if (al.startsWith('es')) lang = 'es';
  
  // EN = imperial (lb, USD), ostatné = metric (kg, EUR)
  const currency: Currency = lang === 'en' ? 'USD' : 'EUR';
  const unit: Unit = lang === 'en' ? 'lb' : 'kg';
  return { lang, currency, unit };
}

// helper ktorý middleware v Next appke použije na set-cookie
export function langMiddlewareHandler(req: NextRequest) {
  const res = new Response(null, { status: 204 });
  const { lang, currency, unit } = detect(req);
  const cookieOpts = 'Path=/; Max-Age=31536000; HttpOnly=false';
  res.headers.set('Set-Cookie', `vern_lang=${lang}; ${cookieOpts}`);
  res.headers.append('Set-Cookie', `vern_currency=${currency}; ${cookieOpts}`);
  res.headers.append('Set-Cookie', `vern_unit=${unit}; ${cookieOpts}`);
  return res;
}

