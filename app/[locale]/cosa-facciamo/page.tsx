import type { Metadata } from 'next';
import { isLang } from '@/app/lib/i18n/config';
import { buildPageMetadata } from '@/app/lib/i18n/metadata';
import { CosaFacciamoContent } from './CosaFacciamoContent';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return isLang(locale) ? buildPageMetadata(locale, 'cosaFacciamo') : {};
}

export default function CosaFacciamoPage() {
  return <CosaFacciamoContent />;
}
