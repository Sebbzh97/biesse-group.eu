import type { MetadataRoute } from 'next';
import { LANGS, localePath } from './lib/i18n/config';
import { PATH_BY_PAGE, SITE_URL, type PageKey } from './lib/i18n/metadata';

/* Sitemap generata dai percorsi in PATH_BY_PAGE: aggiungere una pagina lì
   la include automaticamente in entrambe le lingue, con i propri alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages = Object.keys(PATH_BY_PAGE) as PageKey[];
  const abs = (p: string) => `${SITE_URL}${p}`;

  return pages.flatMap((page) => {
    const path = PATH_BY_PAGE[page];

    // hreflang reciproci, in forma assoluta come richiesto dalla sitemap.
    const languages = Object.fromEntries(
      LANGS.map((l) => [l, abs(localePath(l, path))]),
    );

    return LANGS.map((lang) => ({
      url: abs(localePath(lang, path)),
      lastModified,
      changeFrequency: 'monthly' as const,
      // La home è il punto d'ingresso, le altre pagine scendono di priorità.
      priority: path === '/' ? 1 : 0.8,
      alternates: { languages },
    }));
  });
}
