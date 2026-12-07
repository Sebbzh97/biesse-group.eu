export type Lang = 'it' | 'en';

export const LANGS: Lang[] = ['it', 'en'];
export const DEFAULT_LANG: Lang = 'it';

/* Cookie letto dal middleware per ricordare la scelta esplicita dell'utente.
   Sostituisce il vecchio localStorage: il server può leggerlo, localStorage no. */
export const LOCALE_COOKIE = 'NEXT_LOCALE';

export function isLang(value: unknown): value is Lang {
  return value === 'it' || value === 'en';
}

/* ── Percorsi delle pagine ──
   Fonte unica, senza prefisso locale: alimenta routing, sitemap, hreflang
   e link interni. Aggiungere una pagina qui la include automaticamente
   nella sitemap e negli alternates. */
export const PAGE_PATHS = [
  '/',
  '/chi-siamo',
  '/cosa-facciamo',
  '/portafoglio',
  '/investor-relations',
  '/sostenibilita',
  '/contatti',
] as const;

export type PagePath = (typeof PAGE_PATHS)[number];

/** Aggiunge il prefisso locale a un percorso interno (`/chi-siamo` → `/it/chi-siamo`).
    Lascia intatto ciò che non è un percorso interno (mailto:, https:, #anchor). */
export function localePath(lang: Lang, path: string): string {
  if (!path.startsWith('/')) return path;
  return path === '/' ? `/${lang}` : `/${lang}${path}`;
}

/** Estrae il locale da un pathname e restituisce il percorso senza prefisso. */
export function splitLocale(pathname: string): { lang: Lang | null; path: string } {
  const segments = pathname.split('/');
  if (isLang(segments[1])) {
    const rest = segments.slice(2).join('/');
    return { lang: segments[1], path: rest ? `/${rest}` : '/' };
  }
  return { lang: null, path: pathname || '/' };
}

/** Sostituisce il prefisso locale mantenendo la stessa pagina
    (`/it/portafoglio` → `/en/portafoglio`). */
export function swapLocale(pathname: string, next: Lang): string {
  const { path } = splitLocale(pathname);
  return localePath(next, path);
}
