import type { Metadata } from 'next';
import { isLang } from '@/app/lib/i18n/config';
import { buildPageMetadata } from '@/app/lib/i18n/metadata';
import { PLANTS } from '@/app/lib/site-data';
import { PortafoglioContent } from './PortafoglioContent';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return isLang(locale) ? buildPageMetadata(locale, 'portafoglio') : {};
}

export default function PortafoglioPage() {
  return <PortafoglioContent plants={PLANTS} />;
}
