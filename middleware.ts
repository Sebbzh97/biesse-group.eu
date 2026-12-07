import { NextResponse, type NextRequest } from 'next/server';
import { DEFAULT_LANG, LANGS, LOCALE_COOKIE, isLang, type Lang } from './app/lib/i18n/config';

/* ============================================================
   Middleware — decisione della lingua SOLO per le richieste
   senza prefisso locale (es. `/`, `/chi-siamo`).

   Qui vive la logica che prima stava nel LanguageProvider lato
   client (localStorage + /api/geo + navigator.language): spostarla
   qui significa che il redirect avviene PRIMA del render, quindi
   ogni pagina è servita già nella lingua giusta e con un URL
   indicizzabile. Le richieste che hanno già /it/ o /en/ passano
   inalterate: l'URL è la fonte di verità, non un rilevamento.
   ============================================================ */

/** Preferenza dal browser, rispettando i q-value di Accept-Language. */
function fromAcceptLanguage(header: string | null): Lang | null {
  if (!header) return null;

  const ranked = header
    .split(',')
    .map((part) => {
      const [tag, ...params] = part.trim().split(';');
      const qParam = params.find((p) => p.trim().startsWith('q='));
      const q = qParam ? Number.parseFloat(qParam.split('=')[1]) : 1;
      return { tag: tag.trim().toLowerCase(), q: Number.isNaN(q) ? 0 : q };
    })
    .sort((a, b) => b.q - a.q);

  for (const { tag } of ranked) {
    if (tag === '*') continue;
    const base = tag.split('-')[0];
    if (isLang(base)) return base;
  }
  return null;
}

function detectLang(request: NextRequest): Lang {
  // 1. Scelta esplicita dell'utente: ha priorità assoluta.
  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;
  if (isLang(cookie)) return cookie;

  // 2. Paese di provenienza (header geo di Vercel): in Italia → IT, altrove → EN.
  //    `x-country` è il fallback usato da alcuni ambienti di preview.
  const country =
    request.headers.get('x-vercel-ip-country') ?? request.headers.get('x-country');
  if (country) return country.toUpperCase() === 'IT' ? 'it' : 'en';

  // 3. Lingua del browser, poi fallback al default.
  return fromAcceptLanguage(request.headers.get('accept-language')) ?? DEFAULT_LANG;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Già localizzato: nessun redirect, l'URL comanda.
  const hasLocale = LANGS.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return NextResponse.next();

  /* Primo segmento che SEMBRA un locale ma non è supportato (es. /fr/...):
     lo lasciamo passare così il layout risponde 404 sull'URL originale,
     invece di produrre un redirect verso un percorso senza senso
     tipo /it/fr/chi-siamo. */
  const first = pathname.split('/')[1] ?? '';
  if (/^[a-z]{2}(-[a-z]{2})?$/i.test(first)) return NextResponse.next();

  const lang = detectLang(request);
  const url = request.nextUrl.clone();
  url.pathname = pathname === '/' ? `/${lang}` : `/${lang}${pathname}`;

  return NextResponse.redirect(url, 307);
}

export const config = {
  /* Esclude le pagine già localizzate (/it, /en: il middleware le lasciava
     passare invariate, ma ogni visita consumava CPU), le route API, gli asset
     di Next e qualsiasi file con estensione (immagini, pdf, sitemap.xml, robots.txt).
     I prefissi sono scritti a mano perché Next richiede un matcher statico:
     aggiungendo una lingua in LANGS va aggiunta anche qui. */
  matcher: ['/((?!(?:it|en)(?:/|$)|api|_next/static|_next/image|.*\\..*).*)'],
};
