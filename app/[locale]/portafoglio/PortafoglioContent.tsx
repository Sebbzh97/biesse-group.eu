'use client';

import { PageHero, Section, SectionHead } from '@/app/components/Section';
import { PlantExplorer } from '@/app/components/PlantExplorer';
import { useI18n } from '@/app/lib/i18n/LanguageProvider';
import type { Plant } from '@/app/lib/site-data';

type PortafoglioContentProps = {
  plants: readonly Plant[];
};

export function PortafoglioContent({ plants }: PortafoglioContentProps) {
  const { c } = useI18n();
  const p = c.portafoglioPage;
  return (
    <>
      <PageHero eyebrow={p.heroEyebrow} title={<>{p.heroTitle}</>} lead={p.heroLead} />

      {/* Totali */}
      <Section tone="dark" style={{ paddingTop: 'var(--space-12)', paddingBottom: 'var(--space-12)' }}>
        <div
          style={{
            display: 'grid',
            gap: 'var(--space-8)',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          }}
        >
          {p.totals.map((t) => (
            <div key={t.label}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-2)' }}>
                <span style={{ fontSize: 'var(--text-5xl)', fontWeight: 'var(--weight-bold)', color: 'var(--text-inverse)', lineHeight: 1 }}>
                  {t.value}
                </span>
                <span style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--weight-semibold)', color: 'var(--color-accent)' }}>
                  {t.unit}
                </span>
              </div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'rgba(255,255,255,0.7)', margin: 'var(--space-2) 0 0' }}>
                {t.label}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Griglia filtrabile */}
      <Section tone="light">
        <SectionHead eyebrow={p.gridEyebrow} title={p.gridTitle} lead={p.gridLead} />
        <PlantExplorer plants={plants} />
      </Section>
    </>
  );
}
