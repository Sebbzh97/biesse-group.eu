import type { Metadata } from 'next';
import { isLang } from '@/app/lib/i18n/config';
import { buildPageMetadata } from '@/app/lib/i18n/metadata';
import { Hero } from '@/app/components/Hero';
import { ChiSiamo } from '@/app/components/ChiSiamo';
import { Services } from '@/app/components/Services';
import { Gruppo } from '@/app/components/Gruppo';
import { InvestorRelations } from '@/app/components/InvestorRelations';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return isLang(locale) ? buildPageMetadata(locale, 'home') : {};
}

export default function Page() {
  return (
    <>
      <Hero />
      <ChiSiamo />
      <Services />
      <Gruppo />
      <InvestorRelations />
    </>
  );
}
