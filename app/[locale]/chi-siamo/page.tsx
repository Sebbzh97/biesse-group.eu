import type { Metadata } from 'next';
import { isLang } from '@/app/lib/i18n/config';
import { buildPageMetadata } from '@/app/lib/i18n/metadata';
import { ChiSiamoContent } from './ChiSiamoContent';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return isLang(locale) ? buildPageMetadata(locale, 'chiSiamo') : {};
}

export default function ChiSiamoPage() {
  return <ChiSiamoContent />;
}
