import type { MetadataRoute } from 'next';
import { SITE_URL } from './lib/i18n/metadata';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        /* I PDF di bilanci, comunicati e certificazioni sono documenti
           pubblici di investor relations: restano indicizzabili. La regola
           più specifica prevale su `Disallow: /api/`. */
        allow: ['/', '/api/documento/'],
        // Il resto delle route API non è contenuto indicizzabile.
        disallow: '/api/',
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
