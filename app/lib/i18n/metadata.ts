import type { Metadata } from 'next';
import { DEFAULT_LANG, LANGS, localePath, type Lang } from './config';
import { getSiteContent, localeTag } from './content';

/* ============================================================
   Metadata localizzati — un solo posto che costruisce
   title/description/canonical/hreflang per ogni pagina, così le
   7 route non ripetono la stessa logica di alternates.
   ============================================================ */

/** Origine pubblica del sito: serve per canonical e sitemap assoluti.
    Override con NEXT_PUBLIC_SITE_URL in fase di deploy. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.biesse-group.eu'
).replace(/\/$/, '');

export const SITE_NAME = 'Biesse Group';

/** Chiavi delle pagine: combaciano con il blocco `meta` in content.ts. */
export type PageKey =
  | 'home'
  | 'chiSiamo'
  | 'cosaFacciamo'
  | 'portafoglio'
  | 'investorRelations'
  | 'sostenibilita'
  | 'contatti';

/** Percorso (senza locale) di ogni pagina. */
export const PATH_BY_PAGE: Record<PageKey, string> = {
  home: '/',
  chiSiamo: '/chi-siamo',
  cosaFacciamo: '/cosa-facciamo',
  portafoglio: '/portafoglio',
  investorRelations: '/investor-relations',
  sostenibilita: '/sostenibilita',
  contatti: '/contatti',
};

/** Mappa hreflang reciproca per un percorso: it, en e x-default (→ italiano). */
export function alternateLanguages(path: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const l of LANGS) languages[l] = localePath(l, path);
  languages['x-default'] = localePath(DEFAULT_LANG, path);
  return languages;
}

export function buildPageMetadata(lang: Lang, page: PageKey): Metadata {
  const meta = getSiteContent(lang).meta[page];
  const path = PATH_BY_PAGE[page];
  const canonical = localePath(lang, path);

  return {
    /* La home usa `absolute` per non farsi applicare il template
       "%s | Biesse Group" del layout: il suo title è già completo. */
    title: page === 'home' ? { absolute: meta.title } : meta.title,
    description: meta.description,
    alternates: {
      canonical,
      languages: alternateLanguages(path),
    },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title: meta.title,
      description: meta.description,
      url: canonical,
      locale: localeTag(lang).replace('-', '_'),
    },
  };
}
