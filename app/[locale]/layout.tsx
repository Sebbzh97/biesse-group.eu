import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Analytics } from '@vercel/analytics/next';
import '../globals.css';
import { LanguageProvider } from '@/app/lib/i18n/LanguageProvider';
import { SiteNav } from '@/app/components/SiteNav';
import { SiteFooter } from '@/app/components/SiteFooter';
import { AssociationBenefitPopup } from '@/app/components/AssociationBenefitPopup';
import { LANGS, isLang } from '@/app/lib/i18n/config';
import { getSiteContent } from '@/app/lib/i18n/content';
import { SITE_NAME, SITE_URL, alternateLanguages } from '@/app/lib/i18n/metadata';

/* Entrambe le lingue sono pre-renderizzate staticamente al build. */
export function generateStaticParams() {
  return LANGS.map((locale) => ({ locale }));
}

export const viewport = {
  themeColor: '#002A52',
};

/* Esistono solo le lingue qui sopra: qualsiasi altro primo segmento
   (es. /wp-login.php) riceve il 404 senza eseguire un render a richiesta. */
export const dynamicParams = false;

type LocaleParams = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isLang(locale)) return {};

  const c = getSiteContent(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: c.meta.home.title,
      template: `%s | ${SITE_NAME}`,
    },
    description: c.meta.home.description,
    alternates: {
      canonical: `/${locale}`,
      languages: alternateLanguages('/'),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleParams & { children: React.ReactNode }) {
  const { locale } = await params;
  // Un segmento non valido (es. /fr/...) non è una lingua: 404, non fallback.
  if (!isLang(locale)) notFound();

  return (
    <html lang={locale}>
      <body>
        {/* La lingua arriva dall'URL risolto lato server: i componenti
            client la leggono dal Context senza ricalcolarla al mount. */}
        <LanguageProvider lang={locale}>
          <SiteNav />
          <main>{children}</main>
          <SiteFooter />
          <AssociationBenefitPopup />
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
